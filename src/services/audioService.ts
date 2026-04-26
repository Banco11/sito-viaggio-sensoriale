import { SceneId } from '../types';

interface LayerGroup {
  nodes: AudioNode[];
  gain: GainNode;
  cleanups?: (() => void)[];
}

interface SceneAmbienceProfile {
  type: 'pink' | 'white' | 'brown';
  filter: BiquadFilterType;
  freq: number;
  clickType: 'harmonic' | 'drop' | 'pizzicato' | 'bell' | 'tone';
  label: string;
}

class AudioEngine {
  private ctx: AudioContext | null = null;
  
  // Professional Bus Architecture
  private musicBus: GainNode | null = null;
  private ambienceBus: GainNode | null = null;
  private masterGain: GainNode | null = null;
  private limiter: DynamicsCompressorNode | null = null;

  // Music Player
  private musicPlayer: HTMLAudioElement | null = null;
  private musicSource: MediaElementAudioSourceNode | null = null;
  private musicTrackUrl = '/audio/music/respiro.mp3';
  
  private musicEnabled: boolean = false;
  private ambienceEnabled: boolean = false;
  private activeId: SceneId | null = null;
  
  private activeAmbientStack: Map<string, LayerGroup> = new Map();
  private activeFXNodes: Set<AudioNode> = new Set();
  private activeTimers: Set<number> = new Set();
  private noiseBuffers: Record<string, AudioBuffer | null> = { white: null, pink: null, brown: null };

  constructor() {
    if (typeof window !== 'undefined') {
      (window as any).__AUDIO_DEBUG__ = {
        getStatus: () => ({
          musicEnabled: this.musicEnabled,
          ambienceEnabled: this.ambienceEnabled,
          activeScene: this.activeId,
          musicBusGain: this.musicBus?.gain.value,
          ambienceBusGain: this.ambienceBus?.gain.value,
          masterGain: this.masterGain?.gain.value,
          activeLayers: this.activeAmbientStack.size,
          activeFX: this.activeFXNodes.size,
          activeTimers: this.activeTimers.size
        }),
        toggleMusic: () => this.toggleMusic(),
        toggleAmbience: () => this.toggleAmbience(),
        resetAll: () => this.stopAllAmbienceAndFX()
      };
    }
  }

  private initContext() {
    if (this.ctx) return;
    this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    
    // MASTER LIMITER
    this.limiter = this.ctx.createDynamicsCompressor();
    this.limiter.threshold.setValueAtTime(-24, this.ctx.currentTime);
    this.limiter.knee.setValueAtTime(30, this.ctx.currentTime);
    this.limiter.ratio.setValueAtTime(4, this.ctx.currentTime);
    this.limiter.attack.setValueAtTime(0.01, this.ctx.currentTime);
    this.limiter.release.setValueAtTime(0.3, this.ctx.currentTime);

    // MASTER GAIN
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = 0.85;

    // BUSES
    this.musicBus = this.ctx.createGain();
    this.ambienceBus = this.ctx.createGain();

    this.musicBus.connect(this.masterGain);
    this.ambienceBus.connect(this.masterGain);
    
    this.masterGain.connect(this.limiter);
    this.limiter.connect(this.ctx.destination);

    // Initial Bus Gains (Start at 0 until enabled)
    this.musicBus.gain.value = 0; 
    this.ambienceBus.gain.value = 0;

    this.createNoises();
  }

