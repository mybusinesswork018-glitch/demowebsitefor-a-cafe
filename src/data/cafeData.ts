export interface MenuItem {
  id: string;
  name: string;
  category:
    | 'Coffee & Chai'
    | 'Coolers & Shakes'
    | 'Toasts & Burgers'
    | 'Pizza, Maggi & Fries'
    | 'Waffles & Desserts';
  price: number;
  description: string;
  tag?: string;
  image?: string;
  featured?: boolean;
}

export interface BeverageSpotlight {
  id: string;
  name: string;
  originNote: string;
  tastingNotes: string;
  price: number;
  serving: 'Hot' | 'Iced';
}

export type GalleryCategory = 'Ambience & Turf' | 'Kitchen & Counter' | 'Food & Menu';

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  caption: string;
  category: GalleryCategory;
  spanClass: string;
}

export interface CustomerReview {
  id: string;
  author: string;
  context: string;
  topic: 'Coffee & Chai' | 'Food' | 'Ambience';
  rating: number;
  comment: string;
}

export const CAFE_INFO = {
  name: "AD's Cafe",
  tagline: 'Specialty Coffee, Kulhad Chai & Open-Air Cafe Kitchen',
  address:
    'Anant University Road, Bopal, Godhavi, Ahmedabad, Gujarat 382115, India',
  shortAddress: 'Anant University Road, Bopal, Godhavi, Ahmedabad',
  phoneDisplay: '+91 63530 99711',
  phoneHref: 'tel:+916353099711',
  whatsappNumber: '916353099711',
  whatsappHref:
    'https://wa.me/916353099711?text=Hello%20AD%27s%20Cafe%2C%20I%20would%20like%20to%20inquire%20about%20a%20table%20or%20takeaway%20order.',
  directionsHref:
    'https://www.google.com/maps/dir/?api=1&destination=AD%27s+Cafe+Anant+University+Road+Bopal+Godhavi+Ahmedabad+Gujarat+382115',
  mapsSearchHref:
    'https://www.google.com/maps/search/?api=1&query=AD%27s+Cafe+Anant+University+Road+Bopal+Godhavi+Ahmedabad+Gujarat+382115',
  rating: 4.4,
  reviewCount: 49,
  budget: '₹1–200 per person',
  services: ['Dine-in', 'Takeaway'],
  hours: [
    { days: 'Monday – Friday', time: '9:00 AM – 11:00 PM' },
    { days: 'Saturday – Sunday', time: '8:30 AM – 11:30 PM' },
  ],
};

export const CAFE_IMAGES = {
  // Real AD's Cafe photographs provided by owner
  storefront: '/assets/aistudio/image_77e861dc.png',
  swings: '/assets/aistudio/image_2a722f69.png',
  lawnSign: '/assets/aistudio/image_5cce126c.png',
  monsoonTurf: '/assets/aistudio/image_91c28f48.png',
  parking: '/assets/aistudio/image_1d6e7c94.png',
  chaiCounter: '/assets/aistudio/image_877e04ee.png',
  pavilion: '/assets/aistudio/image_937cb073.png',
  printedMenu: '/assets/aistudio/image_b183534f.png',
  kitchen: '/assets/aistudio/image_07487e5f.png',
  // Culinary editorial close-ups
  barista: '/src/assets/images/about_barista_pourover_1796655140664.jpg',
  beverage: '/src/assets/images/beverage_specialty_coffee_1796655140654.jpg',
  toastie: '/src/assets/images/menu_artisan_toastie_1796655141648.jpg',
  waffle: '/src/assets/images/menu_belgian_waffle_1796655141836.jpg',
  feast: '/src/assets/images/gallery_cafe_feast_1796655143110.jpg',
};

