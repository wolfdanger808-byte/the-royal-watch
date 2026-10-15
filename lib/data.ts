import { Watch, Coupon, Inquiry } from './types';

export const INITIAL_WATCHES: Watch[] = [
  {
    id: 'trw-skeleton-tourbillon',
    name: 'Sovereign Grand Tourbillon',
    brand: 'The Royal Atelier',
    referenceNumber: 'TRW-8801-SK',
    collection: 'luxury',
    price: 48500,
    originalPrice: 52000,
    rating: 5.0,
    reviewCount: 18,
    image: '/images/royal_hero.jpg',
    gallery: [
      '/images/royal_hero.jpg',
      '/images/craftsmanship.jpg',
      '/images/classic_dress.jpg'
    ],
    movement: 'Manual Mechanical',
    caseSize: '42mm',
    caseMaterial: '18K Yellow Gold',
    dialColor: 'Openworked Skeleton Champagne',
    strapMaterial: 'Hand-Stitched Alligator Leather',
    waterResistance: '50m / 5 ATM',
    crystal: 'Curved Scratch-Resistant Sapphire Crystal (Anti-Reflective)',
    powerReserve: '72 Hours',
    warranty: '5-Year International Royal Warranty',
    stock: 2,
    isLimitedEdition: true,
    description:
      'The Sovereign Grand Tourbillon represents the pinnacle of high horology. Featuring an intricately hand-finished openworked movement, a 60-second flying tourbillon cage, and a solid 18k yellow gold case polished to a mirror finish.',
    craftsmanshipDetails:
      'Individually numbered 1 of 50 pieces worldwide. Each movement bridge is chamfered by hand and decorated with Côtes de Genève stripes, calibrated to chronometric standards (-1/+2 seconds per day).'
  },
  {
    id: 'trw-monarch-chronograph',
    name: 'Monarch Velocity Chronograph',
    brand: 'Omega',
    referenceNumber: 'OMG-311-CH',
    collection: 'chronograph',
    price: 11800,
    originalPrice: 12500,
    rating: 4.9,
    reviewCount: 34,
    image: '/images/mens_chrono.jpg',
    gallery: [
      '/images/mens_chrono.jpg',
      '/images/sports_diver.jpg',
      '/images/royal_hero.jpg'
    ],
    movement: 'Automatic',
    caseSize: '41mm',
    caseMaterial: '904L Oystersteel & Matte Ceramic Bezel',
    dialColor: 'Deep Obsidian Black Sunburst',
    strapMaterial: 'Solid Brushed Oystersteel Bracelet',
    waterResistance: '100m / 10 ATM',
    crystal: 'Domed Scratch-Resistant Sapphire with Dual Anti-Reflective Treatment',
    powerReserve: '60 Hours',
    warranty: '5-Year Manufacturer & Royal Concierge Warranty',
    stock: 4,
    isNewArrival: true,
    description:
      'Engineered for discerning speed enthusiasts and collectors. The Monarch Velocity features a high-frequency column-wheel chronograph calibre with instantaneous jump minute recorders and tachymetric graduation.',
    craftsmanshipDetails:
      'Certified Master Chronometer tested according to METAS standards. Impervious to magnetic fields reaching up to 15,000 gauss with silicon balance spring.'
  },
  {
    id: 'trw-aurelia-diamond-gold',
    name: 'Aurélia Imperatrice Diamond Pave',
    brand: 'Cartier',
    referenceNumber: 'CRT-9021-RG',
    collection: 'womens',
    price: 24900,
    rating: 5.0,
    reviewCount: 22,
    image: '/images/womens_luxury.jpg',
    gallery: [
      '/images/womens_luxury.jpg',
      '/images/classic_dress.jpg',
      '/images/royal_hero.jpg'
    ],
    movement: 'High-Precision Quartz',
    caseSize: '34mm',
    caseMaterial: '18K Rose Gold with Brilliant-Cut Diamonds',
    dialColor: 'Natural Shimmering Mother of Pearl',
    strapMaterial: '18K Rose Gold Integrated Polished Link Bracelet',
    waterResistance: '30m / 3 ATM',
    crystal: 'Glase-Edge Beveled Sapphire Crystal',
    warranty: '5-Year International Royal Warranty',
    stock: 3,
    isLimitedEdition: true,
    description:
      'A masterpiece of fine jewelry and Swiss watchmaking. The Aurélia Imperatrice features 64 hand-set brilliant-cut diamonds (0.92 ct, VVS1 clarity) surrounding an iridescent natural Tahitian mother-of-pearl dial with Roman numeral indices.',
    craftsmanshipDetails:
      'Grain-set diamond bezel with cabochon sapphire crown in 18k rose gold. Calibre with 7-year battery longevity and thermal compensation.'
  },
  {
    id: 'trw-patrimony-calibre',
    name: 'Patrimony Traditionnelle Dress Watch',
    brand: 'Vacheron Constantin',
    referenceNumber: 'VC-85180-GD',
    collection: 'dress',
    price: 32000,
    originalPrice: 34500,
    rating: 4.9,
    reviewCount: 15,
    image: '/images/classic_dress.jpg',
    gallery: [
      '/images/classic_dress.jpg',
      '/images/craftsmanship.jpg',
      '/images/royal_hero.jpg'
    ],
    movement: 'Automatic',
    caseSize: '39mm',
    caseMaterial: '18K Yellow Gold',
    dialColor: 'Silvery Opaline with Blued Steel Hands',
    strapMaterial: 'Mississippiensis Semi-Matte Black Alligator',
    waterResistance: '30m / 3 ATM',
    crystal: 'Sapphire Crystal Case Front and Exhibition Back',
    powerReserve: '40 Hours',
    warranty: '5-Year International Royal Warranty',
    stock: 2,
    description:
      'Pure horological discipline. At just 8.5mm thin, the Patrimony Traditionnelle captures mid-century aesthetic purity, Geneva Seal certification, and a 22k gold winding rotor visible through the sapphire exhibition back.',
    craftsmanshipDetails:
      'Stamped with the Hallmark of Geneva (Poinçon de Genève), testifying to Swiss origin, exceptional durability, and Haute Horlogerie finishing on every wheel and tooth.'
  },
  {
    id: 'trw-submariner-ocean-blue',
    name: 'Abyssal Mariner 300M Diver',
    brand: 'Rolex',
    referenceNumber: 'RLX-126619-BL',
    collection: 'sports',
    price: 16500,
    originalPrice: 17800,
    rating: 4.8,
    reviewCount: 47,
    image: '/images/sports_diver.jpg',
    gallery: [
      '/images/sports_diver.jpg',
      '/images/mens_chrono.jpg',
      '/images/craftsmanship.jpg'
    ],
    movement: 'Automatic',
    caseSize: '41mm',
    caseMaterial: '904L Marine-Grade Stainless Steel',
    dialColor: 'Deep Royal Cobalt Blue Sunburst',
    strapMaterial: 'Oystersteel with Glidelock Fine-Adjustment Clasp',
    waterResistance: '300m / 30 ATM',
    crystal: 'Cyclops Magnification Sapphire Crystal',
    powerReserve: '70 Hours',
    warranty: '5-Year Royal Vault Warranty & Certificate',
    stock: 5,
    isNewArrival: true,
    description:
      'The quintessential sports luxury diving instrument. Features a unidirectional 60-minute Cerachrom ceramic bezel, Chromalight blue luminescence lasting up to 8 hours underwater, and a patented Triplock triple-waterproofness system.',
    craftsmanshipDetails:
      'Superlative Chronometer certified with accuracy within -2/+2 seconds daily after casing. Fitted with paramagnetic blue Parachrom hairspring.'
  },
  {
    id: 'trw-royal-oak-automatic',
    name: 'Imperial Royal Octagonal',
    brand: 'Audemars Piguet',
    referenceNumber: 'AP-15500-ST',
    collection: 'automatic',
    price: 39900,
    rating: 5.0,
    reviewCount: 29,
    image: '/images/mens_chrono.jpg',
    gallery: [
      '/images/mens_chrono.jpg',
      '/images/royal_hero.jpg',
      '/images/sports_diver.jpg'
    ],
    movement: 'Automatic',
    caseSize: '41mm',
    caseMaterial: '904L Steel with Satin-Brushed Bezel',
    dialColor: 'Grande Tapisserie Slate Noir',
    strapMaterial: 'Tapered Stainless Steel Integrated Bracelet',
    waterResistance: '50m / 5 ATM',
    crystal: 'Anti-Reflective Glareproof Sapphire Glass',
    powerReserve: '70 Hours',
    warranty: '5-Year International Royal Warranty',
    stock: 1,
    isLimitedEdition: true,
    description:
      'The defining icon of avant-garde luxury sports watches. Featuring the celebrated octagonal bezel with eight hexagonal white gold screws and the meticulous hand-guilloché Grande Tapisserie pattern.',
    craftsmanshipDetails:
      'Calibre 4302 self-winding movement beating at 28,800 vibrations per hour with 32 jewels and skeletonized 22k pink gold oscillating weight.'
  },
  {
    id: 'trw-nautilus-patek',
    name: 'Sovereign Celestial Moonphase',
    brand: 'Patek Philippe',
    referenceNumber: 'PP-5712-RG',
    collection: 'mens',
    price: 76000,
    rating: 5.0,
    reviewCount: 12,
    image: '/images/royal_hero.jpg',
    gallery: [
      '/images/royal_hero.jpg',
      '/images/classic_dress.jpg',
      '/images/craftsmanship.jpg'
    ],
    movement: 'Automatic',
    caseSize: '40mm',
    caseMaterial: '18K Rose Gold',
    dialColor: 'Black-Brown Graduated Sunburst',
    strapMaterial: 'Hand-Sewn Matte Dark Chocolate Alligator',
    waterResistance: '60m / 6 ATM',
    crystal: 'Sapphire Crystal Case Back',
    powerReserve: '48 Hours',
    warranty: 'Lifetime Authenticity & 5-Year Service Guarantee',
    stock: 1,
    isLimitedEdition: true,
    description:
      'A horological legend. Comprising an asymmetric dial configuration displaying moonphases, date by hand, running small seconds, and analog power reserve indicator.',
    craftsmanshipDetails:
      'Calibre 240 PS IRM C LU micro-rotor movement in 22k gold. Patek Philippe seal signifying the ultimate zenith in Swiss fine watchmaking.'
  },
  {
    id: 'trw-aquaracer-chronotimer',
    name: 'Carrera Grand Regatta',
    brand: 'Tag Heuer',
    referenceNumber: 'TAG-CBN2A10',
    collection: 'sports',
    price: 6400,
    originalPrice: 6900,
    rating: 4.7,
    reviewCount: 41,
    image: '/images/sports_diver.jpg',
    gallery: [
      '/images/sports_diver.jpg',
      '/images/mens_chrono.jpg'
    ],
    movement: 'Automatic',
    caseSize: '44mm',
    caseMaterial: 'Fine-Brushed & Polished Steel',
    dialColor: 'Sunray Brushed Emerald Marine',
    strapMaterial: 'Stainless Steel H-Link with Double Safety Pushers',
    waterResistance: '100m / 10 ATM',
    crystal: 'Domed Beveled Sapphire Crystal',
    powerReserve: '80 Hours',
    warranty: '3-Year Manufacturer Warranty + 2-Year Royal Extension',
    stock: 6,
    isNewArrival: true,
    description:
      'High-octane sports performance meets Swiss mechanical integrity. Equipped with the in-house Calibre Heuer 02 movement with an astonishing 80-hour power reserve.',
    craftsmanshipDetails:
      'Custom column-wheel and red-accented oscillating weight visible through sapphire caseback.'
  }
];

