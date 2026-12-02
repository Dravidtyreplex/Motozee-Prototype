export interface ProductModel {
  name: string;
  brand: string;
  spec: string;
  price: string;
  bestFor: string;
}

export interface ProductItem {
  id: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  brands: string[];
  highlights: string[];
  startingPrice: string;
  featuredModels: ProductModel[];
}

export interface ServiceItem {
  id: string;
  name: string;
  shortLines: [string, string];
  description: string;
  duration: string;
  price: string;
  includes: string[];
  workflow: { step: string; title: string; detail: string }[];
  image: string;
}

export interface StoreGalleryPhoto {
  id: string;
  title: string;
  space: 'Showroom & Lounge' | 'Precision Bays' | 'Exteriors';
  caption: string;
  image: string;
  location: string;
}

export interface StoreItem {
  id: string;
  city: string;
  area: string;
  address: string;
  hours: string;
  phone: string;
  bays: string;
  image: string;
  highlights: string[];
  gallery: StoreGalleryPhoto[];
}

export interface ReviewItem {
  id: string;
  quote: string;
  name: string;
  city: string;
  storeId: string;
  rating: number;
  avatar: string;
  vehicle: string;
}

export interface VideoItem {
  id: string;
  title: string;
  duration: string;
  platform: 'youtube' | 'instagram';
  thumbnail: string;
  description: string;
  chapters: { time: string; label: string }[];
}

export const HERO_IMAGE = '/src/assets/images/hero_sports_wheel_1795691728945.jpg';
export const WET_TYRE_IMAGE = '/src/assets/images/wet_tyre_macro_1795691733803.jpg';
export const EXPERIENCE_STORE_IMAGE = '/src/assets/images/store_gurugram_flagship.jpg';
export const ALIGNMENT_SERVICE_IMAGE = '/src/assets/images/precision_wheel_alignment_1795691736421.jpg';
export const SCENIC_ROAD_IMAGE = '/src/assets/images/scenic_mountain_road_1795691741574.jpg';

// Dedicated Store Interior & Architectural Gallery Images
export const STORE_LOUNGE_IMAGE = '/src/assets/images/store_gurugram_lounge.jpg';
export const STORE_ALLOY_WALL_IMAGE = '/src/assets/images/store_alloy_wall_1795696319763.jpg';
export const STORE_TYRE_GALLERY_IMAGE = '/src/assets/images/store_gurugram_inventory.jpg';
export const STORE_SERVICE_BAYS_IMAGE = '/src/assets/images/store_gurugram_machines.jpg';
export const STORE_RECEPTION_IMAGE = '/src/assets/images/store_gurugram_reception.jpg';
export const VIDEO_SERVICE_BAY_IMAGE = '/src/assets/images/video_service_bay_1795691742178.jpg';