export const MENU_CATEGORIES = [
  'All',
  'Coffee & Chai',
  'Coolers & Shakes',
  'Toasts & Burgers',
  'Pizza, Maggi & Fries',
  'Waffles & Desserts',
] as const;

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'hazelnut-cold-brew',
    name: 'Iced Hazelnut Cold Brew',
    category: 'Coffee & Chai',
    price: 150,
    description:
      '18-hour slow-steeped Arabica cold brew layered over chilled milk, roasted Piedmont hazelnut reduction, and toasted nut crumble.',
    tag: 'Signature',
    image: CAFE_IMAGES.beverage,
    featured: true,
  },
  {
    id: 'herb-paneer-toastie',
    name: 'Herb Paneer & Cheddar Sourdough Toastie',
    category: 'Toasts & Burgers',
    price: 165,
    description:
      'Crisp butter-griddled toastie stuffed with oregano-marinated malai paneer, aged cheddar pull, and spiced potato wedges.',
    tag: 'Chef Pick',
    image: CAFE_IMAGES.toastie,
    featured: true,
  },
  {
    id: 'belgian-hazelnut-waffle',
    name: 'Dark Chocolate & Hazelnut Belgian Waffle',
    category: 'Waffles & Desserts',
    price: 175,
    description:
      'Golden crisp waffle finished with warm dark cocoa ganache, crushed roasted hazelnuts, and Madagascar vanilla scoop.',
    tag: 'Bestseller',
    image: CAFE_IMAGES.waffle,
    featured: true,
  },
  {
    id: 'kulhad-masala-chai',
    name: 'Adrak Elaichi Special Chai',
    category: 'Coffee & Chai',
    price: 30,
    description:
      'Freshly pounded ginger, cardamom, and Assam CTC simmered slowly and poured piping hot at our chai counter.',
    tag: 'Campus Favourite',
  },
  {
    id: 'classic-cappuccino',
    name: 'Velvet Latte & Cappuccino',
    category: 'Coffee & Chai',
    price: 95,
    description:
      'Balanced 100% Chikmagalur single-estate espresso beneath silky micro-foam latte art.',
  },
  {
    id: 'saffron-cortado',
    name: 'Kesar Elaichi Cortado',
    category: 'Coffee & Chai',
    price: 110,
    description:
      'Double ristretto balanced with textured milk, crushed green cardamom pods, and Kashmiri saffron strands.',
    tag: 'House Craft',
  },
  {
    id: 'signature-frappe',
    name: "AD's Signature Cold Coffee",
    category: 'Coolers & Shakes',
    price: 120,
    description:
      'Double-shot espresso whipped with vanilla cream, chocolate shavings, and crushed ice.',
    tag: 'Bestseller',
  },
  {
    id: 'choco-oreo-shake',
    name: 'Loaded Oreo & Belgian Choco Shake',
    category: 'Coolers & Shakes',
    price: 160,
    description:
      'Thick chilled dairy shake blended with dark cocoa, crushed chocolate cookies, and whipped cream.',
  },
  {
    id: 'fresh-fruit-juice',
    name: 'Fresh Seasonal Fruit Cooler',
    category: 'Coolers & Shakes',
    price: 90,
    description:
      'Cold-pressed mango, orange, or mixed berry refresher served chilled with mint.',
  },
  {
    id: 'classic-veg-burger',
    name: "AD's Crispy Veg Cheese Burger",
    category: 'Toasts & Burgers',
    price: 110,
    description:
      'Toasted sesame brioche bun layered with crispy herb patty, cheddar slice, farm tomatoes, and lettuce.',
    tag: 'Popular',
  },
  {
    id: 'triple-club-sandwich',
    name: 'Triple-Decker Cafe Club Sandwich',
    category: 'Toasts & Burgers',
    price: 125,
    description:
      'Three-layer golden toasted bread packed with crunchy coleslaw, cucumber, tomato, mint chutney, and cheese.',
  },
  {
    id: 'crispy-samosa-plate',
    name: 'Crispy Punjabi Samosa & Chutney (2 Pcs)',
    category: 'Toasts & Burgers',
    price: 50,
    description:
      'Flaky golden pastry stuffed with roasted cumin potatoes and green peas, served hot with tangy ketchup & mint dip.',
  },
  {
    id: 'margherita-flatbread',
    name: 'Garden Veg & Olive Thin-Crust Pizza',
    category: 'Pizza, Maggi & Fries',
    price: 185,
    description:
      'Crisp oven-baked 8-inch crust topped with tangy tomato sauce, olives, bell peppers, tomatoes, and melted mozzarella.',
    tag: 'Dine-in Hit',
  },
  {
    id: 'masala-tadke-maggi',
    name: 'Vegetable Tadka Masala Maggi',
    category: 'Pizza, Maggi & Fries',
    price: 75,
    description:
      'Steaming street-style masala noodles tossed with sautéed onions, sweet corn, green chillies, and butter.',
    tag: 'Bestseller',
  },
  {
    id: 'peri-peri-fries',
    name: 'Golden Salted & Peri-Peri French Fries',
    category: 'Pizza, Maggi & Fries',
    price: 95,
    description:
      'Crisp double-fried potato fries served in our signature AD’s Cafe box with rich tomato ketchup.',
  },
  {
    id: 'sizzling-brownie',
    name: 'Warm Skillet Fudge Brownie',
    category: 'Waffles & Desserts',
    price: 160,
    description:
      'Dense 70% dark chocolate walnut brownie served warm with roasted almonds and silky chocolate sauce.',
  },
  {
    id: 'cinnamon-butter-bun',
    name: 'Warm Cinnamon Cardamom Brioche Bun',
    category: 'Waffles & Desserts',
    price: 85,
    description:
      'Soft bakery knot brushed with brown butter and aromatic cinnamon sugar—ideal alongside evening chai.',
  },
];

