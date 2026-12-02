export type PlateVariant =
  | 'botanical-peony'
  | 'couture-silhouette'
  | 'tablescape-candelabra'
  | 'floral-stage-elevation'
  | 'calligraphy-wax-seal'
  | 'villa-archway';

export interface WeddingService {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  deliverables: string[];
}

export type GalleryCategory =
  | 'All'
  | 'Couples & Portraits'
  | 'Ceremony & Florals'
  | 'Stages & Receptions'
  | 'Destinations';

export interface GalleryItem {
  id: string;
  title: string;
  subjectType: string;
  category: Exclude<GalleryCategory, 'All'>;
  location: string;
  year: string;
  aspect: 'tall' | 'wide' | 'square';
  image?: string;
  plateVariant?: PlateVariant;
  caption: string;
  paletteNote: string;
}

export interface LoveStory {
  id: string;
  couple: string;
  location: string;
  season: string;
  guests: string;
  headline: string;
  summary: string;
  fullStory: string[];
  image: string;
  highlights: string[];
}

export interface WeddingPackage {
  id: string;
  name: string;
  tierLabel: string;
  price: string;
  timeline: string;
  description: string;
  features: string[];
  featured?: boolean;
}

export interface Testimonial {
  id: string;
  quote: string;
  couple: string;
  location: string;
  celebrationType: string;
  rating: number;
}

export const PHOTOS = {
  heroCouple: '/src/assets/images/hero_luxury_couple_1796216937751.jpg',
  ceremonyArch: '/src/assets/images/about_ceremony_arch_1796216938766.jpg',
  bridePortrait: '/src/assets/images/bride_editorial_portrait_1796216939189.jpg',
  groomPortrait: '/src/assets/images/groom_bespoke_portrait_1796216939448.jpg',
  receptionStage: '/src/assets/images/reception_candlelit_stage_1796216941478.jpg',
  destinationAmalfi: '/src/assets/images/destination_amalfi_celebration_1796216940939.jpg',
} as const;