export const STORE_GALLERY_PHOTOS: StoreGalleryPhoto[] = [
  {
    id: 'flagship-exterior',
    title: 'Architectural Dusk Facade',
    space: 'Exteriors',
    caption:
      'Floor-to-ceiling black glass architecture with zero-curb express drive-in access engineered for low-slung sports cars and full-size SUVs.',
    image: EXPERIENCE_STORE_IMAGE,
    location: 'Flagship Concept',
  },
  {
    id: 'welcome-reception',
    title: 'Monolithic Basalt Reception',
    space: 'Showroom & Lounge',
    caption:
      'Immediate digital check-in with dedicated Motozee service advisors, transparent upfront estimates, and live bay tracking.',
    image: STORE_RECEPTION_IMAGE,
    location: 'Gurugram · Sector 70',
  },
  {
    id: 'espresso-lounge',
    title: 'Glass-Wall Customer Lounge & Espresso Bar',
    space: 'Showroom & Lounge',
    caption:
      'Relax with freshly brewed artisan coffee and high-speed Wi-Fi while watching your vehicle calibrated live through acoustic floor-to-ceiling glass.',
    image: STORE_LOUNGE_IMAGE,
    location: 'Gurugram · Badshahpur · Bengaluru',
  },
  {
    id: 'six-bay-workshop',
    title: 'Six-Bay Precision Service Hall',
    space: 'Precision Bays',
    caption:
      'Spotless epoxy floors, calibrated hydraulic scissor lifts, and dedicated performance bays designed for European, luxury, and daily vehicles.',
    image: STORE_SERVICE_BAYS_IMAGE,
    location: 'Badshahpur · Golf Course Road',
  },
  {
    id: 'tyre-display-gallery',
    title: 'Curated Tyre Compound Gallery',
    space: 'Showroom & Lounge',
    caption:
      'Inspect wet-grip sipes, shoulder block stiffness, and acoustic foam liners side-by-side across Michelin, Pirelli, Continental, and Yokohama.',
    image: STORE_TYRE_GALLERY_IMAGE,
    location: 'Gurugram · Sector 70',
  },
  {
    id: 'forged-alloy-wall',
    title: 'Forged & Flow-Formed Alloy Studio',
    space: 'Showroom & Lounge',
    caption:
      'Compare satin black, gunmetal, and diamond-cut alloy weights and offsets under gallery spotlights before fitting on your car.',
    image: STORE_ALLOY_WALL_IMAGE,
    location: 'Bengaluru · Attibele',
  },
  {
    id: 'optical-alignment-bay',
    title: 'Trained Technicians',
    space: 'Precision Bays',
    caption:
      'Certified Motozee technicians running sub-millimeter 3D calibration and digital diagnostics on every vehicle.',
    image: '/src/assets/images/store_gurugram_technicians.jpg',
    location: 'All Motozee Stores',
  },
  {
    id: 'gurugram-exterior',
    title: 'Gurugram Badshahpur Flagship',
    space: 'Exteriors',
    caption:
      'Our Leisure Valley Road flagship featuring 6 dedicated service bays, climate-controlled lounge, and express 30-minute fitment lane.',
    image: '/src/assets/images/store_gurugram_flagship.jpg',
    location: 'Gurugram · Sector 70',
  },
  {
    id: 'badshahpur-exterior',
    title: 'Noida Expressway Flagship',
    space: 'Exteriors',
    caption:
      'Expansive boulevard frontage with 8 high-capacity precision bays, road-force diagnostic balancing, and touchless run-flat mounting.',
    image: '/src/assets/images/store_noida_coming_soon.jpg',
    location: 'Badshahpur · Golf Course Road',
  },
  {
    id: 'bengaluru-exterior',
    title: 'Bengaluru Attibele Flagship',
    space: 'Exteriors',
    caption:
      'Our signature tree-lined 80 Feet Road boutique equipped with EV-ready jacking pads, custom alloy wall, and quiet touring tyre lab.',
    image: '/src/assets/images/store_bengaluru_flagship.jpg',
    location: 'Bengaluru · Attibele',
  },
];

