export interface HeroStage {
  id: number;
  weekLabel: string;
  titlePrefix: string;
  titleItalic: string;
  subtitle: string;
  image: string;
  showCta?: boolean;
}

export interface StudioStat {
  value: string;
  label: string;
  detail: string;
}

export interface MaterialItem {
  id: string;
  name: string;
  tagline: string;
  image: string;
  origin: string;
  finish: string;
  warranty: string;
  description: string;
  specs: string[];
}

export interface ProcessStep {
  number: string;
  title: string;
  timeline: string;
  description: string;
}

export interface ProjectItem {
  id: string;
  neighborhood: string;
  category: string;
  title: string;
  duration: string;
  area: string;
  image: string;
  summary: string;
  highlights: string[];
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  location: string;
}

export const HERO_STAGES: HeroStage[] = [
  {
    id: 1,
    weekLabel: 'WEEK 0 · BARE SHELL',
    titlePrefix: 'An empty hall on Monday. Movie night ',
    titleItalic: 'in five weeks.',
    subtitle: 'Raw concrete, exposed conduits, and a laser-measured plan.',
    image: '/images/stage-1.png',
  },
  {
    id: 2,
    weekLabel: 'WEEK 2 · SURFACES',
    titlePrefix: 'Oak underfoot. Walnut ',
    titleItalic: 'on the wall.',
    subtitle: 'Engineered European herringbone parquet and fluted American walnut.',
    image: '/images/stage-2.png',
  },
  {
    id: 3,
    weekLabel: 'WEEK 3 · MILLWORK',
    titlePrefix: 'Shelves built ',
    titleItalic: 'into the room.',
    subtitle: 'Floor-to-ceiling joinery, floating media console, and concealed cabling.',
    image: '/images/stage-3.png',
  },
  {
    id: 4,
    weekLabel: 'WEEK 4 · FURNITURE',
    titlePrefix: 'Somewhere ',
    titleItalic: 'to sink into.',
    subtitle: 'Belgian linen sectional, terracotta boucle chairs, and travertine.',
    image: '/images/stage-4.png',
  },
  {
    id: 5,
    weekLabel: 'WEEK 5 · LIGHTING',
    titlePrefix: 'Light at ',
    titleItalic: 'every height.',
    subtitle: '2700K ceiling coves, recessed shelf strips, and warm linen pendant.',
    image: '/images/stage-5.png',
  },
  {
    id: 6,
    weekLabel: 'HANDOVER · READY',
    titlePrefix: 'Books on the shelves. Tea ',
    titleItalic: 'on the table.',
    subtitle: 'Styled, cleaned, and handed over in five weeks flat.',
    image: '/images/stage-6.png',
    showCta: true,
  },
];

export const STUDIO_STATS: StudioStat[] = [
  {
    value: '340',
    label: 'Living rooms',
    detail: 'Designed, built, and handed over across Mumbai since 2019.',
  },
  {
    value: '5 weeks',
    label: 'Typical build',
    detail: 'From signed 3D spec to movie night, with zero contractor handoffs.',
  },
  {
    value: '10 years',
    label: 'Guarantee',
    detail: 'Full structural coverage on custom joinery, flooring, and wiring.',
  },
];