export const SERVICES: WeddingService[] = [
  {
    id: 'planning',
    number: '01',
    title: 'Luxury Wedding Planning',
    subtitle: 'End-to-End Bespoke Production',
    description:
      'Comprehensive architectural timelines, private estate sourcing, discreet guest hospitality, and flawless multi-day orchestration tailored to your family traditions.',
    image: PHOTOS.ceremonyArch,
    deliverables: [
      'Private venue scouting across Europe and North America',
      'Dedicated creative producer & on-site orchestration team',
      'Bespoke multi-day itinerary & VIP concierge desk',
      'Vendor curation, contract stewardship & budget governance',
    ],
  },
  {
    id: 'destination',
    number: '02',
    title: 'Destination Weddings',
    subtitle: 'Lake Como · Amalfi · Provence · Kyoto',
    description:
      'Seamless international celebrations across historic villas, Mediterranean cliffside terraces, and vineyard chateaux with private charter logistics.',
    image: PHOTOS.destinationAmalfi,
    deliverables: [
      'Private aviation, yacht transfers & villa buyouts',
      'Multilingual local production & cultural liaison',
      'Welcome aperitifs, rehearsal dinners & farewell brunches',
      'Curated guest welcome trunks & local excursion design',
    ],
  },
  {
    id: 'decoration',
    number: '03',
    title: 'Wedding Decoration',
    subtitle: 'Architectural Florals & Scenography',
    description:
      'Sculptural floral meadows, custom-draped silk pavilions, hand-dipped beeswax candlelight, and heirloom tabletop curation inspired by fine art.',
    image: PHOTOS.receptionStage,
    deliverables: [
      '3D architectural spatial renderings & mood monographs',
      'Seasonal botanical installations & suspended floral canopies',
      'Bespoke linen, crystal stemware & antique candelabra sourcing',
      'Custom lighting design tuned for warm evening ambiance',
    ],
  },
  {
    id: 'bridal-styling',
    number: '04',
    title: 'Bridal Styling',
    subtitle: 'Haute Couture & Editorial Wardrobe',
    description:
      'Private atelier appointments in Paris and Milan, bespoke gown alterations, cathedral veil pairings, heirloom jewelry styling, and wedding-weekend wardrobe direction.',
    image: PHOTOS.bridePortrait,
    deliverables: [
      'Private couture showroom introductions & fittings',
      'Full weekend wardrobe curation for bride, groom & family',
      'Editorial hair, luminous skin prep & makeup artists',
      'Dedicated day-of dressing valet & gown stewardship',
    ],
  },
  {
    id: 'photography',
    number: '05',
    title: 'Photography & Cinematography',
    subtitle: 'Medium-Format Film & Super 8',
    description:
      'Editorial visual storytellers capturing unguarded emotion on 35mm film, medium-format stills, and cinema-grade moving portraits worthy of gallery print.',
    image: PHOTOS.heroCouple,
    deliverables: [
      'Art-directed couple portraits & architectural location framing',
      '35mm & medium-format analog film processing',
      'Feature-length documentary edit & Super 8 highlight reel',
      'Hand-bound Italian linen heirloom photo monograph',
    ],
  },
  {
    id: 'entertainment',
    number: '06',
    title: 'Wedding Entertainment',
    subtitle: 'Chamber Ensembles & After-Party Production',
    description:
      'From conservatory string quartets at twilight vows to live jazz big bands, custom sound design, and candlelit midnight speakeasy lounges.',
    image: PHOTOS.groomPortrait,
    deliverables: [
      'Conservatory chamber musicians & operatic vocalists',
      'Headline live bands, vinyl DJs & acoustic engineering',
      'Custom dance floors, acoustic staging & after-party lounges',
      'Synchronized fireworks & lakeside water-show permits',
    ],
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Golden Hour at Villa Balbianello',
    subjectType: 'Couple Photography',
    category: 'Couples & Portraits',
    location: 'Lake Como, Italy',
    year: '2026',
    aspect: 'wide',
    image: PHOTOS.heroCouple,
    caption:
      'Following private lakeside vows, Clara and Julian paused beneath ivy-draped stone loggias as wooden Riva boats crossed the golden water.',
    paletteNote: 'Ivory Silk · Olive Leaf · Warm Gold',
  },
  {
    id: 'gal-2',
    title: 'Limestone Courtyard Vows',
    subjectType: 'Wedding Ceremonies',
    category: 'Ceremony & Florals',
    location: 'Aix-en-Provence, France',
    year: '2026',
    aspect: 'tall',
    image: PHOTOS.ceremonyArch,
    caption:
      'An asymmetrical 14-foot floral arch of garden roses, blush peonies, and ranunculus framing seventeenth-century French limestone arches.',
    paletteNote: 'Blush Peony · Antique Cream · Travertine',
  },
  {
    id: 'gal-3',
    title: 'Parisian Morning Light',
    subjectType: 'Bride Portraits',
    category: 'Couples & Portraits',
    location: 'Place Vendome, Paris',
    year: '2026',
    aspect: 'tall',
    image: PHOTOS.bridePortrait,
    caption:
      'Duchess satin tailoring paired with a hand-embroidered cathedral veil beside tall arched French windows overlooking Rue Saint-Honore.',
    paletteNote: 'Duchess Ivory · Pearl · Soft Daylight',
  },
  {
    id: 'gal-4',
    title: 'Chateau Salon Preparation',
    subjectType: 'Groom Portraits',
    category: 'Couples & Portraits',
    location: 'Loire Valley, France',
    year: '2025',
    aspect: 'tall',
    image: PHOTOS.groomPortrait,
    caption:
      'Bespoke midnight-black eveningwear finished with a champagne silk pocket square beside a marble hearth and gilded mirror.',
    paletteNote: 'Obsidian Wool · Champagne Silk · Hearth Amber',
  },
  {
    id: 'gal-5',
    title: 'Grand Crystal Ballroom & Stage',
    subjectType: 'Luxury Wedding Stages',
    category: 'Stages & Receptions',
    location: 'Vienna, Austria',
    year: '2026',
    aspect: 'wide',
    image: PHOTOS.receptionStage,
    caption:
      'A sweeping floral meadow stage framed beneath vaulted frescoed ceilings, illuminated by hundreds of hand-tapered beeswax candles.',
    paletteNote: 'Crystal · Champagne Brass · Soft Blush',
  },
  {
    id: 'gal-6',
    title: 'Cliffside Twilight Banquet',
    subjectType: 'Destination Weddings',
    category: 'Destinations',
    location: 'Ravello, Amalfi Coast',
    year: '2026',
    aspect: 'wide',
    image: PHOTOS.destinationAmalfi,
    caption:
      'Long stone-terrace feasting table suspended beneath fresh citrus boughs and blush garden roses above the Tyrrhenian Sea at dusk.',
    paletteNote: 'Twilight Azure · Citrus Leaf · Warm Amber',
  },
  {
    id: 'gal-7',
    title: 'Botanical Study — White Peony & Olive',
    subjectType: 'Floral Decorations',
    category: 'Ceremony & Florals',
    location: 'Florence Botanical Atelier',
    year: '2026',
    aspect: 'square',
    plateVariant: 'botanical-peony',
    caption:
      'Pressed botanical composition detailing early-summer Tuscan white peonies, sweet peas, and silver-green olive sprigs for ceremony urns.',
    paletteNote: 'Alabaster Petal · Sage · Champagne Ink',
  },
  {
    id: 'gal-8',
    title: 'Couture Gown & Veil Study',
    subjectType: 'Bride Portraits',
    category: 'Couples & Portraits',
    location: 'Milan Bridal Salon',
    year: '2026',
    aspect: 'tall',
    plateVariant: 'couture-silhouette',
    caption:
      'Atelier silhouette study illustrating off-the-shoulder silk mikado draping and delicate Chantilly lace edging along a three-meter train.',
    paletteNote: 'Silk Ivory · Blush Tint · Fine Graphite',
  },
  {
    id: 'gal-9',
    title: 'Candlelit Banquet Tablescape',
    subjectType: 'Reception Decorations',
    category: 'Stages & Receptions',
    location: 'Villa Aurelia, Rome',
    year: '2025',
    aspect: 'square',
    plateVariant: 'tablescape-candelabra',
    caption:
      'Architectural table styling combining fluted crystal coupes, hand-blown glass hurricanes, and antique gilt-bronze candelabras.',
    paletteNote: 'Champagne Gold · Ivory Linen · Warm Glass',
  },
  {
    id: 'gal-10',
    title: 'Pavilion Stage Architectural Plate',
    subjectType: 'Luxury Wedding Stages',
    category: 'Stages & Receptions',
    location: 'Versailles, France',
    year: '2026',
    aspect: 'wide',
    plateVariant: 'floral-stage-elevation',
    caption:
      'Custom architectural elevation for a mirrored conservatory stage surrounded by tiered white delphinium and blush rose columns.',
    paletteNote: 'Limestone · Gilded Brass · Soft Rose',
  },
  {
    id: 'gal-11',
    title: 'Cotton Paper & Gold Wax Suite',
    subjectType: 'Reception Decorations',
    category: 'Ceremony & Florals',
    location: 'Amalfi & Paris',
    year: '2026',
    aspect: 'square',
    plateVariant: 'calligraphy-wax-seal',
    caption:
      'Deckle-edge Amalfi cotton menus finished with copperplate calligraphy, silk chiffon ribbons, and hand-stamped champagne wax monograms.',
    paletteNote: 'Cotton Paper · Antique Gold · Blush Silk',
  },
  {
    id: 'gal-12',
    title: 'Mediterranean Loggia Pavilion',
    subjectType: 'Destination Weddings',
    category: 'Destinations',
    location: 'Mallorca, Spain',
    year: '2025',
    aspect: 'tall',
    plateVariant: 'villa-archway',
    caption:
      'Sunlit sandstone courtyard layout designed for an intimate sunset ceremony and open-air string quartet recital overlooking sea cliffs.',
    paletteNote: 'Sandstone · Warm Ochre · Sea Mist',
  },
];

