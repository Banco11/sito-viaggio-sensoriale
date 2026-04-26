/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type SceneId = 
  | 'center' 
  | 'cosmos' 
  | 'abyss' 
  | 'nature' 
  | 'zen'
  | 'high_air'
  | 'constellations'
  | 'divine_light'
  | 'deep_abyss'
  | 'the_drop'
  | 'microworld'
  | 'sonic_forest'
  | 'instruments_air'
  | 'sounding_water'
  | 'zen_garden'
  | 'wind_chimes'
  | 'presence';

export type AmbientType = 
  | 'breath' 
  | 'clouds_sky' 
  | 'high_air_currents' 
  | 'constellations_orbits' 
  | 'divine_light' 
  | 'fish_shadows' 
  | 'deep_sea_life' 
  | 'liquid_macro' 
  | 'micro_cells' 
  | 'nature_leaves' 
  | 'forest_branches_sound' 
  | 'instrument_lines' 
  | 'water_ripples' 
  | 'zen_branches' 
  | 'sand_lines' 
  | 'chimes_visual' 
  | 'minimal_presence'
  | 'map_motion';

export interface SceneNode {
  id: SceneId;
  ambientType: AmbientType;
  title: string;
  text: string;
  messages: string[];
  x: number;
  y: number;
  label: string;
  theme: 'dark' | 'light';
  bgColor: string;
  availableDirections: {
    up?: SceneId;
    down?: SceneId;
    left?: SceneId;
    right?: SceneId;
  };
}

export interface Coordinates {
  x: number;
  y: number;
}

export interface Ripple {
  x: number;
  y: number;
  r: number;
  opacity: number;
  id: number;
  isAura?: boolean;
}

export const ZEN_PHRASES = [
  "Il silenzio non è assenza. È una forma più sottile dell’ascolto.",
  "Essere presenti è più difficile che essere altrove.",
  "Ogni traccia è un pensiero che ha scelto di non spiegarsi.",
  "La calma non ferma il mondo. Lo rende leggibile.",
  "Sentire è vedere con un’altra parte del corpo.",
  "Il vuoto non manca di cose. Manca di rumore.",
  "A volte capire significa togliere, non aggiungere.",
  "Anche ciò che svanisce lascia una forma.",
  "Il gesto più piccolo può cambiare la superficie del mondo.",
  "Dove finisce il rumore, comincia la misura delle cose.",
];