export const PRODUCTS: ProductItem[] = [
  {
    id: 'tyres',
    name: 'Tyres',
    tagline: 'Ultra-high performance & all-season precision',
    description:
      'Engineered rubber compounds from global Tier-1 manufacturers, laser-matched to your vehicle’s load rating, speed index, and daily road conditions.',
    image: '/src/assets/images/product_tyre.png',
    brands: ['Michelin', 'Pirelli', 'Continental', 'Bridgestone', 'Yokohama'],
    highlights: [
      'Wet-grip & low-noise touring patterns',
      'Complimentary nitrogen fill & valve stem replacement',
      'Manufacturer warranty with digital tread tracking',
    ],
    startingPrice: '₹6,400 / tyre',
    featuredModels: [
      {
        name: 'Pilot Sport 4S',
        brand: 'Michelin',
        spec: '18"–21" · Y-Rated · Bi-Compound',
        price: '₹18,900 / tyre',
        bestFor: 'Sports Sedans & Performance Coupes',
      },
      {
        name: 'P Zero PZ4',
        brand: 'Pirelli',
        spec: '18"–22" · Run-Flat & PNCS Acoustic',
        price: '₹19,500 / tyre',
        bestFor: 'Luxury SUVs & Grand Tourers',
      },
      {
        name: 'UltraContact UC6',
        brand: 'Continental',
        spec: '15"–18" · Whisper Compound · Wet Braking',
        price: '₹7,800 / tyre',
        bestFor: 'City & Highway Daily Commuters',
      },
      {
        name: 'Geolandar A/T G015',
        brand: 'Yokohama',
        spec: '16"–20" · Reinforced Sidewall · All-Terrain',
        price: '₹11,400 / tyre',
        bestFor: '4x4 SUVs & Weekend Expeditions',
      },
    ],
  },
  {
    id: 'batteries',
    name: 'Batteries',
    tagline: 'Instant ignition reliability for modern electronics',
    description:
      'AGM, EFB, and maintenance-free automotive batteries tested under load to power start-stop systems, luxury infotainment, and harsh climate starts.',
    image: '/src/assets/images/product_battery.png',
    brands: ['Amaron', 'Exide', 'Varta', 'Bosch'],
    highlights: [
      'Free alternator & cranking-health diagnostics',
      'Memory-saver swap preserving ECU settings',
      'Up to 60-month pro-rata & replacement cover',
    ],
    startingPrice: '₹5,200 onwards',
    featuredModels: [
      {
        name: 'Silver Dynamic AGM',
        brand: 'Varta',
        spec: '80Ah–105Ah · 800 CCA · Start-Stop Ready',
        price: '₹18,400',
        bestFor: 'BMW, Mercedes, Audi & Porsche',
      },
      {
        name: 'Pro DIN Series',
        brand: 'Amaron',
        spec: '65Ah–80Ah · High Heat Tolerance',
        price: '₹7,900',
        bestFor: 'Mid-Size SUVs & Premium Hatchbacks',
      },
      {
        name: 'Epiq Maintenance-Free',
        brand: 'Exide',
        spec: '45Ah–65Ah · 77-Month Warranty',
        price: '₹6,200',
        bestFor: 'Everyday Urban Sedans',
      },
      {
        name: 'S5 High-Crank EFB',
        brand: 'Bosch',
        spec: '70Ah · Enhanced Flooded Grid',
        price: '₹11,500',
        bestFor: 'Hybrid & Start-Stop Crossovers',
      },
    ],
  },
  {
    id: 'alloys',
    name: 'Alloys',
    tagline: 'Flow-formed & forged strength with bespoke stance',
    description:
      'Lightweight precision-machined alloy wheels that reduce unsprung mass, sharpen steering response, and transform your vehicle’s silhouette.',
    image: '/src/assets/images/product_alloy.png',
    brands: ['BBS', 'OZ Racing', 'Enkei', 'Lenso', 'Momo'],
    highlights: [
      'Hub-centric fitment & caliper clearance verification',
      'Touchless mounting protects satin & gloss finishes',
      'Dynamic road-force balancing included',
    ],
    startingPrice: '₹38,000 / set of 4',
    featuredModels: [
      {
        name: 'CI-R Satin Black',
        brand: 'BBS',
        spec: '19"–20" · Flow-Formed · Rim Protector',
        price: '₹1,85,000 / set',
        bestFor: 'European Sports & Executive Sedans',
      },
      {
        name: 'Ultraleggera HLT',
        brand: 'OZ Racing',
        spec: '18"–20" · Featherweight 8.4 kg',
        price: '₹1,42,000 / set',
        bestFor: 'Track-Ready & Spirited Drivers',
      },
      {
        name: 'Tuning Raijin Matte',
        brand: 'Enkei',
        spec: '17"–19" · MAT Process · 10-Spoke',
        price: '₹86,000 / set',
        bestFor: 'Modern Sedans & Compact SUVs',
      },
      {
        name: 'Venom Zero Gunmetal',
        brand: 'Lenso',
        spec: '16"–18" · FlowLite Lightweight Cast',
        price: '₹44,000 / set',
        bestFor: 'Daily Upgrades & Clean OEM+ Stance',
      },
    ],
  },
  {
    id: 'auto-care',
    name: 'Auto Care',
    tagline: 'Showroom-grade protection & wheel detailing',
    description:
      'Curated hydrophobic sealants, pH-neutral brake-dust removers, and tyre-conditioning formulas used inside every Motozee flagship bay.',
    image: '/src/assets/images/product_autocare.png',
    brands: ['Gyeon', 'Meguiar’s', 'Koch-Chemie', 'Motozee Lab'],
    highlights: [
      'Ceramic alloy coating against brake dust buildup',
      'UV-shield satin tyre dressing (non-sling formula)',
      'Interior sanitization & glass hydrophobic treatment',
    ],
    startingPrice: '₹1,450 / kit',
    featuredModels: [
      {
        name: 'Q² Rim Ceramic Shield',
        brand: 'Gyeon',
        spec: '800°C Heat Resistant · 12-Month Hydrophobic',
        price: '₹4,800',
        bestFor: 'Satin Black & Diamond-Cut Alloys',
      },
      {
        name: 'Satin Tyre & Trim Kit',
        brand: 'Motozee Lab',
        spec: 'UV-Block Formula + Dual Microfiber Set',
        price: '₹1,450',
        bestFor: 'Factory-Fresh Matte Sidewall Finish',
      },
      {
        name: 'Reactive Wheel Cleaner',
        brand: 'Koch-Chemie',
        spec: 'pH-Neutral Iron Fallout Dissolver',
        price: '₹1,950',
        bestFor: 'Safe Weekly Brake-Dust Removal',
      },
      {
        name: 'Monsoon Glass Sealant',
        brand: 'Meguiar’s',
        spec: 'High-Speed Rain Repellent Treatment',
        price: '₹1,600',
        bestFor: 'Crystal-Clear Highway Visibility',
      },
    ],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'wheel-alignment',
    name: 'Wheel Alignment',
    shortLines: ['Wheel', 'Alignment'],
    description:
      '3D optical camber, caster, and toe calibration for sharp straight-line tracking.',
    duration: '30 mins',
    price: '₹1,200',
    image: ALIGNMENT_SERVICE_IMAGE,
    includes: [
      '4-wheel 3D optical scan',
      'Steering sensor reset',
      'Before & after printout',
    ],
    workflow: [
      {
        step: '01',
        title: 'Intake & Tread Scan',
        detail: 'Check wear, tie-rods, and tyre pressure.',
      },
      {
        step: '02',
        title: '3D Geometry Calibration',
        detail: 'Live camber, caster, and toe adjustment to 0.01°.',
      },
      {
        step: '03',
        title: 'Steering Center Report',
        detail: 'Final centering, torque check, and digital report.',
      },
    ],
  },
  {
    id: 'wheel-balancing',
    name: 'Wheel Balancing',
    shortLines: ['Wheel', 'Balancing'],
    description:
      'Laser-guided road-force balancing to eliminate highway steering vibration.',
    duration: '25 mins',
    price: '₹800',
    image: VIDEO_SERVICE_BAY_IMAGE,
    includes: [
      'Laser weight placement',
      'Hidden black alloy weights',
      'Rim run-out check',
    ],
    workflow: [
      {
        step: '01',
        title: 'Hub & Run-Out Check',
        detail: 'Inspect rim trueness via precision collets.',
      },
      {
        step: '02',
        title: 'Road-Force Spin',
        detail: 'Detect static, dynamic, and sidewall imbalance.',
      },
      {
        step: '03',
        title: 'Concealed Weighting',
        detail: 'Color-matched weights hidden behind spokes.',
      },
    ],
  },
  {
    id: 'tyre-fitting',
    name: 'Tyre Fitting',
    shortLines: ['Tyre', 'Fitting'],
    description:
      '100% touchless automatic mounting for run-flats and forged alloys.',
    duration: '40 mins',
    price: '₹600 / set',
    image: STORE_SERVICE_BAYS_IMAGE,
    includes: [
      'Zero-contact polymer heads',
      'Hand-torqued lug nuts',
      'Nitrogen fill & TPMS check',
    ],
    workflow: [
      {
        step: '01',
        title: 'Touchless Demount',
        detail: 'Polymer rollers protect your alloy lip.',
      },
      {
        step: '02',
        title: 'TPMS & Valve Check',
        detail: 'Fresh high-pressure valves and seal test.',
      },
      {
        step: '03',
        title: 'Nitrogen & OEM Torque',
        detail: 'Dry nitrogen fill and hand-calibrated torque.',
      },
    ],
  },
  {
    id: 'auto-care',
    name: 'Auto Care',
    shortLines: ['Auto', 'Care'],
    description:
      'Preventative brake, battery, AC, and deep alloy care in one visit.',
    duration: '45 mins',
    price: '₹1,800',
    image: STORE_LOUNGE_IMAGE,
    includes: [
      '24-point safety check',
      'Brake & battery health test',
      'Deep alloy decontamination',
    ],
    workflow: [
      {
        step: '01',
        title: 'Safety & Battery Scan',
        detail: 'Test battery load, brake pads, and suspension.',
      },
      {
        step: '02',
        title: 'Wheel Decontamination',
        detail: 'pH-neutral cleaning for barrels and calipers.',
      },
      {
        step: '03',
        title: 'Protection & Handover',
        detail: 'UV tyre dressing and hydrophobic glass coat.',
      },
    ],
  },
];