export const INITIAL_COUPONS: Coupon[] = [
  {
    code: 'ROYAL10',
    discountType: 'percent',
    discountValue: 10,
    minSpend: 1000,
    description: '10% Welcome Privileges on entire order'
  },
  {
    code: 'WELCOME50',
    discountType: 'fixed',
    discountValue: 50,
    minSpend: 500,
    description: '$50 (or ₨14,000) Boutique Voucher'
  },
  {
    code: 'SOVEREIGN',
    discountType: 'percent',
    discountValue: 15,
    minSpend: 20000,
    description: '15% Haute Horlogerie VIP Collector Discount'
  }
];

export const LUXURY_BRANDS = [
  {
    name: 'Patek Philippe',
    origin: 'Geneva, Switzerland',
    founded: '1839',
    specialty: 'Grand Complications & Rare Handcrafts',
    logoText: 'PATEK PHILIPPE'
  },
  {
    name: 'Audemars Piguet',
    origin: 'Le Brassus, Switzerland',
    founded: '1875',
    specialty: 'Avant-Garde Architectural Haute Horlogerie',
    logoText: 'AUDEMARS PIGUET'
  },
  {
    name: 'Rolex',
    origin: 'Geneva, Switzerland',
    founded: '1905',
    specialty: 'Superlative Chronometers & Tool Watches',
    logoText: 'ROLEX'
  },
  {
    name: 'Vacheron Constantin',
    origin: 'Geneva, Switzerland',
    founded: '1755',
    specialty: 'The Oldest Continuous Watch Manufacturer',
    logoText: 'VACHERON CONSTANTIN'
  },
  {
    name: 'Omega',
    origin: 'Biel/Bienne, Switzerland',
    founded: '1848',
    specialty: 'Master Chronometer Co-Axial Escapements',
    logoText: 'OMEGA'
  },
  {
    name: 'Cartier',
    origin: 'Paris & La Chaux-de-Fonds',
    founded: '1847',
    specialty: 'Shaped Timepieces & Fine Jewelry Horology',
    logoText: 'CARTIER'
  },
  {
    name: 'Tag Heuer',
    origin: 'La Chaux-de-Fonds, Switzerland',
    founded: '1860',
    specialty: 'High-Precision Chronographs & Motor Racing',
    logoText: 'TAG HEUER'
  },
  {
    name: 'The Royal Atelier',
    origin: 'Zürich & Dubai Vault',
    founded: 'Bespoke Curations',
    specialty: 'Certified Pre-Owned & Master Watchmaker Restorations',
    logoText: 'THE ROYAL WATCH'
  }
];