export const NODES: Record<SceneId, SceneNode> = {
  center: {
    id: 'center',
    ambientType: 'breath',
    title: 'IL RESPIRO',
    text: 'Ogni viaggio comincia da una vibrazione invisibile.',
    messages: [
      "Prima del pensiero, c’è un respiro.",
      "Ogni viaggio comincia da una vibrazione invisibile.",
      "Ciò che chiami inizio è spesso solo il primo momento in cui te ne accorgi.",
      "Il mondo non appare: affiora.",
      "Anche il silenzio ha una soglia.",
      "La presenza non chiede permesso: accade.",
      "Ogni direzione è un modo diverso di ascoltare.",
      "Muoversi non significa partire. A volte significa entrare.",
      "La realtà comincia quando smettiamo di attraversarla distratti.",
      "Il centro non è un punto fermo. È il luogo da cui tutto può muoversi."
    ],
    x: 0,
    y: 0,
    label: 'Ritorna al Centro',
    theme: 'dark',
    bgColor: '#020e0a',
    availableDirections: {
      up: 'cosmos',
      down: 'abyss',
      right: 'nature',
      left: 'zen',
    },
  },
  cosmos: {
    id: 'cosmos',
    ambientType: 'clouds_sky',
    title: 'ASCESA',
    text: 'Guardare il cielo significa misurare la propria piccolezza senza diminuirsi.',
    messages: [
      "Guardare il cielo significa misurare la propria piccolezza senza diminuirsi.",
      "La distanza non è assenza. È un’altra forma della presenza.",
      "Il cielo non risponde: allarga.",
      "Ogni stella è una domanda che ha imparato a brillare da sola.",
      "Forse chiamiamo infinito ciò che non riusciamo a consumare.",
      "Salire non è fuggire. È cambiare scala.",
      "La vertigine è il pensiero quando guarda troppo lontano.",
      "Il buio del cielo non nega la luce: la rende leggibile.",
      "L’altezza insegna che il centro non è sempre sotto di noi.",
      "Ogni punto luminoso è un silenzio arrivato da lontano."
    ],
    x: 0,
    y: -1,
    label: 'Sali ancora',
    theme: 'dark',
    bgColor: '#010810',
    availableDirections: {
      down: 'center',
      up: 'high_air',
    },
  },
  high_air: {
    id: 'high_air',
    ambientType: 'high_air_currents',
    title: 'ARIA ALTA',
    text: 'Più sali, più il mondo perde peso e acquista distanza.',
    messages: [
      "Più sali, più il mondo perde peso e acquista distanza.",
      "L’aria alta non trattiene: lascia passare.",
      "A certe altezze anche i pensieri diventano più leggeri.",
      "Il vento non ha forma, ma sa indicare una direzione.",
      "Lontano dal suolo, ogni cosa sembra meno definitiva.",
      "La leggerezza non è superficialità. È precisione senza peso.",
      "Ci sono luoghi in cui respirare diventa una forma di conoscenza.",
      "L’orizzonte non chiude lo spazio. Lo promette.",
      "L’aria insegna a non possedere ciò che attraversiamo.",
      "Salire significa accettare che il mondo diventi più vasto di noi."
    ],
    x: 0,
    y: -2,
    label: 'Verso le vette',
    theme: 'dark',
    bgColor: '#010c1a',
    availableDirections: {
      down: 'cosmos',
      right: 'constellations',
      left: 'divine_light',
    },
  },
  constellations: {
    id: 'constellations',
    ambientType: 'constellations_orbits',
    title: 'COSTELLAZIONI',
    text: 'Unire i punti è il modo umano di chiedere ordine all’infinito.',
    messages: [
      "Unire i punti è il modo umano di chiedere ordine all’infinito.",
      "Le costellazioni non sono nel cielo. Sono nel nostro bisogno di leggere.",
      "Ogni linea tra le stelle è una forma di desiderio.",
      "L’universo non disegna figure: siamo noi a cercare un alfabeto.",
      "Orientarsi significa inventare relazioni nel vuoto.",
      "La distanza tra due stelle è anche lo spazio di una story.",
      "A volte il senso nasce solo quando colleghiamo ciò che era separato.",
      "Una mappa non possiede il cielo. Lo rende attraversabile.",
      "Le stelle non si toccano, eppure costruiscono forme.",
      "Ogni costellazione è una memoria proiettata nella notte."
    ],
    x: 1,
    y: -2,
    label: 'Traccia il cielo',
    theme: 'dark',
    bgColor: '#0d011a',
    availableDirections: {
      left: 'high_air',
    },
  },
  divine_light: {
    id: 'divine_light',
    ambientType: 'divine_light',
    title: 'LUCE',
    text: 'Forse chiamiamo divino ciò che non possiamo afferrare senza rovinarlo.',
    messages: [
      "Forse chiamiamo divino ciò che non possiamo afferrare senza rovinarlo.",
      "La luce non spiega: rivela.",
      "Ciò che abbaglia non sempre nasconde. A volte protegge.",
      "Il sacro comincia dove il controllo diventa insufficiente.",
      "Non tutto ciò che supera il linguaggio è vuoto.",
      "La luce più profonda non elimina l’ombra. La rende necessaria.",
      "La meraviglia è una forma di attenzione che non pretende possesso.",
      "Ci sono presenze che si sentono meglio da lontano.",
      "L’invisibile non è il contrario del reale.",
      "Il mistero non chiede fede: chiede ascolto."
    ],
    x: -1,
    y: -2,
    label: 'Guarda la luce',
    theme: 'dark',
    bgColor: '#011a1a',
    availableDirections: {
      right: 'high_air',
    },
  },
  abyss: {
    id: 'abyss',
    ambientType: 'fish_shadows',
    title: 'PROFONDITÀ',
    text: 'Ciò che scende non scompare. Cambia densità.',
    messages: [
      "Ciò che scende non scompare. Cambia densità.",
      "L’invisibile non è lontano. È troppo vicino per essere visto.",
      "Ogni superficie nasconde una profondità che non sospettavi.",
      "La materia non è muta: vibra in un linguaggio che abbiamo dimenticato.",
      "Discendere significa smettere di cercare solo ciò che brilla.",
      "Nel profondo, il tempo non corre. Si deposita.",
      "L’acqua non conserva la forma delle cose, ma ne ricorda il passaggio.",
      "La profondità non è buio: è lentezza della luce.",
      "Ciò che affonda non sempre cade. A volte ritorna all’origine.",
      "Ogni abisso è anche una domanda rivolta verso l’interno."
    ],
    x: 0,
    y: 1,
    label: 'Entra nell’abisso',
    theme: 'dark',
    bgColor: '#000508',
    availableDirections: {
      up: 'center',
      down: 'deep_abyss',
    },
  },
  deep_abyss: {
    id: 'deep_abyss',
    ambientType: 'deep_sea_life',
    title: 'ABISSO',
    text: 'Nel buio, la vita inventa la propria luce.',
    messages: [
      "Nel buio, la vita inventa la propria luce.",
      "L’oscurità non è vuota. È piena di ciò che non sappiamo vedere.",
      "A certe profondità il silenzio diventa pressione.",
      "La vita non aspetta condizioni perfette. Impara a brillare dove può.",
      "Il fondo del mare non è fine. È un altro inizio.",
      "Ci sono mondi che esistono senza chiedere testimoni.",
      "Il buio rende ogni minimo bagliore una rivelazione.",
      "La profondità non ha fretta di essere compresa.",
      "Anche ciò che sembra immobile partecipa a un movimento più lento.",
      "Scendere abbastanza significa incontrare forme di luce più antiche."
    ],
    x: 0,
    y: 2,
    label: 'Ancor più fondo',
    theme: 'dark',
    bgColor: '#000812',
    availableDirections: {
      up: 'abyss',
      left: 'the_drop',
      right: 'microworld',
    },
  },
  the_drop: {
    id: 'the_drop',
    ambientType: 'liquid_macro',
    title: 'LA GOCCIA',
    text: 'Un universe può stare in ciò che non guardiamo.',
    messages: [
      "Un universo può stare in ciò che non guardiamo.",
      "Una goccia è sufficiente per contenere un mondo.",
      "Il piccolo non è il contrario dell’immenso.",
      "Ogni rifrazione è una verità che cambia angolo.",
      "La trasparenza non significa assenza di mistero.",
      "Nell’acqua minima, il mondo si moltiplica.",
      "Guardare da vicino significa perdere la sicurezza delle proporzioni.",
      "Una goccia non imita il mare. Lo ricorda.",
      "Il dettaglio è un infinito che ha scelto una misura.",
      "Anche ciò che cade può diventare specchio."
    ],
    x: -1,
    y: 2,
    label: 'Riflesso liquido',
    theme: 'dark',
    bgColor: '#001212',
    availableDirections: {
      right: 'deep_abyss',
    },
  },
  microworld: {
    id: 'microworld',
    ambientType: 'micro_cells',
    title: 'MICROMONDO',
    text: 'L’invisibile non è lontano. È troppo vicino per essere visto.',
    messages: [
      "L’invisibile non è lontano. È troppo vicino per essere visto.",
      "Ciò che sembra piccolo spesso è immensamente raccolto.",
      "La materia pensa senza parole, attraverso forme e relazioni.",
      "Ogni cellula è una grammatica in movimento.",
      "Il mondo microscopico non è minore. È più segreto.",
      "La vita comincia molto prima di diventare riconoscibile.",
      "Nel minimo, la complessità non diminuisce: si concentra.",
      "Ogni organismo è una città che respira in silenzio.",
      "La precisione della vita precede il nostro bisogno di capirla.",
      "Guardare dentro significa scoprire che il fuori era solo una soglia."
    ],
    x: 1,
    y: 2,
    label: 'Dettaglio eterno',
    theme: 'dark',
    bgColor: '#001208',
    availableDirections: {
      left: 'deep_abyss',
    },
  },
  nature: {
    id: 'nature',
    ambientType: 'nature_leaves',
    title: 'RISONANZA',
    text: 'Ogni foglia trattiene una nota. Ogni vento la libera.',
    messages: [
      "Ogni foglia trattiene una nota. Ogni vento la libera.",
      "La natura non è silenziosa: siamo noi che non ascoltiamo abbastanza a lungo.",
      "Il paesaggio ha una voce, ma non usa parole.",
      "Camminare è una forma di ascolto.",
      "Il vento non attraversa le cose. Le interroga.",
      "Ogni suono è un incontro tra una materia e un gesto.",
      "La bellezza non chiede attenzione: la merita.",
      "La natura non ripete: varia.",
      "Ogni cosa viva modifica l’aria attorno a sé.",
      "Ascoltare il mondo significa riconoscere che non siamo al centro del suono."
    ],
    x: 1,
    y: 0,
    label: 'Ascolta la linfa',
    theme: 'dark',
    bgColor: '#0a0a04',
    availableDirections: {
      left: 'center',
      right: 'sonic_forest',
    },
  },
  sonic_forest: {
    id: 'sonic_forest',
    ambientType: 'forest_branches_sound',
    title: 'BOSCO SONORO',
    text: 'La natura non è silenziosa. Siamo noi che ascoltiamo troppo in fretta.',
    messages: [
      "La natura non è silenziosa. Siamo noi che ascoltiamo troppo in fretta.",
      "Un bosco non è un luogo: è una conversazione lenta.",
      "Ogni ramo possiede una memoria del vento.",
      "Le foglie parlano con la lingua delle superfici.",
      "Nel bosco, il suono non arriva mai da un solo punto.",
      "La risonanza è il modo in cui le cose si riconoscono.",
      "Ciò che vibra non è mai completamente solo.",
      "Il fruscio è una scrittura senza inchiostro.",
      "Ogni passo cambia l’acustica del mondo.",
      "Ascoltare il bosco significa accettare di non dominarne la voce."
    ],
    x: 2,
    y: 0,
    label: 'Tra i rami',
    theme: 'dark',
    bgColor: '#081200',
    availableDirections: {
      left: 'nature',
      up: 'instruments_air',
      down: 'sounding_water',
    },
  },
  instruments_air: {
    id: 'instruments_air',
    ambientType: 'instrument_lines',
    title: 'STRUMENTI',
    text: 'La musica non comincia negli strumenti. Comincia nella materia che accetta di vibrare.',
    messages: [
      "La musica non comincia negli strumenti. Comincia nella materia che accetta di vibrare.",
      "Una corda è un confine che impara a cantare.",
      "Il suono nasce quando una forma viene attraversata.",
      "Ogni strumento è un corpo che ha trovato un modo di rispondere.",
      "La musica rende visibile ciò che la materia sente.",
      "Non suoniamo soltanto strumenti. Suoniamo distanze.",
      "Ogni nota è un gesto che resta nell’aria più a lungo del corpo.",
      "Il legno, il metallo, l’acqua: tutto può diventare voce.",
      "La risonanza non appartiene a chi la produce, ma a chi la lascia passare.",
      "Il silenzio prima della nota è già parte della musica."
    ],
    x: 2,
    y: -1,
    label: 'Vibrazioni',
    theme: 'dark',
    bgColor: '#121200',
    availableDirections: {
      down: 'sonic_forest',
    },
  },
  sounding_water: {
    id: 'sounding_water',
    ambientType: 'water_ripples',
    title: 'ACQUA',
    text: 'Ogni suono è un incontro tra una materia e un gesto.',
    messages: [
      "Ogni suono è un incontro tra una materia e un gesto.",
      "L’acqua non conserva la forma, ma amplifica il passaggio.",
      "Una goccia può essere ritmo, memoria, superficie, ritorno.",
      "Il riflesso non copia il mondo. Lo trasforma in vibrazione.",
      "Ciò che scorre non è mai identico a se stesso.",
      "L’acqua insegna alla musica a non restare ferma.",
      "Ogni onda è una notizia che si allontana dal suo centro.",
      "Il suono liquido non colpisce: avvolge.",
      "La superficie dell’acqua è il luogo dove il visibile impara a tremare.",
      "Ascoltare l’acqua significa accettare una forma che cambia mentre esiste."
    ],
    x: 2,
    y: 1,
    label: 'Flusso',
    theme: 'dark',
    bgColor: '#120800',
    availableDirections: {
      up: 'sonic_forest',
    },
  },
  zen: {
    id: 'zen',
    ambientType: 'zen_branches',
    title: 'SILENZIO',
    text: 'Il suono non rompe il vuoto. Lo rende visibile.',
    messages: [
      "Il suono non rompe il vuoto. Lo rende visibile.",
      "Il silenzio non è assenza. È una forma più sottile dell’ascolto.",
      "Essere presenti è più difficile che essere altrove.",
      "La calma non ferma il mondo. Lo rende leggibile.",
      "Sentire è vedere con un’altra parte del corpo.",
      "Il vuoto non manca di cose. Manca di rumore.",
      "A volte capire significa togliere, non aggiungere.",
      "Anche ciò che svanisce lascia una forma.",
      "Il gesto più piccolo può cambiare la superficie del mondo.",
      "Dove finisce il rumore, comincia la misura delle cose."
    ],
    x: -1,
    y: 0,
    label: 'Attraversa il giardino',
    theme: 'dark',
    bgColor: '#0d0702',
    availableDirections: {
      right: 'center',
      left: 'zen_garden',
    },
  },
  zen_garden: {
    id: 'zen_garden',
    ambientType: 'sand_lines',
    title: 'GIARDINO',
    text: 'Ogni traccia è un pensiero che ha scelto di non spiegarsi.',
    messages: [
      "Ogni traccia è un pensiero che ha scelto di non spiegarsi.",
      "La sabbia non conserva tutto. Conserva ciò che basta.",
      "Una linea lenta può dire più di una forma compiuta.",
      "Il giardino non rappresenta il mondo. Lo riduce fino all’essenziale.",
      "Ciò che è semplice non è povero. È selezionato.",
      "La ripetizione diventa pace solo quando smette di essere automatica.",
      "Ogni pietra è un centro provvisorio.",
      "Lo spazio vuoto non divide: permette.",
      "Nel gesto misurato, il tempo diventa visibile.",
      "La bellezza del giardino sta in ciò che non pretende di spiegare."
    ],
    x: -2,
    y: 0,
    label: 'Sabbia e pietra',
    theme: 'dark',
    bgColor: '#120a00',
    availableDirections: {
      right: 'zen',
      up: 'wind_chimes',
      down: 'presence',
    },
  },
  wind_chimes: {
    id: 'wind_chimes',
    ambientType: 'chimes_visual',
    title: 'CAMPANELLE',
    text: 'Il suono non occupa lo spazio. Lo rivela.',
    messages: [
      "Il suono nella occupo lo spazio. Lo rivela.",
      "Le campanelle non suonano il vento: lo traducono.",
      "Ogni tintinnio è una piccola prova dell’invisibile.",
      "Il metallo diventa leggero quando accetta di essere mosso.",
      "La musica più sottile nasce da ciò che non si vede.",
      "Il vento non ha voce, finché qualcosa non gli risponde.",
      "Un suono breve può aprire una durata immensa.",
      "Il silenzio dopo la campanella è parte del suono.",
      "Ogni risonanza è una presenza che si allontana lentamente.",
      "Ascoltare il vento significa fidarsi di ciò che non ha forma."
    ],
    x: -2,
    y: -1,
    label: 'Rintocchi',
    theme: 'dark',
    bgColor: '#120600',
    availableDirections: {
      down: 'zen_garden',
    },
  },
  presence: {
    id: 'presence',
    ambientType: 'minimal_presence',
    title: 'PRESENZA',
    text: 'Essere qui è già una forma di viaggio.',
    messages: [
      "Essere qui è già una forma di viaggio.",
      "La presenza non aggiunge nulla. Toglie distanza.",
      "Restare è un movimento più difficile.",
      "Il presente non è un istante: è una profondità.",
      "A volte il mondo cambia quando smettiamo di inseguirlo.",
      "La quiete non è immobilità. È attenzione senza fuga.",
      "Ciò che cerchi lontano può cominciare sotto il tuo respiro.",
      "Il corpo conosce prima che il pensiero nomini.",
      "Essere presenti significa lasciare che le cose arrivino alla loro velocità.",
      "Il viaggio più lungo è quello che smette di evitare il luogo in cui sei."
    ],
    x: -2,
    y: 1,
    label: 'Qui e ora',
    theme: 'dark',
    bgColor: '#100804',
    availableDirections: {
      up: 'zen_garden',
    },
  },
};