  private createNoises() {
    if (!this.ctx) return;
    const bufferSize = this.ctx.sampleRate * 5;
    const types = ['white', 'pink', 'brown'] as const;
    types.forEach(type => {
      this.noiseBuffers[type] = this.ctx!.createBuffer(1, bufferSize, this.ctx!.sampleRate);
      const data = this.noiseBuffers[type]!.getChannelData(0);
      if (type === 'white') {
        for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;
      } else if (type === 'pink') {
        let b0, b1, b2, b3, b4, b5, b6;
        b0 = b1 = b2 = b3 = b4 = b5 = b6 = 0.0;
        for (let i = 0; i < bufferSize; i++) {
          const white = Math.random() * 2 - 1;
          b0 = 0.99886 * b0 + white * 0.0555179;
          b1 = 0.99332 * b1 + white * 0.0750759;
          b2 = 0.96900 * b2 + white * 0.1538520;
          b3 = 0.86650 * b3 + white * 0.3104856;
          b4 = 0.55000 * b4 + white * 0.5329522;
          b5 = -0.7616 * b5 - white * 0.0168980;
          data[i] = b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362;
          data[i] *= 0.11;
          b6 = white * 0.115926;
        }
      } else {
        let lastOut = 0.0;
        for (let i = 0; i < bufferSize; i++) {
          const white = Math.random() * 2 - 1;
          const out = (lastOut + (0.02 * white)) / 1.02;
          data[i] = out * 3.5;
          lastOut = out;
        }
      }
    });
  }

  // --- MUSIC CONTROL ---

  public async toggleMusic() {
    this.initContext();
    if (!this.ctx) return;
    if (this.ctx.state !== 'running') await this.ctx.resume();

    if (!this.musicEnabled) {
      await this.startMusic();
    } else {
      this.stopMusic();
    }
  }

  private async startMusic() {
    if (!this.ctx || !this.musicBus) return;
    
    if (!this.musicPlayer) {
      this.musicPlayer = new Audio(this.musicTrackUrl);
      this.musicPlayer.loop = true;
      this.musicPlayer.crossOrigin = "anonymous";
      
      this.musicSource = this.ctx.createMediaElementSource(this.musicPlayer);
      this.musicSource.connect(this.musicBus);
      
      this.musicPlayer.onerror = () => {
        console.warn("Missing music file: /audio/music/respiro.mp3");
      };
    }

    this.musicEnabled = true;
    console.log("Music enabled:", this.musicEnabled);
    console.log("Music track:", this.musicTrackUrl);

    try {
      this.musicBus.gain.setTargetAtTime(0, this.ctx.currentTime, 0);
      await this.musicPlayer.play();
      this.musicBus.gain.setTargetAtTime(0.8, this.ctx.currentTime, 2.5);
    } catch (e) {
      console.error("Music play failed:", e);
      this.musicEnabled = false;
    }
  }

  private stopMusic() {
    if (!this.ctx || !this.musicBus || !this.musicPlayer) return;
    this.musicEnabled = false;
    console.log("Music disabled:", this.musicEnabled);
    
    const now = this.ctx.currentTime;
    this.musicBus.gain.setTargetAtTime(0, now, 2.0);
    const t = window.setTimeout(() => {
      if (!this.musicEnabled) {
        this.musicPlayer?.pause();
      }
      this.activeTimers.delete(t);
    }, 2500);
    this.activeTimers.add(t);
  }

  // --- AMBIENCE CONTROL ---

  public async toggleAmbience() {
    this.initContext();
    if (!this.ctx) return;
    if (this.ctx.state !== 'running') await this.ctx.resume();

    if (!this.ambienceEnabled) {
      this.ambienceEnabled = true;
      console.log("Ambience enabled:", this.ambienceEnabled);
      if (this.ambienceBus) {
        this.ambienceBus.gain.setTargetAtTime(0.25, this.ctx.currentTime, 1.5);
      }
      if (this.activeId) this.startAmbienceForSection(this.activeId);
    } else {
      this.ambienceEnabled = false;
      console.log("Ambience disabled:", this.ambienceEnabled);
      this.stopAllAmbienceAndFX();
    }
  }