export const SPECIAL_BEVERAGES: BeverageSpotlight[] = [
  {
    id: 'spec-1',
    name: 'Iced Hazelnut Cold Brew',
    originNote: 'Chikmagalur Arabica · 18-Hour Steep',
    tastingNotes: 'Roasted hazelnut, dark caramel, velvety finish',
    price: 150,
    serving: 'Iced',
  },
  {
    id: 'spec-2',
    name: 'Kesar Elaichi Cortado',
    originNote: 'Double Ristretto · Kashmiri Saffron',
    tastingNotes: 'Spiced green cardamom, floral saffron, silky crema',
    price: 110,
    serving: 'Hot',
  },
  {
    id: 'spec-3',
    name: "AD's Signature Cold Coffee",
    originNote: 'House Espresso Blend · Chilled Cream',
    tastingNotes: 'Cocoa nibs, vanilla bean, thick café froth',
    price: 120,
    serving: 'Iced',
  },
  {
    id: 'spec-4',
    name: 'Adrak Elaichi Special Chai',
    originNote: 'Assam Second Flush · Brewed Fresh at Counter',
    tastingNotes: 'Fresh crushed ginger, warm cardamom, brisk comfort',
    price: 30,
    serving: 'Hot',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-storefront',
    src: CAFE_IMAGES.storefront,
    alt: "Illuminated AD's Cafe entrance with classic Roman wall clock and warm fairy lights at night",
    title: "AD's Cafe Storefront & Roman Clock",
    caption:
      'Our glowing evening landmark on Anant University Road with warm Edison bulbs and open patio seating.',
    category: 'Ambience & Turf',
    spanClass: 'md:col-span-2',
  },
  {
    id: 'gal-pavilion',
    src: CAFE_IMAGES.pavilion,
    alt: "Covered teakwood table dining pavilion under warm string lights at AD's Cafe",
    title: 'Evening Dining Pavilion',
    caption:
      'Shaded wooden tables lit by warm canopy bulbs and ambient evening glow for unhurried group hangouts.',
    category: 'Ambience & Turf',
    spanClass: 'md:col-span-1',
  },
  {
    id: 'gal-swings',
    src: CAFE_IMAGES.swings,
    alt: "Twilight garden swing seating and courtyard lawn at AD's Cafe",
    title: 'Twilight Garden Swings',
    caption:
      'Open-air garden swings overlooking green lawns and string lights—ideal for breezy Bopal evenings.',
    category: 'Ambience & Turf',
    spanClass: 'md:col-span-1',
  },
  {
    id: 'gal-lawn-sign',
    src: CAFE_IMAGES.lawnSign,
    alt: "Round illuminated AD's Cafe sign with open garden lawn and swing seating",
    title: 'Open-Air Courtyard & Swing Lounge',
    caption:
      'Lush green turf lawn, round illuminated signage, and comfortable swings right beside the kitchen counter.',
    category: 'Ambience & Turf',
    spanClass: 'md:col-span-1',
  },
  {
    id: 'gal-monsoon-turf',
    src: CAFE_IMAGES.monsoonTurf,
    alt: "AD's Cafe illuminated during monsoon rain next to the box-cricket turf net",
    title: 'Monsoon Nights Beside the Turf',
    caption:
      'Rain-washed evenings right next to the floodlit box-cricket turf—chai and hot fries after every match.',
    category: 'Ambience & Turf',
    spanClass: 'md:col-span-1',
  },
  {
    id: 'gal-parking',
    src: CAFE_IMAGES.parking,
    alt: "Wide illuminated courtyard and parking area outside AD's Cafe at night",
    title: 'Spacious Courtyard & Parking',
    caption:
      'Generous, well-lit paved courtyard with hassle-free two-wheeler and car parking right outside.',
    category: 'Ambience & Turf',
    spanClass: 'md:col-span-1',
  },
  {
    id: 'gal-kitchen',
    src: CAFE_IMAGES.kitchen,
    alt: "Clean modern AD's Cafe kitchen interior with sandwich griller, OTG oven, and wooden cabinetry",
    title: 'Spotless Open Kitchen',
    caption:
      'Hygienic stainless-steel prep counters, dedicated sandwich grillers, OTG oven, and organized pantry.',
    category: 'Kitchen & Counter',
    spanClass: 'md:col-span-1',
  },
  {
    id: 'gal-chai',
    src: CAFE_IMAGES.chaiCounter,
    alt: "Fresh chai cups ready on the AD's Cafe serving counter",
    title: 'Fresh Off the Chai Counter',
    caption:
      'Quick-serve hot chai and takeaway cups poured fresh throughout the day at the front bar.',
    category: 'Kitchen & Counter',
    spanClass: 'md:col-span-1',
  },
  {
    id: 'gal-printed-menu',
    src: CAFE_IMAGES.printedMenu,
    alt: "AD's Cafe visual menu showcase featuring burgers, fries, pizza, sandwiches, Maggi, samosas, and shakes",
    title: 'House Menu Favourites',
    caption:
      'Crispy burgers, peri-peri fries, thin-crust pizzas, club sandwiches, masala Maggi, and thick shakes.',
    category: 'Food & Menu',
    spanClass: 'md:col-span-1',
  },
  {
    id: 'gal-feast',
    src: CAFE_IMAGES.feast,
    alt: "Full table spread featuring kulhad chai, cold coffee, peri-peri fries, margherita pizza, and brownie",
    title: 'The Evening Table Spread',
    caption:
      'Everything from earthen masala chai and cold coffee frappes to wood-fired pizza and warm brownies.',
    category: 'Food & Menu',
    spanClass: 'md:col-span-2',
  },
];

