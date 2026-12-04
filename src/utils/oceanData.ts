export type OceanZone = 'All' | 'Surface' | 'Twilight' | 'Deep Sea';

export interface StatItem {
  id: string;
  value: string;
  label: string;
  sublabel: string;
  icon: 'waves-species' | 'waves-ocean' | 'origin' | 'eye';
}

export interface StoryPillar {
  id: string;
  title: string;
  description: string;
  icon: 'clock' | 'jellyfish' | 'globe';
}

export interface DiscoverCard {
  id: 'species' | 'habitats' | 'conservation';
  title: string;
  description: string;
  image: string;
  alt: string;
}

export interface SpeciesRecord {
  id: string;
  name: string;
  scientificName: string;
  zone: Exclude<OceanZone, 'All'>;
  depthRange: string;
  bellDiameter: string;
  bioluminescent: boolean;
  summary: string;
}

export interface HabitatRecord {
  id: string;
  name: string;
  depth: string;
  temperature: string;
  description: string;
}

export interface ConservationAction {
  id: string;
  title: string;
  metric: string;
  description: string;
}

export const STATS_ITEMS: StatItem[] = [
  {
    id: 'species-discovered',
    value: '500+',
    label: 'SPECIES DISCOVERED',
    sublabel: 'And counting...',
    icon: 'waves-species',
  },
  {
    id: 'ocean-covered',
    value: '70%',
    label: 'OCEAN COVERED',
    sublabel: 'A vast world to explore.',
    icon: 'waves-ocean',
  },
  {
    id: 'years-existence',
    value: '500M+',
    label: 'YEARS OF EXISTENCE',
    sublabel: 'Older than dinosaurs.',
    icon: 'origin',
  },
  {
    id: 'curiosity-sparked',
    value: '1M+',
    label: 'CURIOSITY SPARKED',
    sublabel: 'By the magic of the deep.',
    icon: 'eye',
  },
];

export const STORY_PILLARS: StoryPillar[] = [
  {
    id: 'origins',
    title: 'Ancient Origins',
    description: '500M+ years of existence',
    icon: 'clock',
  },
  {
    id: 'design',
    title: 'Simple Design',
    description: 'Highly efficient and adaptable',
    icon: 'jellyfish',
  },
  {
    id: 'presence',
    title: 'Global Presence',
    description: 'From surface to deep sea',
    icon: 'globe',
  },
];

export const DISCOVER_CARDS: DiscoverCard[] = [
  {
    id: 'species',
    title: 'Species Library',
    description: 'Explore hundreds of jellyfish species from around the world.',
    image: `${import.meta.env.BASE_URL}src/assets/images/card_species_hd_1796297265153.jpg`,
    alt: 'Bioluminescent golden and blue jellyfish specimen',
  },
  {
    id: 'habitats',
    title: 'Habitats',
    description: 'Discover the incredible places where jellyfish live and thrive.',
    image: `${import.meta.env.BASE_URL}src/assets/images/card_habitats_hd_1796297265063.jpg`,
    alt: 'Translucent blue jellyfish drifting in open pelagic water',
  },
  {
    id: 'conservation',
    title: 'Conservation',
    description: 'Learn how we protect our oceans and their delicate creatures.',
    image: `${import.meta.env.BASE_URL}src/assets/images/card_conservation_hd_1796297267387.jpg`,
    alt: 'Iridescent violet and rose jellyfish swimming through deep currents',
  },
];