export const MATERIALS: MaterialItem[] = [
  {
    id: 'walnut',
    name: 'Walnut',
    tagline: 'Fluted American walnut & kiln-dried oak joinery.',
    image: '/images/material-walnut.png',
    origin: 'FSC-certified North American Walnut & European Oak',
    finish: 'Zero-VOC natural matte hardwax oil',
    warranty: '10-year anti-warp & joinery guarantee',
    description:
      'Milled off-site to 0.5mm tolerances in our Bhiwandi workshop so installation takes days, not months.',
    specs: [
      'Moisture-stabilized for Mumbai coastal humidity',
      'Concealed soft-close Blum hardware throughout',
      'Integrated cable channels routed inside back panels',
    ],
  },
  {
    id: 'fabric',
    name: 'Fabric',
    tagline: 'Breathable Belgian linen & terracotta boucle.',
    image: '/images/material-fabric.png',
    origin: 'Woven in Flanders & Northern Italy',
    finish: 'PFAS-free stain-resistant treatment',
    warranty: '5-year seam, frame & cushion resilience warranty',
    description:
      'Selected for high Martindale rub counts and natural airflow in warm, humid living rooms.',
    specs: [
      '45,000+ Martindale abrasion rating',
      'Removable, dry-cleanable linen slipcovers',
      'High-resilience multi-density feather-wrapped foam',
    ],
  },
  {
    id: 'light',
    name: 'Light',
    tagline: 'Layered 2700K coves, shelf strips & linen pendants.',
    image: '/images/material-light.png',
    origin: 'CRI 95+ architectural LED drivers & brass dimmers',
    finish: 'Flicker-free warm 2700K–3000K dimming',
    warranty: '5-year driver & fixture replacement warranty',
    description:
      'Every room gets three independent lighting scenes—daytime task, evening unwind, and cinema dim.',
    specs: [
      'Recessed aluminum profiles hidden inside walnut shelves',
      'Concealed perimeter ceiling coves with zero hotspots',
      'Scene-programmable wall dimmers pre-wired on day one',
    ],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'First visit & laser measure',
    timeline: 'DAY 1–3',
    description:
      'A senior designer and site lead visit your home, scan the room to millimeter accuracy, and map natural light.',
  },
  {
    number: '02',
    title: '3D walk-through & fixed quote',
    timeline: 'WEEK 1',
    description:
      'You see every timber tone, fabric swatch, and light fixture in a full 3D model with one locked-in price.',
  },
  {
    number: '03',
    title: 'Off-site joinery & site prep',
    timeline: 'WEEK 2–4',
    description:
      'Our carpenters build your shelving and media console in our workshop while electricians prep concealed wiring.',
  },
  {
    number: '04',
    title: 'Install, lighting & handover',
    timeline: 'WEEK 5',
    description:
      'Flooring, millwork, furniture, and layered lighting come together cleanly—ready for your first evening in.',
  },
];

export const RECENT_PROJECTS: ProjectItem[] = [
  {
    id: 'bandra',
    neighborhood: 'Bandra',
    category: 'LIVING ROOM',
    title: 'Pali Hill Coastal Hall',
    duration: '5 weeks',
    area: '460 sq ft',
    image: '/images/project-bandra.png',
    summary:
      'Transformed a bare sea-breeze apartment shell into a calm linen-and-cane living room with acoustic oak flooring.',
    highlights: [
      'Pale European oak herringbone over acoustic underlay',
      'Custom cane-and-walnut lounge seating & linen drapery',
      'Concealed projector drop and warm perimeter coves',
    ],
  },
  {
    id: 'powai',
    neighborhood: 'Powai',
    category: 'TURNKEY BUILD',
    title: 'Lakeview Walnut Residence',
    duration: '4.5 weeks',
    area: '520 sq ft',
    image: '/images/project-powai.png',
    summary:
      'Full living-room build for a young family overlooking Powai Lake, centered around a fluted walnut media wall.',
    highlights: [
      'Floor-to-ceiling fluted walnut with floating console',
      'Oatmeal boucle modular sectional & travertine plinth',
      'Three-scene warm 2700K architectural dimming',
    ],
  },
  {
    id: 'worli',
    neighborhood: 'Worli',
    category: 'PENTHOUSE HALL',
    title: 'Sea Face Evening Lounge',
    duration: '5 weeks',
    area: '610 sq ft',
    image: '/images/project-worli.png',
    summary:
      'High-rise dusk-oriented living room balancing smoked oak paneling with curved cream seating and stone.',
    highlights: [
      'Smoked oak architectural paneling & bronze floor lamps',
      'Curved bouclé sofa oriented toward the Arabian Sea',
      'Marine-grade hardware for coastal salt-air durability',
    ],
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    quote:
      'We walked into an empty concrete shell in September. Five weeks later to the day, the walnut shelving was lit, the linen sofa was in place, and we watched a film that night.',
    author: 'Nikhil & Rhea Kapoor',
    location: 'Pali Hill, Bandra',
  },
  {
    id: 't2',
    quote:
      'Having one fixed quote and the same carpenters who built the 3D render install it in our home meant zero contractor chasing and zero surprises.',
    author: 'Siddharth Nair',
    location: 'Hiranandani Gardens, Powai',
  },
  {
    id: 't3',
    quote:
      'The three-scene lighting completely changed how our living room feels after 7 pm. Every wire, dimmer, and shelf joint is invisible.',
    author: 'Meera & Devansh Shah',
    location: 'Worli Sea Face',
  },
];
