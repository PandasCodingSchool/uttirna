export type ChokepointType = 'strait' | 'canal' | 'chokepoint';

export type WorldRegion =
  | 'west-asia'
  | 'south-east-asia'
  | 'europe-mediterranean'
  | 'americas'
  | 'arctic-pacific';

export interface MaritimeChokepoint {
  slug: string;
  name: string;
  type: ChokepointType;
  region: WorldRegion;
  regionLabel: string;
  /** SVG viewBox 0..1000 x 0..500 */
  coords: { x: number; y: number };
  latLon: [number, number];
  connects: [string, string];
  separates: [string, string];
  borderingCountries: string[];
  /** ISO 3166-1 numeric codes matching world-atlas/countries-110m.json feature.id */
  borderingIsoCodes: string[];
  whyItMatters: string;
  whyItMattersBullets?: string[];
  seoTitle?: string;
  metaDescription?: string;
  intro?: string;
  lastVerified?: string;
  sources?: string[];
  mnemonic?: string;
  relatedSlugs: string[];
  /** Verified DB question IDs — badge displays automatically when non-empty */
  pyqIds?: number[];
  pyqYears?: number[];
  faqs: { q: string; a: string }[];
  source: string;
}

export const REGION_LABELS: Record<WorldRegion, string> = {
  'west-asia': 'West Asia & Red Sea',
  'south-east-asia': 'South & SE Asia',
  'europe-mediterranean': 'Europe & Mediterranean',
  americas: 'Americas',
  'arctic-pacific': 'Arctic & Pacific',
};