export const SPECIES_LIBRARY: SpeciesRecord[] = [
  {
    id: 'moon-jelly',
    name: 'Moon Jellyfish',
    scientificName: 'Aurelia aurita',
    zone: 'Surface',
    depthRange: '0–200 m',
    bellDiameter: '25–40 cm',
    bioluminescent: false,
    summary:
      'Recognizable by its four horseshoe-shaped gonads visible through a translucent saucer bell.',
  },
  {
    id: 'crystal-jelly',
    name: 'Crystal Jelly',
    scientificName: 'Aequorea victoria',
    zone: 'Surface',
    depthRange: '0–300 m',
    bellDiameter: '8–20 cm',
    bioluminescent: true,
    summary:
      'Source of green fluorescent protein (GFP), producing flashes of blue-green light along its bell rim.',
  },
  {
    id: 'mauve-stinger',
    name: 'Mauve Stinger',
    scientificName: 'Pelagia noctiluca',
    zone: 'Twilight',
    depthRange: '150–1,000 m',
    bellDiameter: '6–12 cm',
    bioluminescent: true,
    summary:
      'An open-ocean vertical migrator glowing violet-pink when disturbed by currents.',
  },
  {
    id: 'atolla',
    name: 'Atolla Crown Jelly',
    scientificName: 'Atolla wyvillei',
    zone: 'Deep Sea',
    depthRange: '1,000–4,000 m',
    bellDiameter: '10–20 cm',
    bioluminescent: true,
    summary:
      'Emits a rotating ring of electric-blue bioluminescent pulses in the midnight zone to deter predators.',
  },
];

export const HABITAT_ZONES: HabitatRecord[] = [
  {
    id: 'epipelagic',
    name: 'Sunlit Epipelagic Waters',
    depth: '0 – 200 m',
    temperature: '10°C – 28°C',
    description:
      'Coastal bays, upwelling shelves, and open surface currents where blooms gather to feed on plankton.',
  },
  {
    id: 'mesopelagic',
    name: 'The Twilight Zone',
    depth: '200 – 1,000 m',
    temperature: '4°C – 10°C',
    description:
      'Faint blue twilight where bioluminescent medusae migrate upward each dusk to forage safely.',
  },
  {
    id: 'bathypelagic',
    name: 'Abyssal & Midnight Trenches',
    depth: '1,000 – 4,000+ m',
    temperature: '1°C – 4°C',
    description:
      'Near-freezing, pitch-dark depths home to slow-drifting crown jellies and giant phantom medusae.',
  },
];

export const CONSERVATION_INITIATIVES: ConservationAction[] = [
  {
    id: 'plastic-free',
    title: 'Single-Use Plastic Interception',
    metric: '42 tons diverted annually',
    description:
      'Drifting plastic bags resemble jellyfish to sea turtles and filter feeders; coastal cleanup networks intercept debris before it reaches open gyres.',
  },
  {
    id: 'acoustic-monitoring',
    title: 'Non-Invasive Pelagic Surveys',
    metric: '18 marine sanctuaries tracked',
    description:
      'Low-impact ROV optical transects monitor jellyfish bloom dynamics and ocean acidification shifts without disturbing fragile bells.',
  },
  {
    id: 'youth-outreach',
    title: 'Open Ocean Literacy',
    metric: '64,000 students reached',
    description:
      'Interactive marine curricula connect coastal and inland classrooms with live pelagic research expeditions.',
  },
];

export const DONATION_PRESETS = [15, 35, 75, 150] as const;

export function validateEmail(email: string): { valid: boolean; error?: string } {
  const trimmed = email.trim();
  if (!trimmed) {
    return { valid: false, error: 'Please enter an email address.' };
  }
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailPattern.test(trimmed)) {
    return { valid: false, error: 'Please enter a valid email address.' };
  }
  return { valid: true };
}

export function validateDonationAmount(amount: number): { valid: boolean; error?: string } {
  if (!Number.isFinite(amount) || amount <= 0) {
    return { valid: false, error: 'Please enter a donation amount greater than $0.' };
  }
  if (amount > 100000) {
    return { valid: false, error: 'For contributions above $100,000, please contact our conservation team.' };
  }
  return { valid: true };
}

export function calculateImpactSummary(amount: number): string {
  if (!Number.isFinite(amount) || amount <= 0) {
    return 'Select an amount to preview conservation impact.';
  }
  const litersSampled = Math.round(amount * 120);
  const studentsReached = Math.max(1, Math.floor(amount / 15));
  return `Funds ${litersSampled.toLocaleString()} L of pelagic water sampling and ${studentsReached} ocean education kit${studentsReached === 1 ? '' : 's'}.`;
}

export function filterSpeciesByZone(
  species: SpeciesRecord[],
  zone: OceanZone
): SpeciesRecord[] {
  if (zone === 'All') {
    return species;
  }
  return species.filter((item) => item.zone === zone);
}