  private stopAllAmbienceAndFX() {
    if (!this.ctx) return;
    console.log("Stopping all ambience and FX");
    const now = this.ctx.currentTime;

    // 1. Fade out ambience bus quickly
    if (this.ambienceBus) {
      this.ambienceBus.gain.setTargetAtTime(0, now, 0.2);
    }

    // 2. Clear all ambient layers
    this.activeAmbientStack.forEach((layer) => {
      layer.gain.gain.setTargetAtTime(0, now, 0.1);
      layer.cleanups?.forEach(c => c());
      layer.nodes.forEach(n => {
        try { (n as any).stop?.(); } catch(e) {}
        n.disconnect();
      });
      layer.gain.disconnect();
    });
    this.activeAmbientStack.clear();

    // 3. Clear all FX
    this.activeFXNodes.forEach(node => {
      try { (node as any).stop?.(); } catch(e) {}
      node.disconnect();
    });
    this.activeFXNodes.clear();

    // 4. Clear all timers
    this.activeTimers.forEach(t => window.clearTimeout(t));
    this.activeTimers.clear();

    // Reset bus gain to default (but it's muted via master if we wanted, 
    // actually we just want to restore it for when it's re-enabled)
    const t = window.setTimeout(() => {
      if (this.ambienceBus && this.ambienceEnabled) {
        this.ambienceBus.gain.setTargetAtTime(0.25, this.ctx!.currentTime, 1);
      }
      this.activeTimers.delete(t);
    }, 500);
    this.activeTimers.add(t);
  }

  public startAmbienceForSection(id: SceneId) {
    if (!this.ambienceEnabled || !this.ctx || !this.ambienceBus) {
      // Still cleanup if explicitly switching sections while muted
      this.stopAllAmbienceAndFX();
      this.activeId = id;
      return;
    }

    // Debounce: if already active and playing this section, do nothing
    if (this.activeId === id && this.activeAmbientStack.has(id.toString())) {
      return;
    }
    
    this.activeId = id;

    const profile = this.getAmbienceProfile(id);
    const sid = id.toString();
    const now = this.ctx.currentTime;
    const fadeDuration = 3.0;

    // IMPORTANT: If this section already has a layer, clean it up before overwriting
    const existingLayer = this.activeAmbientStack.get(sid);
    if (existingLayer) {
      existingLayer.gain.gain.setTargetAtTime(0, now, 0.5);
      const t = window.setTimeout(() => {
        existingLayer.nodes.forEach(n => { try { (n as any).stop?.(); } catch(e) {} n.disconnect(); });
        existingLayer.gain.disconnect();
        this.activeTimers.delete(t);
      }, 1000);
      this.activeTimers.add(t);
      this.activeAmbientStack.delete(sid);
    }

    // Create scene specific gain
    const sceneGain = this.ctx.createGain();
    sceneGain.connect(this.ambienceBus);
    sceneGain.gain.value = 0;

    const nodes: AudioNode[] = [];
    nodes.push(...this.createAmbientTexture(profile.type, profile.filter, profile.freq, sceneGain, 1.0));

    // Handle crossfade
    this.activeAmbientStack.forEach((layer, key) => {
      if (key !== sid) {
        layer.gain.gain.setTargetAtTime(0, now, 1.5);
        const t = window.setTimeout(() => {
          layer.nodes.forEach(n => { try { (n as any).stop?.(); } catch(e) {} n.disconnect(); });
          layer.gain.disconnect();
          this.activeAmbientStack.delete(key);
          this.activeTimers.delete(t);
        }, 3000);
        this.activeTimers.add(t);
      }
    });

    this.activeAmbientStack.set(sid, { nodes, gain: sceneGain });
    sceneGain.gain.setTargetAtTime(1.0, now, fadeDuration);
    
    console.log("Active ambience section:", id);
    console.log("Active audio layers:", this.activeAmbientStack.size);
  }

  private createAmbientTexture(type: 'white'|'pink'|'brown', filterType: BiquadFilterType, freq: number, output: AudioNode, gainValue: number): AudioNode[] {
    if (!this.ctx || !this.noiseBuffers[type]) return [];
    const source = this.ctx.createBufferSource();
    source.buffer = this.noiseBuffers[type];
    source.loop = true;
    
    const filter = this.ctx.createBiquadFilter();
    filter.type = filterType;
    filter.frequency.setValueAtTime(freq, this.ctx.currentTime);
    
    const g = this.ctx.createGain();
    g.gain.value = gainValue;
    
    source.connect(filter);
    filter.connect(g);
    g.connect(output);
    source.start();
    
    return [source, filter, g];
  }