export const MARITIME_CHOKEPOINTS: MaritimeChokepoint[] = [
  {
    slug: 'strait-of-hormuz',
    name: 'Strait of Hormuz',
    type: 'strait',
    region: 'west-asia',
    regionLabel: 'West Asia & Red Sea',
    coords: { x: 656, y: 185 },
    latLon: [26.5, 56.3],
    connects: ['Persian Gulf', 'Gulf of Oman (Arabian Sea)'],
    separates: ['Iran (north)', 'Oman & UAE / Musandam Peninsula (south)'],
    borderingCountries: ['Iran', 'Oman', 'United Arab Emirates'],
    borderingIsoCodes: ['364', '512', '784'],
    whyItMatters:
      'Handles ~20% of global petroleum liquids trade. Critical to India’s energy security as a major share of crude and LNG imports transits here.',
    mnemonic: 'H-O-I: Hormuz separates Oman & Iran.',
    relatedSlugs: ['bab-el-mandeb', 'suez-canal'],
    faqs: [
      {
        q: 'Which two water bodies does the Strait of Hormuz connect?',
        a: 'It connects the Persian Gulf with the Gulf of Oman and the Arabian Sea.',
      },
      {
        q: 'Which countries border the Strait of Hormuz?',
        a: 'Iran to the north, and Oman (Musandam exclave) and the United Arab Emirates to the south.',
      },
    ],
    source: 'Oxford Student Atlas for India (4th Ed.) & US EIA World Oil Transit Chokepoints',
  },
  {
    slug: 'strait-of-malacca',
    name: 'Strait of Malacca',
    type: 'strait',
    region: 'south-east-asia',
    regionLabel: 'South & SE Asia',
    coords: { x: 778, y: 245 },
    latLon: [2.5, 101.5],
    connects: ['Andaman Sea (Indian Ocean)', 'South China Sea (Pacific Ocean)'],
    separates: ['Malay Peninsula (Malaysia/Thailand)', 'Sumatra Island (Indonesia)'],
    borderingCountries: ['Indonesia', 'Malaysia', 'Singapore', 'Thailand'],
    borderingIsoCodes: ['360', '458', '702', '764'],
    whyItMatters:
      'Shortest sea route between the Indian and Pacific Oceans, carrying over a quarter of global seaborne trade. Key to India’s Act East Policy and Indo-Pacific security.',
    mnemonic: 'M-M-S: Malacca between Malaysia & Sumatra.',
    relatedSlugs: ['strait-of-hormuz', 'bab-el-mandeb'],
    faqs: [
      {
        q: 'Which two oceans does the Strait of Malacca link?',
        a: 'It links the Indian Ocean (via the Andaman Sea) with the Pacific Ocean (via the South China Sea).',
      },
    ],
    source: 'Oxford Student Atlas for India (4th Ed.) & NCERT Class XI India: Physical Environment',
  },
  {
    slug: 'bab-el-mandeb',
    name: 'Bab-el-Mandeb',
    type: 'strait',
    region: 'west-asia',
    regionLabel: 'West Asia & Red Sea',
    coords: { x: 618, y: 214 },
    latLon: [12.6, 43.3],
    connects: ['Red Sea', 'Gulf of Aden (Arabian Sea)'],
    separates: ['Yemen (Arabian Peninsula)', 'Djibouti & Eritrea (Horn of Africa)'],
    borderingCountries: ['Yemen', 'Djibouti', 'Eritrea'],
    borderingIsoCodes: ['887', '262', '232'],
    whyItMatters:
      'Southern gateway to the Suez Canal; disruptions force ships around the Cape of Good Hope, raising freight and insurance costs for India–Europe trade.',
    mnemonic: 'Gate of Tears: connects Red Sea to Gulf of Aden (Yemen–Djibouti).',
    relatedSlugs: ['suez-canal', 'strait-of-hormuz'],
    faqs: [
      {
        q: 'Which countries border the Bab-el-Mandeb Strait?',
        a: 'Yemen on the Arabian Peninsula, and Djibouti and Eritrea on the Horn of Africa.',
      },
    ],
    source: 'Oxford Student Atlas for India (4th Ed.) & US EIA',
  },
  {
    slug: 'bosporus-and-dardanelles',
    name: 'Bosporus & Dardanelles (Turkish Straits)',
    type: 'strait',
    region: 'europe-mediterranean',
    regionLabel: 'Europe & Mediterranean',
    coords: { x: 580, y: 136 },
    latLon: [41.1, 29.1],
    connects: ['Black Sea', 'Aegean Sea (Mediterranean) via Sea of Marmara'],
    separates: ['European Turkey (Thrace)', 'Asian Turkey (Anatolia)'],
    borderingCountries: ['Turkey'],
    borderingIsoCodes: ['792'],
    whyItMatters:
      'Only maritime outlet for Black Sea grain and Russian/Caspian oil exports; governed by the 1936 Montreux Convention.',
    mnemonic: 'B-M-D: Black Sea → Bosporus → Marmara → Dardanelles → Aegean.',
    relatedSlugs: ['strait-of-gibraltar', 'suez-canal'],
    faqs: [
      {
        q: 'Which sea lies between the Bosporus and the Dardanelles?',
        a: 'The Sea of Marmara lies between the Bosporus (north-east) and the Dardanelles (south-west).',
      },
    ],
    source: 'Oxford Student Atlas for India (4th Ed.) & Montreux Convention (1936)',
  },
  {
    slug: 'strait-of-gibraltar',
    name: 'Strait of Gibraltar',
    type: 'strait',
    region: 'europe-mediterranean',
    regionLabel: 'Europe & Mediterranean',
    coords: { x: 485, y: 150 },
    latLon: [36.0, -5.6],
    connects: ['Atlantic Ocean', 'Mediterranean Sea'],
    separates: ['Iberian Peninsula (Spain/Gibraltar)', 'North Africa (Morocco)'],
    borderingCountries: ['Spain', 'Morocco', 'Gibraltar (UK)'],
    borderingIsoCodes: ['724', '504'],
    whyItMatters:
      'Western chokepoint of the Mediterranean–Suez corridor linking Europe, North Africa, and Atlantic shipping lanes.',
    relatedSlugs: ['suez-canal', 'bosporus-and-dardanelles'],
    faqs: [
      {
        q: 'Which two continents are separated by the Strait of Gibraltar?',
        a: 'Europe (Spain/Gibraltar) to the north and Africa (Morocco) to the south.',
      },
    ],
    source: 'Oxford Student Atlas for India (4th Ed.)',
  },
  {
    slug: 'suez-canal',
    name: 'Suez Canal',
    type: 'canal',
    region: 'west-asia',
    regionLabel: 'West Asia & Red Sea',
    coords: { x: 590, y: 166 },
    latLon: [30.5, 32.3],
    connects: ['Mediterranean Sea', 'Red Sea (Gulf of Suez)'],
    separates: ['Sinai Peninsula (Asia)', 'Mainland Egypt (Africa)'],
    borderingCountries: ['Egypt'],
    borderingIsoCodes: ['818'],
    whyItMatters:
      'Artificial sea-level waterway (~193 km) cutting ~7,000 km off the India–Europe route compared to sailing around Africa.',
    relatedSlugs: ['bab-el-mandeb', 'strait-of-gibraltar'],
    faqs: [
      {
        q: 'Which two seas does the Suez Canal connect?',
        a: 'It connects the Mediterranean Sea (at Port Said) with the Red Sea (at Suez).',
      },
    ],
    source: 'Suez Canal Authority & Oxford Student Atlas for India (4th Ed.)',
  },
  {
    slug: 'panama-canal',
    name: 'Panama Canal',
    type: 'canal',
    region: 'americas',
    regionLabel: 'Americas',
    coords: { x: 278, y: 225 },
    latLon: [9.1, -79.7],
    connects: ['Atlantic Ocean (Caribbean Sea)', 'Pacific Ocean (Gulf of Panama)'],
    separates: ['North America', 'South America (Isthmus of Panama)'],
    borderingCountries: ['Panama'],
    borderingIsoCodes: ['591'],
    whyItMatters:
      'Lock-based ~82 km canal vital for US East–West Coast and Americas–Asia trade; vulnerable to El Niño-induced Gatun Lake droughts.',
    relatedSlugs: ['suez-canal', 'bering-strait'],
    faqs: [
      {
        q: 'Why does the Panama Canal use locks unlike the Suez Canal?',
        a: 'Ships must be raised to Gatun Lake (~26 m above sea level) and lowered back down, whereas the Suez Canal is at sea level.',
      },
    ],
    source: 'Panama Canal Authority & Oxford Student Atlas for India (4th Ed.)',
  },
  {
    slug: 'bering-strait',
    name: 'Bering Strait',
    type: 'strait',
    region: 'arctic-pacific',
    regionLabel: 'Arctic & Pacific',
    coords: { x: 30, y: 72 },
    latLon: [65.8, -168.9],
    connects: ['Arctic Ocean (Chukchi Sea)', 'Pacific Ocean (Bering Sea)'],
    separates: ['Russia (Chukotka, Asia)', 'USA (Alaska, North America)'],
    borderingCountries: ['Russia', 'United States'],
    borderingIsoCodes: ['643', '840'],
    whyItMatters:
      'Separates Asia and North America by ~85 km and carries the International Date Line; gaining strategic importance as Arctic ice melts.',
    relatedSlugs: ['panama-canal', 'strait-of-malacca'],
    faqs: [
      {
        q: 'Which international line passes through the Bering Strait?',
        a: 'The International Date Line (approx. 180° meridian) passes through the Bering Strait between Russia and Alaska.',
      },
    ],
    source: 'Oxford Student Atlas for India (4th Ed.) & NCERT Class VI The Earth: Our Habitat',
  },
];