export const VERIFIED_TESTIMONIALS = [
  {
    name: 'H.E. Tariq Al-Mansoor',
    role: 'Private Collector & Horology Patron',
    location: 'Dubai & London',
    rating: 5,
    date: 'February 2026',
    watchAcquired: 'Sovereign Grand Tourbillon',
    quote:
      'The Royal Watch concierge provided an unhurried, flawless acquisition experience. The timepiece arrived in an armored temperature-controlled presentation box with certified Swiss chronometry certificates and micro-laser engravings inspected. Incomparable discretion and professionalism.'
  },
  {
    name: 'Kamran Siddiqui',
    role: 'Managing Partner',
    location: 'Karachi, Pakistan',
    rating: 5,
    date: 'January 2026',
    watchAcquired: 'Abyssal Mariner 300M Diver',
    quote:
      'Ordering high horology into Pakistan previously caused apprehension regarding customs and authenticity. The Royal Watch handled white-glove armored transit directly to my Clifton office with full authenticity documentation and instant verification. Flawless.'
  },
  {
    name: 'Lady Eleanor Vance',
    role: 'Art Historian & Collector',
    location: 'Geneva, Switzerland',
    rating: 5,
    date: 'March 2026',
    watchAcquired: 'Aurélia Imperatrice Diamond Pave',
    quote:
      'The diamond setting and mother-of-pearl dial on the Aurélia are beyond radiant. The Royal Watch team arranged a virtual loupe inspection of the movement prior to shipping. Their horological knowledge is true Swiss caliber.'
  }
];