export const CUSTOMER_REVIEWS: CustomerReview[] = [
  {
    id: 'rev-1',
    author: 'Rohan Mehta',
    context: 'Architecture Student · Anant University Road',
    topic: 'Coffee & Chai',
    rating: 5,
    comment:
      "Our go-to spot right after studio critiques. The Iced Hazelnut Cold Brew and ₹30 Special Chai punch way above their price—easily the best ₹1–200 hangout near Bopal.",
  },
  {
    id: 'rev-2',
    author: 'Kavya Patel',
    context: 'South Bopal Resident · Weekend Dine-in',
    topic: 'Food',
    rating: 4,
    comment:
      'The Club Sandwich, Tadka Maggi, and Golden Fries come out piping hot and crisp every single time. Super clean kitchen and quick takeaway packing.',
  },
  {
    id: 'rev-3',
    author: 'Devansh Shah',
    context: 'Product Designer · Box Cricket Regular',
    topic: 'Ambience',
    rating: 5,
    comment:
      'Love the open-air garden swings and warm string lights—especially after a turf cricket match or during monsoon evenings. Easy parking and zero rush.',
  },
  {
    id: 'rev-4',
    author: 'Nidhi Desai',
    context: 'Godhavi Local · Evening Takeaway',
    topic: 'Food',
    rating: 4,
    comment:
      "Ordered the Belgian Chocolate Waffle and AD's Cold Coffee for takeaway—waffle stayed crisp and the staff is genuinely warm and welcoming.",
  },
];
