export const ROOM_1_IMAGE = `${process.env.PUBLIC_URL}/images/bia-OoVxXh1AQZY-unsplash.jpg`;
export const ROOM_2_IMAGE = `${process.env.PUBLIC_URL}/images/lucas-law-MTFqQH1trsA-unsplash.jpg`;
export const ROOM_3_IMAGE = `${process.env.PUBLIC_URL}/images/onkar-singh-D31ZvQgI9z8-unsplash.jpg`;
export const HOME_PARTY_IMAGE = `${process.env.PUBLIC_URL}/images/jonny-gios-vfgMxMkFOtM-unsplash.jpg`;

export const INITIAL_ROOMS = [
  {
    id: 'room-1',
    name: 'The Cozy Corner',
    capacity: '2 – 3 Guests',
    basePrice: 1499,
    defaultHours: 3,
    image: ROOM_1_IMAGE,
    tagline: 'Intimate 4K projector suite with plush lounge seating & warm fairy lights.',
    features: [
      '100-inch 4K Laser Projection & Dolby Sound',
      'Complimentary 500g Classic Truffle or Red Velvet Cake',
      '2 Complimentary Pastel Mocktails',
      'Cozy Plush Recliner Sofa & Soft Throw Blankets'
    ],
    freeCake: true,
    freeDrinks: 2,
    freeSmoke: false
  },
  {
    id: 'room-2',
    name: 'The Social Lounge',
    capacity: '4 – 6 Guests',
    basePrice: 2299,
    defaultHours: 3,
    image: ROOM_2_IMAGE,
    tagline: 'Spacious pastel celebration lounge with balloon arch, neon sign & surround audio.',
    features: [
      '120-inch Ultra-HD Screen & 5.1 Surround Sound',
      'Complimentary 500g Celebration Cake',
      '4 Complimentary Signature Welcome Mocktails',
      'Custom LED Neon Sign & Balloon Backdrop'
    ],
    freeCake: true,
    freeDrinks: 4,
    freeSmoke: false
  },
  {
    id: 'room-3',
    name: 'The Grand Screening Room',
    capacity: '10 – 15 Guests',
    basePrice: 3499,
    defaultHours: 3,
    image: ROOM_3_IMAGE,
    tagline: 'Private luxury cinema hall with tiered seating, stage area & free smoke entry.',
    features: [
      '150-inch Cinema Screen & Theatre Atmos Audio',
      'Complimentary 1kg Designer Celebration Cake',
      '10 Complimentary Welcome Mocktails',
      'FREE Dramatic Smoke Entry Effect Included'
    ],
    freeCake: true,
    freeDrinks: 10,
    freeSmoke: true
  }
];

export const INITIAL_PACKAGES = [
  {
    id: 'pkg-1',
    title: 'Sweet Pastel Birthday Bundle',
    roomName: 'The Cozy Corner',
    price: 499,
    description: 'Complete birthday table styling, LED Happy Birthday neon sign, and sparkling candle setup.',
    includes: ['Pastel Balloon Garland', '500g Truffle Cake', '2 Welcome Drinks', 'Photo Prop Kit']
  },
  {
    id: 'pkg-2',
    title: 'Bride-to-Be & Squad Premiere',
    roomName: 'The Social Lounge',
    price: 799,
    description: 'Blush & champagne floral styling with rose-petal walkway and custom bride sash.',
    includes: ['Blush Floral Arch', '500g Red Velvet Cake', '4 Welcome Mocktails', 'Bride-to-Be Neon Sign']
  },
  {
    id: 'pkg-3',
    title: 'Grand VIP Gala Celebration',
    roomName: 'The Grand Screening Room',
    price: 1199,
    description: 'Red carpet entrance with low-lying fog machine, custom slideshow screening & party host.',
    includes: ['Complimentary Smoke Entry', '1kg Designer Cake', '10 Welcome Mocktails', 'Custom Video Montage']
  }
];

export const DECOR_THEMES = [
  {
    id: 'theme-1',
    name: 'Pastel Rose & Celebration Table',
    price: 0,
    image: ROOM_1_IMAGE,
    description: 'Complimentary pastel table runner, flameless LED candles, and floral accents.'
  },
  {
    id: 'theme-2',
    name: 'Champagne Balloons & Floral Lounge',
    price: 399,
    image: ROOM_2_IMAGE,
    description: 'Organic sage, cream & blush balloon garland with custom neon message board.'
  },
  {
    id: 'theme-3',
    name: 'Pastel Balloon Arch & Neon Glow',
    price: 599,
    image: ROOM_3_IMAGE,
    description: 'Full stage balloon installation, rose-petal aisle, and spotlight cake pedestal.'
  }
];

export const TIME_SLOTS = [
  '10:00 AM – 01:00 PM',
  '01:30 PM – 04:30 PM',
  '05:00 PM – 08:00 PM',
  '08:30 PM – 11:30 PM'
];

export const INITIAL_BOOKINGS = [];