export const INITIAL_INQUIRIES: Inquiry[] = [
  {
    id: 'inq-101',
    name: 'Zainab Qureshi',
    email: 'zainab.q@financegroup.pk',
    phone: '+92 300 8291044',
    subject: 'Bespoke Diamond Pave Allocation Inquiry',
    message:
      'I am interested in acquiring the Aurélia Imperatrice for an anniversary gala next month in Islamabad. Could you advise if bespoke strap engraving is available?',
    status: 'unread',
    createdAt: '2026-10-14 18:22'
  },
  {
    id: 'inq-102',
    name: 'Marcus Sterling',
    email: 'm.sterling@mayfaircapital.co.uk',
    phone: '+44 20 7946 0912',
    subject: 'Vault Storage & Insurance Protocols',
    message:
      'Inquiring whether you provide bonded custodial storage in Zürich for purchased tourbillons prior to UK arrival.',
    status: 'replied',
    createdAt: '2026-10-12 11:05'
  }
];

export const FAQ_ITEMS = [
  {
    question: 'How does THE ROYAL WATCH verify timepiece authenticity?',
    answer:
      'Every single timepiece in our collection undergoes a mandatory multi-point inspection inside our secure horology laboratory. Master watchmakers verify the serial numbers against manufacturer databases, test the movement escapement on digital Witschi chronometric timing machines, and verify all micro-stamps, case metallurgy, and sapphire crystals. Every purchase includes an official physical and tamper-proof Certificate of Authenticity.'
  },
  {
    question: 'What payment methods do you accept, including in Pakistan?',
    answer:
      'We accept all major international cards (Visa, MasterCard, American Express) via secure 256-bit encrypted gateways, Direct Bank Wire Transfers (IBAN interbank wire with preferential trade discounts), and Cash on Delivery (COD) for eligible domestic deliveries within Pakistan (Karachi, Lahore, Islamabad, Rawalpindi, and major metropolitan centres) subject to concierge phone verification.'
  },
  {
    question: 'How is white-glove armored delivery handled?',
    answer:
      'All timepieces are transported in tamper-evident sealed luxury vaults with full marine transit insurance covering 100% of the replacement value. Deliveries require direct signature from the named purchaser upon presentation of valid government identification.'
  },
  {
    question: 'What is your return and inspection guarantee?',
    answer:
      'We offer a 14-day vault return privilege. If your acquired timepiece does not meet your discerning expectations, it may be returned in its original unworn condition with all accompanying security tags, box, and documentation for a full refund or exchange.'
  },
  {
    question: 'What does the 5-Year Royal Warranty cover?',
    answer:
      'Our warranty covers all mechanical defects in movement operation, timekeeping accuracy, water-resistance seals, and automatic winding rotors. Routine battery servicing for quartz calibres and annual timekeeping regulation are complimentary for all registered Royal Watch patrons.'
  }
];
