import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AmbientType } from '../types';
import * as Layers from './ambient/AmbientLayers';

interface SectionAmbientProps {
  ambientType: AmbientType;
}

export function SectionAmbientLayer({ ambientType }: SectionAmbientProps) {
  const renderAmbientByType = (type: AmbientType) => {
    // Logging for visibility check as requested
    console.log("Ambient layer rendering:", {
      node: type,
      rendered: true
    });

    switch (type) {
      case "breath":
        return <Layers.BreathPulseLayer isDebug />;
      case "clouds_sky":
        return <Layers.CloudSkyLayer isDebug />;
      case "high_air_currents":
        return <Layers.HighAirLayer isDebug />;
      case "constellations_orbits":
        return <Layers.ConstellationOrbitLayer isDebug />;
      case "divine_light":
        return <Layers.DivineLightLayer isDebug />;
      case "fish_shadows":
        return <Layers.FishShadowLayer isDebug />;
      case "deep_sea_life":
        return <Layers.DeepSeaLifeLayer isDebug />;
      case "liquid_macro":
        return <Layers.LiquidMacroLayer isDebug />;
      case "micro_cells":
        return <Layers.MicroCellLayer isDebug />;
      case "nature_leaves":
        return <Layers.NatureLeavesLayer isDebug />;
      case "forest_branches_sound":
        return <Layers.SonicForestLayer isDebug />;
      case "instrument_lines":
        return <Layers.InstrumentLinesLayer isDebug />;
      case "water_ripples":
        return <Layers.WaterRipplesLayer isDebug />;
      case "zen_branches":
        return <Layers.ZenBranchLayer isDebug />;
      case "sand_lines":
        return <Layers.ZenGardenLayer isDebug />;
      case "chimes_visual":
        return <Layers.WindChimesVisualLayer isDebug />;
      case "minimal_presence":
        return <Layers.MinimalPresenceLayer isDebug />;
      case "map_motion":
        return <Layers.MapColorMotionLayer isDebug />;
      default:
        console.warn("Missing ambient layer for", type);
        return <Layers.DefaultAmbientLayer />;
    }
  };

  return (
    <div className="absolute inset-0 pointer-events-none z-[2] overflow-hidden">
      <AnimatePresence>
        <motion.div
          key={ambientType}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 2.5, ease: 'easeInOut' }}
          className="absolute inset-0 w-full h-full display-block visibility-visible"
        >
          {renderAmbientByType(ambientType)}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