  private getAmbienceProfile(id: SceneId): SceneAmbienceProfile {
    // String cast for map which is a special internal state
    const sid = id as string;
    
    switch(sid) {
      case 'center':
        return { type: 'pink', filter: 'lowpass', freq: 400, clickType: 'tone', label: 'Centro - Brusio Lontano' };
      case 'cosmos': case 'high_air':
        return { type: 'white', filter: 'highpass', freq: 1500, clickType: 'harmonic', label: 'Cielo - Aria Alta' };
      case 'divine_light': case 'constellations':
        return { type: 'pink', filter: 'highpass', freq: 2500, clickType: 'harmonic', label: 'Luce - Armonici' };
      case 'abyss': case 'deep_abyss':
        return { type: 'brown', filter: 'lowpass', freq: 120, clickType: 'drop', label: 'Abisso - Correnti' };
      case 'the_drop': case 'water' as any: case 'sounding_water':
        return { type: 'pink', filter: 'lowpass', freq: 800, clickType: 'drop', label: 'Acqua - Gocce' };
      case 'microworld':
        return { type: 'pink', filter: 'bandpass', freq: 600, clickType: 'pizzicato', label: 'Micromondo' };
      case 'nature': case 'sonic_forest':
        return { type: 'pink', filter: 'lowpass', freq: 350, clickType: 'pizzicato', label: 'Natura - Foglie' };
      case 'zen': case 'zen_garden': case 'wind_chimes': case 'presence':
        return { type: 'pink', filter: 'lowpass', freq: 200, clickType: 'bell', label: 'Zen - Campanelle' };
      case 'map':
        return { type: 'pink', filter: 'lowpass', freq: 300, clickType: 'tone', label: 'Mappa - Neutro' };
      default:
        return { type: 'pink', filter: 'lowpass', freq: 400, clickType: 'tone', label: 'Atmosfera' };
    }
  }

  public triggerClickSound(id: SceneId) {
    if (!this.ambienceEnabled || !this.ctx || !this.ambienceBus) return;
    
    // Limits
    if (this.activeFXNodes.size > 8) return;

    const now = this.ctx.currentTime;
    const profile = this.getAmbienceProfile(id);
    
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    
    this.activeFXNodes.add(osc);
    this.activeFXNodes.add(g);
    
    const freqs = { harmonic: 880, drop: 220, pizzicato: 440, bell: 660, tone: 440 };
    const freq = freqs[profile.clickType] || 440;

    osc.frequency.setValueAtTime(freq, now);
    g.gain.setValueAtTime(0, now);

    switch(profile.clickType) {
      case 'harmonic':
        osc.type = 'sine';
        g.gain.setTargetAtTime(0.15, now, 0.01);
        g.gain.setTargetAtTime(0, now + 0.1, 0.4);
        break;
      case 'drop':
        osc.type = 'triangle';
        osc.frequency.exponentialRampToValueAtTime(freq / 2, now + 0.3);
        g.gain.setTargetAtTime(0.15, now, 0.01);
        g.gain.setTargetAtTime(0, now + 0.1, 0.5);
        break;
      case 'bell':
        osc.type = 'sine';
        g.gain.setTargetAtTime(0.15, now, 0.02);
        g.gain.setTargetAtTime(0, now + 0.1, 1.0);
        break;
      default:
        osc.type = 'sine';
        g.gain.setTargetAtTime(0.1, now, 0.01);
        g.gain.setTargetAtTime(0, now + 0.1, 0.3);
    }

    osc.connect(g);
    g.connect(this.ambienceBus);
    
    osc.start();
    osc.stop(now + 2);
    
    const t = window.setTimeout(() => {
      osc.disconnect();
      g.disconnect();
      this.activeFXNodes.delete(osc);
      this.activeFXNodes.delete(g);
      this.activeTimers.delete(t);
    }, 2100);
    
    this.activeTimers.add(t);
  }

  // --- PUBLIC API ---

  public get isMusicActive() { return this.musicEnabled; }
  public get isAmbienceActive() { return this.ambienceEnabled; }
}

export const audioEngine = new AudioEngine();