export const STORES: StoreItem[] = [
  {
    id: 'gurugram',
    city: 'Gurugram',
    area: 'Badshahpur · Sector 70',
    address: 'Sector 70, Badshahpur, Gurugram, Haryana 122101',
    hours: 'Open Daily · 9:30 AM – 8:30 PM',
    phone: '+91 124 489 2900',
    bays: '6 Precision Service Bays · Coffee Lounge',
    image: '/src/assets/images/store_gurugram_flagship.jpg',
    highlights: [
      'Hunter 3D Optical Alignment Bay',
      'Dedicated Performance & Luxury Car Lift',
      'Glass Viewing Customer Lounge with Wi-Fi',
    ],
    gallery: [
      STORE_GALLERY_PHOTOS[7],
      STORE_GALLERY_PHOTOS[1],
      STORE_GALLERY_PHOTOS[2],
      STORE_GALLERY_PHOTOS[4],
      STORE_GALLERY_PHOTOS[3],
      STORE_GALLERY_PHOTOS[6],
    ],
  },
  {
    id: 'bengaluru',
    city: 'Bengaluru',
    area: 'Attibele · Krishnasagara',
    address: 'Krishnasagara, Attibele, Bengaluru, Karnataka 562107',
    hours: 'Open Daily · 9:30 AM – 8:30 PM',
    phone: '+91 80 4680 7400',
    bays: '5 Precision Service Bays · Alloy Studio',
    image: '/src/assets/images/store_bengaluru_flagship.jpg',
    highlights: [
      'Curated Forged & Flow-Formed Alloy Wall',
      'EV-Ready High-Load Tyre & Jacking Pads',
      'Complimentary Battery & Alignment Health Check',
    ],
    gallery: [
      STORE_GALLERY_PHOTOS[9],
      {
        id: 'bengaluru-interior',
        title: 'Precision Alignment Hall & Lounge',
        space: 'Precision Bays',
        caption: 'Dedicated 3D alignment bay, detailing studio, and reception lounge.',
        image: '/src/assets/images/store_bengaluru_interior.jpg',
        location: 'Bengaluru · Attibele',
      },
      {
        id: 'bengaluru-carwash',
        title: 'Schumak Automated Car Wash Bay',
        space: 'Precision Bays',
        caption: 'Automated RO-treated pressure wash & detailing bay.',
        image: '/src/assets/images/store_bengaluru_carwash.jpg',
        location: 'Bengaluru · Attibele',
      },
      {
        id: 'bengaluru-inventory',
        title: 'Multi-Brand Tyre Inventory',
        space: 'Showroom & Lounge',
        caption: 'Climate-protected multi-brand tyre racks ready for express fitment.',
        image: '/src/assets/images/store_bengaluru_inventory.jpg',
        location: 'Bengaluru · Attibele',
      },
      {
        id: 'bengaluru-reception',
        title: 'Customer Reception & Consultation Desk',
        space: 'Showroom & Lounge',
        caption: 'Dedicated Bridgestone & multi-brand tyre consultation desk.',
        image: '/src/assets/images/store_bengaluru_reception.jpg',
        location: 'Bengaluru · Attibele',
      },
      {
        id: 'bengaluru-machines',
        title: 'Tyre Changer, Balancer & Nitrogen Bay',
        space: 'Precision Bays',
        caption: 'Automated tyre mounting, wheel balancing, and nitrogen inflation station.',
        image: '/src/assets/images/store_bengaluru_machines.jpg',
        location: 'Bengaluru · Attibele',
      },
    ],
  },
  {
    id: 'noida',
    city: 'Noida',
    area: 'Noida Expressway',
    address: 'Sector 104, Noida Expressway, Noida, Uttar Pradesh 201304',
    hours: 'Opening Soon · 9:30 AM – 8:30 PM',
    phone: '+91 120 489 3100',
    bays: '8 Precision Service Bays · Express Fitment',
    image: '/src/assets/images/store_noida_coming_soon.jpg',
    highlights: [
      'Touchless Run-Flat & Forged Rim Fitment',
      'Road-Force Diagnostic Balancing Suite',
      'Express 30-Minute Service Lane',
    ],
    gallery: [
      {
        ...STORE_GALLERY_PHOTOS[8],
        id: 'noida-coming-soon-1',
        title: 'Noida Flagship Exterior — Coming Soon',
      },
      {
        ...STORE_GALLERY_PHOTOS[8],
        id: 'noida-coming-soon-2',
        title: 'Reception & Customer Lounge — Coming Soon',
      },
      {
        ...STORE_GALLERY_PHOTOS[8],
        id: 'noida-coming-soon-3',
        title: 'Eight-Bay Precision Hall — Coming Soon',
      },
      {
        ...STORE_GALLERY_PHOTOS[8],
        id: 'noida-coming-soon-4',
        title: 'Tyre Compound Gallery — Coming Soon',
      },
      {
        ...STORE_GALLERY_PHOTOS[8],
        id: 'noida-coming-soon-5',
        title: 'Forged Alloy Studio — Coming Soon',
      },
      {
        ...STORE_GALLERY_PHOTOS[8],
        id: 'noida-coming-soon-6',
        title: '3D Alignment & Balancing Bay — Coming Soon',
      },
    ],
  },
];