export const LOVE_STORIES: LoveStory[] = [
  {
    id: 'story-clara-julian',
    couple: 'Clara & Julian',
    location: 'Villa Balbianello, Lake Como',
    season: 'September 2026',
    guests: '110 Guests · 3-Day Estate Buyout',
    headline: 'A Golden-Hour Lakefront Celebration Framed in Garden Roses',
    summary:
      'Three days of private wooden Riva boat arrivals, lakeside chamber music, and an evening reception lit solely by 600 beeswax candles.',
    fullStory: [
      'Clara and Julian envisioned a celebration that felt timeless, unhurried, and deeply connected to Northern Italian architecture. Over twelve months of collaboration, our Milan and Paris ateliers transformed Villa Balbianello into a three-day private sanctuary.',
      'Guests arrived by vintage mahogany Riva launches for a twilight welcome aperitivo along the cypress gardens. The following afternoon, vows were exchanged beneath cascading ivory garden roses overlooking the water, accompanied by a conservatory string quartet.',
      'Dinner unfolded under silk-draped loggias with locally foraged white truffle courses, bespoke Amalfi cotton menus, and a midnight lakeside fireworks finale reflected across Lake Como.',
    ],
    image: PHOTOS.heroCouple,
    highlights: [
      'Private fleet of 12 vintage mahogany Riva launches',
      '600 hand-poured beeswax tapers & cascading white roses',
      'Custom 5-course Piedmontese gala menu with vintage Barolo pairings',
    ],
  },
  {
    id: 'story-amara-henrik',
    couple: 'Amara & Henrik',
    location: 'Chateau de Tourreau, Provence',
    season: 'June 2026',
    guests: '85 Guests · Courtyard & Vineyard Weekend',
    headline: 'Sun-Drenched Limestone Vows & Blush Peony Meadows',
    summary:
      'An intimate Provençal celebration blending Parisian couture styling with organic botanical arches inside an 18th-century limestone courtyard.',
    fullStory: [
      'Drawn to the quiet poetry of southern France, Amara and Henrik gathered eighty-five close family members and friends from Stockholm, London, and New York for a summer solstice celebration in Provence.',
      'Our floral architects built a sculptural fourteen-foot arch directly into the weathered limestone facade using locally grown blush peonies, sweet peas, and olive branches, preserving the patina of the historic estate.',
      'After twilight cocktails beside the stone fountains, guests danced beneath olive canopies to a live Parisian jazz ensemble until dawn.',
    ],
    image: PHOTOS.ceremonyArch,
    highlights: [
      'Locally harvested Provençal peonies & wild sweet peas',
      'Bespoke Parisian silk organza gown & morning suite styling',
      'Open-air vineyard rehearsal supper & Sunday pool brunch',
    ],
  },
  {
    id: 'story-sienna-matteo',
    couple: 'Sienna & Matteo',
    location: 'Villa Cimbrone, Amalfi Coast',
    season: 'October 2025',
    guests: '64 Guests · Cliffside Twilight Gala',
    headline: 'Mediterranean Cliffside Dining Beneath Hanging Citrus & Roses',
    summary:
      'Suspended floral canopies of blush garden roses and lemon boughs illuminating a cliffside terrace high above the Amalfi coastline.',
    fullStory: [
      'High above the Mediterranean sea in Ravello, Sienna and Matteo hosted an intimate autumn celebration shaped around Italian hospitality, live opera, and dramatic coastal twilight.',
      'An overhead botanical canopy strung with warm amber lanterns, fragrant lemon leaves, and blush roses framed a single continuous banquet table overlooking the glittering coast.',
      'As dusk settled into velvet night, an acoustic mandolin trio transitioned into a candlelit courtyard after-party featuring espresso martinis and artisanal gelato.',
    ],
    image: PHOTOS.destinationAmalfi,
    highlights: [
      'Overhead suspended floral & citrus bough installation',
      'Single 64-seat cliffside imperial dining table',
      'Private cliffside acoustic chamber & operatic interlude',
    ],
  },
];

