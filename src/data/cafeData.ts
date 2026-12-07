export interface MenuItem {
  id: string;
  name: string;
  category:
    | 'Coffee & Chai'
    | 'Coolers & Shakes'
    | 'Toasts & Burgers'
    | 'Pizza & Fries'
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

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  caption: string;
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
  tagline: 'Specialty Coffee, Kulhad Chai & Honest Cafe Kitchen',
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
    'https://www.google.com/maps/search/?api=1&query=AD%27s+Cafe+Anant+University+Road+Bopal+Godhavi+Ahmedabad+382115',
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
  hero: '/src/assets/images/hero_ads_cafe_ambience_1796655140679.jpg',
  about: '/src/assets/images/about_barista_pourover_1796655140664.jpg',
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
  'Pizza & Fries',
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
      'Crisp butter-griddled sourdough stuffed with oregano-marinated malai paneer, aged cheddar pull, and spiced potato wedges.',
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
      'Golden crisp liege-style waffle finished with warm dark cocoa ganache, crushed roasted hazelnuts, and Madagascar vanilla scoop.',
    tag: 'Bestseller',
    image: CAFE_IMAGES.waffle,
    featured: true,
  },
  {
    id: 'saffron-cortado',
    name: 'Kesar Elaichi Cortado',
    category: 'Coffee & Chai',
    price: 110,
    description:
      'Double ristretto balanced with textured milk, crushed green cardamom pods, and warm Kashmiri saffron strands.',
    tag: 'House Craft',
  },
  {
    id: 'kulhad-masala-chai',
    name: 'Adrak Elaichi Kulhad Chai',
    category: 'Coffee & Chai',
    price: 40,
    description:
      'Freshly pounded ginger, cardamom, and Assam CTC simmered slowly and poured steaming into fired clay kulhads.',
    tag: 'Campus Favourite',
  },
  {
    id: 'classic-cappuccino',
    name: 'Velvet Cappuccino',
    category: 'Coffee & Chai',
    price: 95,
    description:
      'Balanced 100% Chikmagalur single-estate espresso beneath dense micro-foam.',
  },
  {
    id: 'pour-over-v60',
    name: 'Single-Estate V60 Pour Over',
    category: 'Coffee & Chai',
    price: 130,
    description:
      'Clean, aromatic hand-brewed filter coffee highlighting bright citrus and cocoa nib notes.',
  },
  {
    id: 'signature-frappe',
    name: "AD's Signature Cold Coffee",
    category: 'Coolers & Shakes',
    price: 120,
    description:
      'Double-shot espresso whipped with vanilla cream, dark chocolate drizzle, and crushed ice.',
    tag: 'Bestseller',
  },
  {
    id: 'biscoff-thick-shake',
    name: 'Caramelized Biscoff Shake',
    category: 'Coolers & Shakes',
    price: 170,
    description:
      'Spiced speculoos cookie butter spun into thick chilled dairy cream with crunchy biscuit crumble.',
  },
  {
    id: 'jamun-mint-cooler',
    name: 'Kala Jamun & Mint Sparkler',
    category: 'Coolers & Shakes',
    price: 90,
    description:
      'Tangy purple jamun pulp, crushed pudina, and rock salt lifted with chilled sparkling soda.',
  },
  {
    id: 'peri-peri-paneer-burger',
    name: 'Crispy Peri-Peri Paneer Brioche Burger',
    category: 'Toasts & Burgers',
    price: 155,
    description:
      'Panko-crusted cottage cheese patty, house chipotle aioli, pickled jalapeños, and crisp iceberg in toasted brioche.',
    tag: 'Popular',
  },
  {
    id: 'garlic-mushroom-melt',
    name: 'Roasted Garlic & Spinach Melt',
    category: 'Toasts & Burgers',
    price: 140,
    description:
      'Buttery multigrain panini pressed with sautéed button mushrooms, baby spinach, mozzarella, and black pepper.',
  },
  {
    id: 'bombay-masala-grill',
    name: 'Bopal Special Masala Cheese Grill',
    category: 'Toasts & Burgers',
    price: 115,
    description:
      'Three-layer toasted sandwich layered with coriander-mint chutney, spiced potato, crisp veggies, and Amul cheese.',
  },
  {
    id: 'margherita-flatbread',
    name: 'Wood-Fired Margherita Flatbread',
    category: 'Pizza & Fries',
    price: 185,
    description:
      'Hand-stretched thin crust baked with San Marzano style tomato passata, fresh basil leaves, and blistered mozzarella.',
    tag: 'Dine-in Hit',
  },
  {
    id: 'peri-peri-fries',
    name: 'Crispy Peri-Peri Fries & Herb Dip',
    category: 'Pizza & Fries',
    price: 110,
    description:
      'Double-fried skin-on golden potatoes tossed in house smoked paprika spice dust with roasted garlic aioli.',
  },
  {
    id: 'creamy-pesto-penne',
    name: 'Basil Pesto & Sundried Tomato Penne',
    category: 'Pizza & Fries',
    price: 190,
    description:
      'Al dente penne coated in fresh sweet basil walnut pesto, parmesan, sweet corn, and garlic bread slice.',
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
      'Soft bakery knot brushed with brown butter and aromatic cinnamon sugar—ideal alongside afternoon chai.',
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
    name: 'Adrak Elaichi Kulhad Chai',
    originNote: 'Assam Second Flush · Fired Earthen Clay',
    tastingNotes: 'Fresh crushed ginger, warm spice, earthy aroma',
    price: 40,
    serving: 'Hot',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    src: CAFE_IMAGES.feast,
    alt: "Full table spread at AD's Cafe featuring kulhad chai, cold coffee, peri-peri fries, flatbread, and brownie skillet",
    title: 'The Evening Table',
    caption:
      'Kulhad masala chai, cold coffee frappe, wood-fired margherita, peri-peri fries, and warm brownie skillet.',
    spanClass: 'md:col-span-2 md:row-span-2',
  },
  {
    id: 'gal-2',
    src: CAFE_IMAGES.beverage,
    alt: 'Iced hazelnut cold brew and saffron cardamom cortado on a brass tray',
    title: 'Brewed to Order',
    caption: 'Layered cold brew & kesar elaichi cortado served on brushed brass.',
    spanClass: 'md:col-span-1',
  },
  {
    id: 'gal-3',
    src: CAFE_IMAGES.toastie,
    alt: 'Herb paneer and cheddar sourdough toastie with potato wedges',
    title: 'Kitchen Signatures',
    caption: 'Crisp griddled herb paneer sourdough toastie with seasoned wedges.',
    spanClass: 'md:col-span-1',
  },
  {
    id: 'gal-4',
    src: CAFE_IMAGES.waffle,
    alt: 'Belgian waffle with dark chocolate ganache, hazelnuts, and vanilla ice cream',
    title: 'Sweet Finishes',
    caption: 'Warm Belgian waffle with roasted hazelnuts & dark cocoa ganache.',
    spanClass: 'md:col-span-1',
  },
  {
    id: 'gal-5',
    src: CAFE_IMAGES.hero,
    alt: "Sunlit interior of AD's Cafe on Anant University Road, Bopal",
    title: 'Sunlit Mornings in Bopal',
    caption: 'Teakwood tables, tall sunlit windows, and unhurried conversations.',
    spanClass: 'md:col-span-1',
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
      "Our go-to spot right after studio critiques. The Iced Hazelnut Cold Brew and ₹40 Kulhad Chai punch way above their price—easily the best ₹1–200 hangout near Bopal.",
  },
  {
    id: 'rev-2',
    author: 'Kavya Patel',
    context: 'South Bopal Resident · Weekend Dine-in',
    topic: 'Food',
    rating: 4,
    comment:
      'The Herb Paneer Sourdough Toastie and Peri-Peri Fries come out piping hot and crisp every single time. Super clean kitchen and quick takeaway packing.',
  },
  {
    id: 'rev-3',
    author: 'Devansh Shah',
    context: 'Product Designer · Remote Work Regular',
    topic: 'Ambience',
    rating: 5,
    comment:
      'Calm lighting, comfortable teak seating, and great music without loud chaos. You can comfortably spend an afternoon sketching or working over a cortado.',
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