export const REVIEWS: ReviewItem[] = [
  {
    id: 'deepansh-tandon',
    quote:
      '“Got my wheel balancing and alignment done here and the experience was really smooth. The team diagnosed and fixed my steering issue properly — the pricing was also very affordable and genuine.”',
    name: 'Deepansh Tandon',
    city: 'Gurugram · Sector 70',
    storeId: 'gurugram',
    rating: 5,
    avatar: '',
    vehicle: 'Google Review',
  },
  {
    id: 'pujit-dua',
    quote:
      '“Had a wonderful experience at Motozee. Got all the tyres replaced for my Toyota Glanza in around 30 mins. Wheel balancing and alignment was also complimentary. Highly recommended.”',
    name: 'Pujit Dua',
    city: 'Gurugram · Sector 70',
    storeId: 'gurugram',
    rating: 5,
    avatar: '',
    vehicle: 'Toyota Glanza',
  },
  {
    id: 'ayush-shukla',
    quote:
      '“Just got a new set of Yokohama Earth-1 tyres for my Honda Jazz from Motozee. Job completed in 30 mins flat. Great team, great equipment and customer-centric operations!”',
    name: 'Ayush Shukla',
    city: 'Gurugram · Sector 70',
    storeId: 'gurugram',
    rating: 5,
    avatar: '',
    vehicle: 'Honda Jazz',
  },
  {
    id: 'abdur-rahman',
    quote:
      '“Visited for wheel balancing and alignment. Mr. Nakul was there and I thoroughly enjoyed their work and how they interacted with clients. Perfect 10 out of 10 experience.”',
    name: 'Abdur Rahman',
    city: 'Gurugram · Sector 70',
    storeId: 'gurugram',
    rating: 5,
    avatar: '',
    vehicle: 'Google Review',
  },
  {
    id: 'udaya-edwin',
    quote:
      '“Excellent service! Great experience at Motozee for new tyres, wheel balancing, alignment, and car spa. My car feels much smoother and better after the service.”',
    name: 'udaya edwin',
    city: 'Bengaluru · Attibele',
    storeId: 'bengaluru',
    rating: 5,
    avatar: '',
    vehicle: 'Google Review',
  },
  {
    id: 'chandu-ravuri',
    quote:
      '“One of the best tyre stores around. Great stock of high-end tyres like Michelin — the team helped me choose the right spec and fitted them with absolute precision.”',
    name: 'Chandu Ravuri',
    city: 'Bengaluru · Attibele',
    storeId: 'bengaluru',
    rating: 5,
    avatar: '',
    vehicle: 'Google Review',
  },
  {
    id: 'damandeep-singh',
    quote:
      '“Great place to get your cars washed and detailed. Have bought tyres from them and used their wheel balancing and alignment. Great job at a good price.”',
    name: 'Damandeep Singh',
    city: 'Bengaluru · Attibele',
    storeId: 'bengaluru',
    rating: 5,
    avatar: '',
    vehicle: 'Google Review',
  },
  {
    id: 'hari-venkat',
    quote:
      '“Exceptional service delivered by courteous and professional staff who provided clear recommendations. Pricing is quite reasonable compared to other market alternatives.”',
    name: 'Hari Venkat Rao G',
    city: 'Bengaluru · Attibele',
    storeId: 'bengaluru',
    rating: 5,
    avatar: '',
    vehicle: 'Google Review',
  },
];