export const PACKAGES: WeddingPackage[] = [
  {
    id: 'elegant',
    name: 'Elegant Package',
    tierLabel: 'Single-Day Celebration · Up to 80 Guests',
    price: 'From $28,000',
    timeline: '6–9 Months Planning Horizon',
    description:
      'Designed for couples seeking refined aesthetic direction, curated local vendors, and calm, seamless wedding-day orchestration.',
    features: [
      'Dedicated Lead Wedding Planner & 2 Day-Of Producers',
      'Curated Mood Monograph & Color Palette Architecture',
      'Custom Ceremony Arch & Candlelit Reception Tablescapes',
      'Full Vendor Sourcing, Contracting & Master Timeline',
      'Guest RSVP Management & Seating Chart Concierge',
    ],
  },
  {
    id: 'royal',
    name: 'Royal Package',
    tierLabel: 'Signature Full-Service · Up to 220 Guests',
    price: 'From $65,000',
    timeline: '10–16 Months Planning Horizon',
    description:
      'Our flagship architectural wedding production featuring bespoke floral scenography, couture bridal styling, and multi-event hospitality.',
    featured: true,
    features: [
      'Senior Creative Director & 5-Person On-Site Production Team',
      '3D Spatial Renderings & Custom Luxury Stage Architecture',
      'Parisian Bridal & Groom Couture Styling Appointments',
      'Welcome Cocktail Reception + Gala Wedding + Farewell Brunch',
      'Headline Entertainment, Lighting Design & Custom Papeterie',
    ],
  },
  {
    id: 'destination',
    name: 'Destination Package',
    tierLabel: 'Multi-Day International · Global Estates',
    price: 'From $95,000',
    timeline: '12–20 Months Global Production',
    description:
      'Complete private estate buyouts across Italy, France, Spain, and beyond with white-glove aviation, yacht, and guest concierge logistics.',
    features: [
      'International Scouting Trips & Private Estate Buyouts',
      'Full VIP Guest Travel, Chauffeur & Charter Coordination',
      'Three-Day Curated Culinary, Floral & Entertainment Program',
      'Dedicated Multilingual Concierge Desk for Every Guest',
      'Medium-Format Film Photography & Super 8 Cinematography',
    ],
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    quote:
      'Walking onto the Villa Balbianello terrace at golden hour felt like stepping inside a living painting. Every floral curve, candle flicker, and guest transfer unfolded effortlessly—we were able to be completely present for every single embrace.',
    couple: 'Clara & Julian Vance',
    location: 'Lake Como, Italy',
    celebrationType: 'Destination Package · 110 Guests',
    rating: 5,
  },
  {
    id: 'test-2',
    quote:
      'Before meeting EVER AFTER, planning an international wedding across two time zones felt overwhelming. Their Parisian atelier handled every architectural drawing, couture fitting, and bilingual vendor detail with extraordinary poise.',
    couple: 'Amara & Henrik Lindqvist',
    location: 'Aix-en-Provence, France',
    celebrationType: 'Royal Package · 85 Guests',
    rating: 5,
  },
  {
    id: 'test-3',
    quote:
      'Our guests are still speaking about the candlelit ballroom stage and the string quartet crescendo during dinner. They translated our brief of quiet, timeless romance into an evening far beyond anything we could have imagined.',
    couple: 'Elena & Marcus Sterling',
    location: 'Vienna, Austria',
    celebrationType: 'Royal Package · 190 Guests',
    rating: 5,
  },
  {
    id: 'test-4',
    quote:
      'From our first consultation call to our cliffside twilight supper in Ravello, the warmth and precision of this team never wavered. Every paper menu, champagne glass, and floral bough felt deeply personal to us.',
    couple: 'Sienna & Matteo Conti',
    location: 'Amalfi Coast, Italy',
    celebrationType: 'Destination Package · 64 Guests',
    rating: 5,
  },
];