export const VIDEOS: VideoItem[] = [
  {
    id: 'tyre-guide',
    title: 'Tyre Guide: Choose the Right Fit',
    duration: '5:24',
    platform: 'youtube',
    thumbnail: '/src/assets/images/video_tyre_splash_1795691746804.jpg',
    description:
      'How to decode sidewall load indices, wet-braking tread compounds, and touring vs. sport profiles for Indian highways and monsoons.',
    chapters: [
      { time: '0:00', label: 'Decoding Sidewall Markings' },
      { time: '1:45', label: 'Wet Grip & Hydroplaning Channels' },
      { time: '3:30', label: 'Matching Compound to Driving Style' },
    ],
  },
  {
    id: 'inside-service',
    title: 'Inside a Motozee Service',
    duration: '4:18',
    platform: 'youtube',
    thumbnail: '/src/assets/images/video_service_bay_1795691742178.jpg',
    description:
      'Go behind the glass into a Motozee bay as our master technicians calibrate camber, caster, and road-force balance to factory tolerances.',
    chapters: [
      { time: '0:00', label: 'Vehicle Intake & Tread Laser Scan' },
      { time: '1:28', label: '3D Optical Alignment Calibration' },
      { time: '2:55', label: 'Torque Verification & Final Handover' },
    ],
  },
  {
    id: 'smoother-drive',
    title: 'A Smoother Drive with Motozee',
    duration: '0:30',
    platform: 'instagram',
    thumbnail: '/src/assets/images/scenic_mountain_road_1795691741574.jpg',
    description:
      'Golden hour curves, whisper-quiet cabin refinement, and unshakeable cornering confidence — experience what precision tyres feel like.',
    chapters: [
      { time: '0:00', label: 'Dawn Departure' },
      { time: '0:14', label: 'Apex Grip & Steering Feel' },
      { time: '0:24', label: 'Every Drive Deserves Better' },
    ],
  },
];

export const BRAND_FILM: VideoItem = {
  id: 'brand-film',
  title: 'Motozee — Every Drive Deserves Better',
  duration: '1:45',
  platform: 'youtube',
  thumbnail: HERO_IMAGE,
  description:
    'A cinematic look at why we reimagined the neighbourhood tyre shop into a modern architectural destination for precision auto care.',
  chapters: [
    { time: '0:00', label: 'The Craft of Contact Patches' },
    { time: '0:38', label: 'Inside Our Flagship Stores' },
    { time: '1:12', label: 'Engineered for Every Road' },
  ],
};

export const ALL_FILMS: VideoItem[] = [BRAND_FILM, ...VIDEOS];

export const WHY_MOTOZEE = [
  {
    id: 'premium-products',
    title: 'Premium Products',
    description: 'Curated, high-performance range.',
  },
  {
    id: 'expert-care',
    title: 'Expert Care',
    description: 'Skilled, trusted professionals.',
  },
  {
    id: 'modern-experience',
    title: 'Modern Experience',
    description: 'Fast, seamless and transparent.',
  },
  {
    id: 'drive-confidence',
    title: 'Drive with Confidence',
    description: 'Safety, performance and peace of mind.',
  },
];
