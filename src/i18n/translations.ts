import type { GalleryCategory, MENU_CATEGORIES } from '../data/cafeData';
import type { ItemPrepOption } from '../components/TakeawayDrawer';

export type LanguageCode = 'en' | 'gu' | 'hi';

export interface LanguageOption {
  code: LanguageCode;
  nativeLabel: string;
  shortCode: string;
}

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  { code: 'en', nativeLabel: 'English', shortCode: 'EN' },
  { code: 'gu', nativeLabel: 'ગુજરાતી', shortCode: 'ગુજ' },
  { code: 'hi', nativeLabel: 'हिन्दी', shortCode: 'हिं' },
];

type MenuCategoryKey = (typeof MENU_CATEGORIES)[number];

export interface TranslationBundle {
  documentTitle: string;
  nav: {
    atmosphere: string;
    menu: string;
    beverages: string;
    gallery: string;
    visitUs: string;
    orderBag: (count: number) => string;
    orderTakeaway: string;
    orderShort: string;
    languageLabel: string;
    openMenu: string;
    closeMenu: string;
    backToTop: string;
    readingProgress: string;
  };
  hero: {
    locationKicker: string;
    headline: string;
    subcopy: string;
    exploreMenu: string;
    whatsappOrder: string;
    directions: string;
    serviceLine: string;
    hoursLine: string;
    photoTitle: string;
    photoSubtitle: string;
    kpiRatingLabel: string;
    kpiRatingSub: (count: number) => string;
    kpiPricingLabel: string;
    kpiPricingSub: string;
    kpiServiceLabel: string;
    kpiServiceValue: string;
    kpiServiceSub: string;
    kpiLocationLabel: string;
    kpiLocationValue: string;
    kpiLocationSub: string;
  };
  about: {
    eyebrow: string;
    headline: string;
    p1: string;
    p2: string;
    pavilionCaption: string;
    kitchenCaption: string;
    pillars: [
      { title: string; body: string },
      { title: string; body: string },
      { title: string; body: string },
    ];
  };
  menu: {
    eyebrow: string;
    headline: string;
    subtitle: string;
    viewBag: (count: number) => string;
    serviceLabel: string;
    addToBag: string;
    addShort: string;
    added: string;
    showcaseEyebrow: string;
    showcaseHeadline: string;
    showcaseBody: string;
    showcaseTags: [string, string, string];
    searchPlaceholder: string;
    searchAria: string;
    clearSearch: string;
    priceFilters: {
      all: string;
      under100: string;
      range100to200: string;
    };
    categories: Record<MenuCategoryKey, string>;
    emptyTitle: string;
    emptySubtitle: string;
    resetFilters: string;
    items: Record<string, { name: string; description: string; tag?: string }>;
  };
  beverages: {
    eyebrow: string;
    headline: string;
    subtitle: string;
    tastingPrefix: string;
    serving: Record<'Hot' | 'Iced', string>;
    bottomNote: string;
    browseAll: (count: number) => string;
    spotlights: Record<string, { name: string; originNote: string; tastingNotes: string }>;
  };
  gallery: {
    eyebrow: string;
    headline: string;
    subtitle: string;
    allLabel: (count: number) => string;
    categories: Record<GalleryCategory, string>;
    items: Record<string, { title: string; caption: string }>;
    lightbox: {
      close: string;
      previous: string;
      next: string;
      prevMobile: string;
      nextMobile: string;
    };
  };
  reviews: {
    eyebrow: string;
    headline: string;
    subtitle: string;
    topics: Record<'All' | 'Coffee & Chai' | 'Food' | 'Ambience', string>;
    items: Record<string, { context: string; comment: string }>;
  };
  location: {
    eyebrow: string;
    headline: string;
    subtitle: string;
    addressLabel: string;
    addressValue: string;
    hoursLabel: string;
    hoursRows: [string, string];
    phoneLabel: string;
    serviceSummary: string;
    whatsappBtn: string;
    directionsBtn: string;
    mapPreparing: string;
    mapLoading: string;
    mapLocating: string;
    mapUnavailable: string;
    mapFallbackMsg: string;
    openGoogleMaps: string;
  };
  drawer: {
    title: string;
    subtitle: string;
    closeAria: string;
    modes: {
      Takeaway: string;
      'Dine-in': string;
      Group: string;
    };
    arrivalLabel: string;
    arrivalOptions: {
      'In 15 mins': string;
      'In 30 mins': string;
      'In 1 hour': string;
      'Evening (7–9 PM)': string;
    };
    guestsLabel: string;
    guestOptions: {
      '2': string;
      '4': string;
      '6': string;
      '8+': string;
    };
    takeawayNote: string;
    emptyTitle: string;
    emptyBody: string;
    selectedCount: (count: number) => string;
    clearAll: string;
    each: string;
    preferenceLabel: string;
    prepOptions: Record<ItemPrepOption, string>;
    nameLabel: string;
    namePlaceholder: string;
    notesLabel: string;
    notesPlaceholder: string;
    subtotalLabel: string;
    sendWhatsapp: (modeLabel: string) => string;
    callLabel: string;
  };
  footer: {
    exploreHeading: string;
    quickContactHeading: string;
    hoursNote: string;
    whatsappLink: string;
    directionsLink: string;
    copyright: (year: number) => string;
    areaLine: string;
    reviewsLabel: string;
  };
}

export const TRANSLATIONS: Record<LanguageCode, TranslationBundle> = {
  en: {
    documentTitle: "AD's Cafe — Specialty Coffee & Kitchen, Ahmedabad",
    nav: {
      atmosphere: 'Atmosphere',
      menu: 'Menu',
      beverages: 'Beverages',
      gallery: 'Gallery',
      visitUs: 'Visit Us',
      orderBag: (count) => `Order Bag (${count})`,
      orderTakeaway: 'Order Takeaway',
      orderShort: 'Order',
      languageLabel: 'Select language',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      backToTop: 'Back to top',
      readingProgress: 'Reading progress',
    },
    hero: {
      locationKicker: 'Anant University Road · Bopal, Godhavi · Ahmedabad',
      headline:
        'Warm Evening Dining, Specialty Coffee & Honest Kitchen Craft',
      subcopy:
        'Set beneath warm string lights and open-air garden swings in Bopal—savour slow-steeped cold brews, steaming ginger chai, crisp club sandwiches, thin-crust pizzas, and Belgian waffles for ₹1–200 per person.',
      exploreMenu: 'Explore the Menu',
      whatsappOrder: 'WhatsApp Order',
      directions: 'Directions',
      serviceLine: 'Dine-in Courtyard & Takeaway Counter',
      hoursLine: 'Open Daily 9:00 AM – 11:00 PM',
      photoTitle: 'The Evening Glow on Anant University Road',
      photoSubtitle:
        'Open-Air Courtyard · Garden Swings · Fresh Kitchen Pass',
      kpiRatingLabel: 'Guest Rating',
      kpiRatingSub: (count) => `Based on ${count} verified reviews`,
      kpiPricingLabel: 'Everyday Dining',
      kpiPricingSub: 'Comfortably priced per person',
      kpiServiceLabel: 'Service Style',
      kpiServiceValue: 'Dine-in & Takeaway',
      kpiServiceSub: 'Courtyard seating & quick pickup',
      kpiLocationLabel: 'Location',
      kpiLocationValue: 'Bopal · Godhavi',
      kpiLocationSub: 'Anant University Road, 382115',
    },
    about: {
      eyebrow: '01. Our Atmosphere & Kitchen Craft',
      headline: 'Cozy String-Lit Evenings, Garden Swings & Fresh Plates',
      p1: "Tucked along Anant University Road in Bopal, Godhavi, AD's Cafe is crafted as an inviting neighbourhood dining lounge—pairing warm overhead Edison lights, shaded timber tables, and open-air garden swings right beside the box-cricket turf.",
      p2: 'Inside our spotless stainless-steel kitchen, every dish is made to order: from ₹30 fresh ginger-cardamom chai and rich hazelnut cold brews to masala tadka Maggi, crisp club sandwiches, thin-crust pizzas, and dark chocolate waffles—all within ₹1–200 per person.',
      pavilionCaption: 'Covered Wooden Pavilion & Open Lawn Swings',
      kitchenCaption: 'Spotless Open Kitchen · Freshly Prepared to Order',
      pillars: [
        {
          title: 'Warm Courtyard',
          body: 'Garden swings, shaded teak seating, and golden string lights designed for long conversations.',
        },
        {
          title: 'Hygienic Prep',
          body: 'Clean granite counters, dedicated grillers, and fresh OTG baking—hot from the pass to your table.',
        },
        {
          title: 'Dine-in & Takeaway',
          body: 'Spacious paved courtyard parking outside, plus spill-safe takeaway service on the move.',
        },
      ],
    },
    menu: {
      eyebrow: '02. The Dining Menu',
      headline: 'Signature Plates & Cafe Classics',
      subtitle:
        '100% vegetarian kitchen · Freshly prepared for Dine-in & Takeaway · Every item priced between ₹30 and ₹185.',
      viewBag: (count) => `View Order Bag (${count})`,
      serviceLabel: 'Dine-in · Takeaway',
      addToBag: 'Add to Bag',
      addShort: 'Add',
      added: 'Added',
      showcaseEyebrow: 'House Classics · Fresh from the Kitchen',
      showcaseHeadline: 'Campus & Bopal Favourites — Crafted Warm to Order',
      showcaseBody:
        'From piping hot Vegetable Tadka Maggi, Crispy Punjabi Samosas, and Triple-Decker Club Sandwiches to Golden Fries, Veg Cheese Burgers, Thin-Crust Pizzas, and Loaded Oreo Shakes—filter by price or search dishes instantly below.',
      showcaseTags: [
        'Freshly Griddled Sandwiches',
        'Oven-Baked Thin Crusts',
        'Thick Shakes & Coolers',
      ],
      searchPlaceholder: 'Search chai, cold brew, Maggi, fries, waffle...',
      searchAria: 'Search menu items',
      clearSearch: 'Clear search',
      priceFilters: {
        all: 'All ₹1–200',
        under100: 'Under ₹100',
        range100to200: '₹100–200',
      },
      categories: {
        All: 'All',
        'Coffee & Chai': 'Coffee & Chai',
        'Coolers & Shakes': 'Coolers & Shakes',
        'Toasts & Burgers': 'Toasts & Burgers',
        'Pizza, Maggi & Fries': 'Pizza, Maggi & Fries',
        'Waffles & Desserts': 'Waffles & Desserts',
      },
      emptyTitle: 'No dishes match your filter',
      emptySubtitle: 'Try clearing the search query or switching price range.',
      resetFilters: 'Reset Filters',
      items: {
        'hazelnut-cold-brew': {
          name: 'Iced Hazelnut Cold Brew',
          description:
            '18-hour slow-steeped Arabica cold brew layered over chilled milk, roasted Piedmont hazelnut reduction, and toasted nut crumble.',
          tag: 'Signature',
        },
        'herb-paneer-toastie': {
          name: 'Herb Paneer & Cheddar Sourdough Toastie',
          description:
            'Crisp butter-griddled toastie stuffed with oregano-marinated malai paneer, aged cheddar pull, and spiced potato wedges.',
          tag: 'Chef Pick',
        },
        'belgian-hazelnut-waffle': {
          name: 'Dark Chocolate & Hazelnut Belgian Waffle',
          description:
            'Golden crisp waffle finished with warm dark cocoa ganache, crushed roasted hazelnuts, and Madagascar vanilla scoop.',
          tag: 'Bestseller',
        },
        'kulhad-masala-chai': {
          name: 'Adrak Elaichi Special Chai',
          description:
            'Freshly pounded ginger, cardamom, and Assam CTC simmered slowly and poured piping hot at our chai counter.',
          tag: 'Campus Favourite',
        },
        'classic-cappuccino': {
          name: 'Velvet Latte & Cappuccino',
          description:
            'Balanced 100% Chikmagalur single-estate espresso beneath silky micro-foam latte art.',
        },
        'saffron-cortado': {
          name: 'Kesar Elaichi Cortado',
          description:
            'Double ristretto balanced with textured milk, crushed green cardamom pods, and Kashmiri saffron strands.',
          tag: 'House Craft',
        },
        'signature-frappe': {
          name: "AD's Signature Cold Coffee",
          description:
            'Double-shot espresso whipped with vanilla cream, chocolate shavings, and crushed ice.',
          tag: 'Bestseller',
        },
        'choco-oreo-shake': {
          name: 'Loaded Oreo & Belgian Choco Shake',
          description:
            'Thick chilled dairy shake blended with dark cocoa, crushed chocolate cookies, and whipped cream.',
        },
        'fresh-fruit-juice': {
          name: 'Fresh Seasonal Fruit Cooler',
          description:
            'Cold-pressed mango, orange, or mixed berry refresher served chilled with mint.',
        },
        'classic-veg-burger': {
          name: "AD's Crispy Veg Cheese Burger",
          description:
            'Toasted sesame brioche bun layered with crispy herb patty, cheddar slice, farm tomatoes, and lettuce.',
          tag: 'Popular',
        },
        'triple-club-sandwich': {
          name: 'Triple-Decker Cafe Club Sandwich',
          description:
            'Three-layer golden toasted bread packed with crunchy coleslaw, cucumber, tomato, mint chutney, and cheese.',
        },
        'crispy-samosa-plate': {
          name: 'Crispy Punjabi Samosa & Chutney (2 Pcs)',
          description:
            'Flaky golden pastry stuffed with roasted cumin potatoes and green peas, served hot with tangy ketchup & mint dip.',
        },
        'margherita-flatbread': {
          name: 'Garden Veg & Olive Thin-Crust Pizza',
          description:
            'Crisp oven-baked 8-inch crust topped with tangy tomato sauce, olives, bell peppers, tomatoes, and melted mozzarella.',
          tag: 'Dine-in Hit',
        },
        'masala-tadke-maggi': {
          name: 'Vegetable Tadka Masala Maggi',
          description:
            'Steaming street-style masala noodles tossed with sautéed onions, sweet corn, green chillies, and butter.',
          tag: 'Bestseller',
        },
        'peri-peri-fries': {
          name: 'Golden Salted & Peri-Peri French Fries',
          description:
            "Crisp double-fried potato fries served in our signature AD's Cafe box with rich tomato ketchup.",
        },
        'sizzling-brownie': {
          name: 'Warm Skillet Fudge Brownie',
          description:
            'Dense 70% dark chocolate walnut brownie served warm with roasted almonds and silky chocolate sauce.',
        },
        'cinnamon-butter-bun': {
          name: 'Warm Cinnamon Cardamom Brioche Bun',
          description:
            'Soft bakery knot brushed with brown butter and aromatic cinnamon sugar—ideal alongside evening chai.',
        },
      },
    },
    beverages: {
      eyebrow: '03. Special Coffee & Beverages',
      headline: 'Slow-Steeped Cold Brews & Spiced House Pours',
      subtitle:
        'Crafted for warm Ahmedabad afternoons and late-evening chats—pairing Chikmagalur estate espresso with roasted hazelnut, Kashmiri saffron, and freshly pounded ginger-cardamom chai.',
      tastingPrefix: 'Tasting notes:',
      serving: { Hot: 'Hot', Iced: 'Iced' },
      bottomNote:
        'Custom sugar level or spice preference selectable inside your order bag.',
      browseAll: (count) => `Browse all ${count} menu items`,
      spotlights: {
        'spec-1': {
          name: 'Iced Hazelnut Cold Brew',
          originNote: 'Chikmagalur Arabica · 18-Hour Steep',
          tastingNotes: 'Roasted hazelnut, dark caramel, velvety finish',
        },
        'spec-2': {
          name: 'Kesar Elaichi Cortado',
          originNote: 'Double Ristretto · Kashmiri Saffron',
          tastingNotes: 'Spiced green cardamom, floral saffron, silky crema',
        },
        'spec-3': {
          name: "AD's Signature Cold Coffee",
          originNote: 'House Espresso Blend · Chilled Cream',
          tastingNotes: 'Cocoa nibs, vanilla bean, thick café froth',
        },
        'spec-4': {
          name: 'Adrak Elaichi Special Chai',
          originNote: 'Assam Second Flush · Brewed Fresh at Counter',
          tastingNotes: 'Fresh crushed ginger, warm cardamom, brisk comfort',
        },
      },
    },
    gallery: {
      eyebrow: '04. Real Spaces & Culinary Gallery',
      headline: "Inside AD's Cafe, Bopal",
      subtitle:
        'Explore our evening courtyard, garden swings, hygienic kitchen, and freshly prepared plates · Click any photo to expand.',
      allLabel: (count) => `All (${count})`,
      categories: {
        'Ambience & Turf': 'Ambience & Turf',
        'Kitchen & Counter': 'Kitchen & Counter',
        'Food & Menu': 'Food & Menu',
      },
      items: {
        'gal-storefront': {
          title: "AD's Cafe Storefront & Roman Clock",
          caption:
            'Our glowing evening landmark on Anant University Road with warm Edison bulbs and open patio seating.',
        },
        'gal-pavilion': {
          title: 'Evening Dining Pavilion',
          caption:
            'Shaded wooden tables lit by warm canopy bulbs and ambient evening glow for unhurried group hangouts.',
        },
        'gal-swings': {
          title: 'Twilight Garden Swings',
          caption:
            'Open-air garden swings overlooking green lawns and string lights—ideal for breezy Bopal evenings.',
        },
        'gal-lawn-sign': {
          title: 'Open-Air Courtyard & Swing Lounge',
          caption:
            'Lush green turf lawn, round illuminated signage, and comfortable swings right beside the kitchen counter.',
        },
        'gal-monsoon-turf': {
          title: 'Monsoon Nights Beside the Turf',
          caption:
            'Rain-washed evenings right next to the floodlit box-cricket turf—chai and hot fries after every match.',
        },
        'gal-parking': {
          title: 'Spacious Courtyard & Parking',
          caption:
            'Generous, well-lit paved courtyard with hassle-free two-wheeler and car parking right outside.',
        },
        'gal-kitchen': {
          title: 'Spotless Open Kitchen',
          caption:
            'Hygienic stainless-steel prep counters, dedicated sandwich grillers, OTG oven, and organized pantry.',
        },
        'gal-chai': {
          title: 'Fresh Off the Chai Counter',
          caption:
            'Quick-serve hot chai and takeaway cups poured fresh throughout the day at the front bar.',
        },
        'gal-printed-menu': {
          title: 'House Menu Favourites',
          caption:
            'Crispy burgers, peri-peri fries, thin-crust pizzas, club sandwiches, masala Maggi, and thick shakes.',
        },
        'gal-feast': {
          title: 'The Evening Table Spread',
          caption:
            'Everything from earthen masala chai and cold coffee frappes to wood-fired pizza and warm brownies.',
        },
      },
      lightbox: {
        close: 'Close photo viewer',
        previous: 'Previous photo',
        next: 'Next photo',
        prevMobile: 'Previous',
        nextMobile: 'Next',
      },
    },
    reviews: {
      eyebrow: '05. Guest Voices',
      headline: 'Rated 4.4 / 5 Across 49 Reviews',
      subtitle:
        'Stories from students, designers, and families around Bopal and Godhavi.',
      topics: {
        All: 'All',
        'Coffee & Chai': 'Coffee & Chai',
        Food: 'Food',
        Ambience: 'Ambience',
      },
      items: {
        'rev-1': {
          context: 'Architecture Student · Anant University Road',
          comment:
            'Our go-to spot right after studio critiques. The Iced Hazelnut Cold Brew and ₹30 Special Chai punch way above their price—easily the best ₹1–200 hangout near Bopal.',
        },
        'rev-2': {
          context: 'South Bopal Resident · Weekend Dine-in',
          comment:
            'The Club Sandwich, Tadka Maggi, and Golden Fries come out piping hot and crisp every single time. Super clean kitchen and quick takeaway packing.',
        },
        'rev-3': {
          context: 'Product Designer · Box Cricket Regular',
          comment:
            'Love the open-air garden swings and warm string lights—especially after a turf cricket match or during monsoon evenings. Easy parking and zero rush.',
        },
        'rev-4': {
          context: 'Godhavi Local · Evening Takeaway',
          comment:
            "Ordered the Belgian Chocolate Waffle and AD's Cold Coffee for takeaway—waffle stayed crisp and the staff is genuinely warm and welcoming.",
        },
      },
    },
    location: {
      eyebrow: "06. Visit AD's Cafe",
      headline: 'Find Us on Anant University Road',
      subtitle:
        'Spacious courtyard parking for two-wheelers and cars, steps away from Anant National University campus in Bopal, Godhavi.',
      addressLabel: 'Address',
      addressValue:
        'Anant University Road, Bopal, Godhavi, Ahmedabad, Gujarat 382115, India',
      hoursLabel: 'Opening Hours',
      hoursRows: ['Monday – Friday', 'Saturday – Sunday'],
      phoneLabel: 'Phone & Services',
      serviceSummary: 'Dine-in & Takeaway · ₹1–200 per person',
      whatsappBtn: 'WhatsApp Us',
      directionsBtn: 'Get Directions',
      mapPreparing: 'Preparing map view...',
      mapLoading: 'Loading interactive map...',
      mapLocating: "Locating AD's Cafe on Anant University Road...",
      mapUnavailable: 'Interactive map is temporarily unavailable.',
      mapFallbackMsg: 'Open directions directly in Google Maps.',
      openGoogleMaps: 'Open Google Maps',
    },
    drawer: {
      title: 'Customize Your Order',
      subtitle: 'Dine-in, Takeaway & Group Turf Orders · Ready in 10–15 mins',
      closeAria: 'Close order bag',
      modes: {
        Takeaway: 'Takeaway',
        'Dine-in': 'Dine-in',
        Group: 'Group / Turf',
      },
      arrivalLabel: 'Arrival Time',
      arrivalOptions: {
        'In 15 mins': 'In 15 mins',
        'In 30 mins': 'In 30 mins',
        'In 1 hour': 'In 1 hour',
        'Evening (7–9 PM)': 'Evening (7–9 PM)',
      },
      guestsLabel: 'Guests / Table Size',
      guestOptions: {
        '2': '2 Guests',
        '4': '4 Guests',
        '6': '6 Guests',
        '8+': '8+ Group',
      },
      takeawayNote: 'Spill-safe packing ready at counter',
      emptyTitle: 'Your order bag is empty',
      emptyBody:
        'Add specialty brews, kulhad chai, Maggi, sandwiches, or waffles from the menu, or book a table directly via WhatsApp.',
      selectedCount: (count) => `${count} item(s) selected`,
      clearAll: 'Clear all',
      each: 'each',
      preferenceLabel: 'Preference:',
      prepOptions: {
        Standard: 'Standard',
        'Less Sugar': 'Less Sugar',
        'Extra Spicy': 'Extra Spicy',
        'Jain Prep': 'Jain Prep',
      },
      nameLabel: 'Your Name (optional)',
      namePlaceholder: 'e.g. Aarav Patel',
      notesLabel: 'Special Cooking Notes',
      notesPlaceholder: 'e.g. Extra cheese dip, lawn swing seating if free',
      subtotalLabel: 'Estimated Subtotal',
      sendWhatsapp: (modeLabel) => `Send ${modeLabel} Request via WhatsApp`,
      callLabel: 'Call',
    },
    footer: {
      exploreHeading: 'Explore',
      quickContactHeading: 'Quick Contact',
      hoursNote: 'Open Monday – Sunday · 9:00 AM – 11:00 PM',
      whatsappLink: 'Message on WhatsApp',
      directionsLink: 'Directions on Google Maps',
      copyright: (year) => `© ${year} AD's Cafe, Ahmedabad. All rights reserved.`,
      areaLine: 'Anant University Road, Bopal, Godhavi, Gujarat 382115',
      reviewsLabel: 'Guest Reviews',
    },
  },

  gu: {
    documentTitle: "AD's Cafe — સ્પેશિયાલિટી કોફી અને કિચન, અમદાવાદ",
    nav: {
      atmosphere: 'માહોલ',
      menu: 'મેનુ',
      beverages: 'પીણાં',
      gallery: 'ગેલેરી',
      visitUs: 'મુલાકાત લો',
      orderBag: (count) => `ઓર્ડર બેગ (${count})`,
      orderTakeaway: 'ટેકઅવે ઓર્ડર',
      orderShort: 'ઓર્ડર',
      languageLabel: 'ભાષા પસંદ કરો',
      openMenu: 'નેવિગેશન મેનુ ખોલો',
      closeMenu: 'નેવિગેશન મેનુ બંધ કરો',
      backToTop: 'ઉપર જાઓ',
      readingProgress: 'વાંચન પ્રગતિ',
    },
    hero: {
      locationKicker: 'અનંત યુનિવર્સિટી રોડ · બોપલ, ગોધાવી · અમદાવાદ',
      headline: 'હૂંફાળું સાંજનું ડાઇનિંગ, સ્પેશિયાલિટી કોફી અને તાજું કિચન',
      subcopy:
        'બોપલમાં સુંદર સ્ટ્રિંગ લાઇટ્સ અને ખુલ્લા ગાર્ડન હીંચકાની વચ્ચે—ધીમા બ્રુ કરેલી કોલ્ડ કોફી, ગરમાગરમ આદુવાળી ચા, ક્રિસ્પી ક્લબ સેન્ડવિચ, થિન-ક્રસ્ટ પિઝા અને બેલ્જિયન વોફલ્સનો આનંદ માણો માત્ર ₹1–200 પ્રતિ વ્યક્તિમાં.',
      exploreMenu: 'મેનુ જુઓ',
      whatsappOrder: 'WhatsApp ઓર્ડર',
      directions: 'દિશાઓ',
      serviceLine: 'ડાઇન-ઇન કોર્ટયાર્ડ અને ટેકઅવે કાઉન્ટર',
      hoursLine: 'દરરોજ ખુલ્લું: સવારે 9:00 – રાત્રે 11:00',
      photoTitle: 'અનંત યુનિવર્સિટી રોડ પર સાંજનો સુંદર નજારો',
      photoSubtitle: 'ખુલ્લું કોર્ટયાર્ડ · ગાર્ડન હીંચકા · તાજું કિચન',
      kpiRatingLabel: 'ગ્રાહક રેટિંગ',
      kpiRatingSub: (count) => `${count} રિવ્યુના આધારે`,
      kpiPricingLabel: 'બજેટ અને ભાવ',
      kpiPricingSub: 'પ્રતિ વ્યક્તિ સરેરાશ ખર્ચ',
      kpiServiceLabel: 'સેવા ઉપલબ્ધ',
      kpiServiceValue: 'ડાઇન-ઇન અને ટેકઅવે',
      kpiServiceSub: 'કોર્ટયાર્ડ બેઠક અને ઝડપી પિકઅપ',
      kpiLocationLabel: 'સ્થળ',
      kpiLocationValue: 'બોપલ · ગોધાવી',
      kpiLocationSub: 'અનંત યુનિવર્સિટી રોડ, 382115',
    },
    about: {
      eyebrow: '01. અમારો માહોલ અને કિચન',
      headline: 'સ્ટ્રિંગ લાઇટ્સ, ગાર્ડન હીંચકા અને તાજી વાનગીઓનો સંગમ',
      p1: "બોપલ-ગોધાવીના અનંત યુનિવર્સિટી રોડ પર આવેલું AD's Cafe એક આરામદાયક અને આધુનિક કેફે છે—જ્યાં હૂંફાળી એડિસન લાઇટ્સ, છાંયડાવાળા લાકડાના ટેબલ, બોક્સ-ક્રિકેટ ટર્ફની બાજુમાં ખુલ્લી હવામાં હીંચકા અને મોટું પાર્કિંગ ઉપલબ્ધ છે.",
      p2: 'અમારા સ્વચ્છ સ્ટેનલેસ-સ્ટીલ કિચનમાં દરેક વાનગી ઓર્ડર મુજબ તાજી બનાવવામાં આવે છે: ₹30 ની આદુ-એલચી ચા અને હેઝલનટ કોલ્ડ બ્રુથી લઈને મસાલા તડકા મેગી, ક્લબ સેન્ડવિચ, પિઝા અને ચોકલેટ વોફલ્સ—બધું જ ₹1–200 ના બજેટમાં.',
      pavilionCaption: 'લાકડાનું ડાઇનિંગ પેવેલિયન અને ગાર્ડન હીંચકા',
      kitchenCaption: 'સ્વચ્છ આધુનિક કિચન · ઓર્ડર મુજબ તાજી તૈયારી',
      pillars: [
        {
          title: 'આરામદાયક કોર્ટયાર્ડ',
          body: 'મિત્રો સાથે લાંબી વાતો અને સાંજની મજા માટે ગાર્ડન હીંચકા, ટીક ટેબલ્સ અને ગોલ્ડન લાઇટિંગ.',
        },
        {
          title: 'સ્વચ્છ અને તાજું કિચન',
          body: 'ચોખ્ખું ગ્રેનાઇટ કાઉન્ટર, અલગ સેન્ડવિચ ગ્રિલર અને OTG બેકિંગ—સીધું ગરમાગરમ તમારા ટેબલ પર.',
        },
        {
          title: 'ડાઇન-ઇન અને ટેકઅવે',
          body: 'બહાર વિશાળ પાર્કિંગની સુવિધા અને રસ્તામાં લઈ જવા માટે સુરક્ષિત ટેકઅવે પેકિંગ.',
        },
      ],
    },
    menu: {
      eyebrow: '02. ભોજન અને પીણાંનું મેનુ',
      headline: 'ખાસ વાનગીઓ અને કેફે ક્લાસિક્સ',
      subtitle:
        '100% શુદ્ધ શાકાહારી કિચન · ડાઇન-ઇન અને ટેકઅવે માટે તાજું તૈયાર · બધી વાનગીઓ ₹30 થી ₹185 ની વચ્ચે.',
      viewBag: (count) => `ઓર્ડર બેગ જુઓ (${count})`,
      serviceLabel: 'ડાઇન-ઇન · ટેકઅવે',
      addToBag: 'બેગમાં ઉમેરો',
      addShort: 'ઉમેરો',
      added: 'ઉમેરાયું',
      showcaseEyebrow: 'હાઉસ ક્લાસિક્સ · કિચનની ખાસ પસંદગી',
      showcaseHeadline: 'કેમ્પસ અને બોપલની મનપસંદ વાનગીઓ',
      showcaseBody:
        'ગરમાગરમ વેજીટેબલ તડકા મેગી, ક્રિસ્પી સમોસા અને ટ્રિપલ-ડેકર ક્લબ સેન્ડવિચથી લઈને ગોલ્ડન ફ્રાઈસ, વેજ ચીઝ બર્ગર, થિન-ક્રસ્ટ પિઝા અને ઓરિયો શેક—નીચે ભાવ અથવા નામથી તરત શોધો.',
      showcaseTags: [
        'તાજી ગ્રિલ્ડ સેન્ડવિચ',
        'ઓવન-બેક્ડ થિન ક્રસ્ટ પિઝા',
        'થીક શેક્સ અને કુલર્સ',
      ],
      searchPlaceholder: 'ચા, કોલ્ડ કોફી, મેગી, ફ્રાઈસ, વોફલ શોધો...',
      searchAria: 'મેનુ વાનગીઓ શોધો',
      clearSearch: 'શોધ સાફ કરો',
      priceFilters: {
        all: 'બધા ₹1–200',
        under100: '₹100 થી ઓછા',
        range100to200: '₹100–200',
      },
      categories: {
        All: 'બધું',
        'Coffee & Chai': 'કોફી અને ચા',
        'Coolers & Shakes': 'કુલર્સ અને શેક્સ',
        'Toasts & Burgers': 'ટોસ્ટ અને બર્ગર',
        'Pizza, Maggi & Fries': 'પિઝા, મેગી અને ફ્રાઈસ',
        'Waffles & Desserts': 'વોફલ્સ અને મીઠાઈ',
      },
      emptyTitle: 'કોઈ વાનગી મળી નથી',
      emptySubtitle: 'કૃપા કરીને બીજી કેટેગરી અથવા ભાવ ફિલ્ટર અજમાવો.',
      resetFilters: 'ફિલ્ટર રીસેટ કરો',
      items: {
        'hazelnut-cold-brew': {
          name: 'આઇસ્ડ હેઝલનટ કોલ્ડ બ્રુ',
          description:
            '18 કલાક ધીમે સ્ટીપ કરેલી અરેબિકા કોલ્ડ બ્રુ, ઠંડું દૂધ અને રોસ્ટેડ હેઝલનટ ફ્લેવર સાથે.',
          tag: 'સિગ્નેચર',
        },
        'herb-paneer-toastie': {
          name: 'હર્બ પનીર અને ચેડર ટોસ્ટી',
          description:
            'ઓરેગાનો મલાઈ પનીર, મેલ્ટેડ ચેડર ચીઝ અને મસાલા બટાકા વેજીસ સાથે ક્રિસ્પી બટર ટોસ્ટ.',
          tag: 'શેફ પસંદ',
        },
        'belgian-hazelnut-waffle': {
          name: 'ડાર્ક ચોકલેટ અને હેઝલનટ બેલ્જિયન વોફલ',
          description:
            'ગરમાગરમ ડાર્ક કોકો ગનાશ, શેકેલા હેઝલનટ્સ અને વેનીલા આઇસક્રીમ સાથે ક્રિસ્પી વોફલ.',
          tag: 'બેસ્ટસેલર',
        },
        'kulhad-masala-chai': {
          name: 'આદુ એલચી સ્પેશિયલ ચા',
          description:
            'તાજું ખાંડેલું આદુ, લીલી એલચી અને આસામ ચાની પત્તીમાંથી ધીમા તાપે ઉકાળેલી કડક ચા.',
          tag: 'કેમ્પસ ફેવરિટ',
        },
        'classic-cappuccino': {
          name: 'વેલ્વેટ લાટે અને કેપુચીનો',
          description:
            'સિલ્કી માઇક્રો-ફોમ લાટે આર્ટ સાથે 100% ચિકમગલુર એસ્પ્રેસો.',
        },
        'saffron-cortado': {
          name: 'કેસર એલચી કોર્ટાડો',
          description:
            'ડબલ રિસ્ટ્રેટો સાથે ટેક્ષ્ચર્ડ દૂધ, એલચી અને કાશ્મીરી કેસરની સુગંધ.',
          tag: 'હાઉસ ક્રાફ્ટ',
        },
        'signature-frappe': {
          name: "AD's સિગ્નેચર કોલ્ડ કોફી",
          description:
            'વેનીલા ક્રીમ, ચોકલેટ ફ્લેક્સ અને ક્રશ્ડ આઇસ સાથે વ્હિપ્ડ ડબલ-શોટ એસ્પ્રેસો.',
          tag: 'બેસ્ટસેલર',
        },
        'choco-oreo-shake': {
          name: 'લોડેડ ઓરિયો અને ચોકો શેક',
          description:
            'ડાર્ક કોકો, ક્રશ્ડ ઓરિયો બિસ્કિટ અને વ્હિપ્ડ ક્રીમ સાથે થીક મિલ્કશેક.',
        },
        'fresh-fruit-juice': {
          name: 'ફ્રેશ સિઝનલ ફ્રૂટ કુલર',
          description:
            'ફુદીના સાથે પીરસવામાં આવતું તાજું કેરી, નારંગી અથવા મિક્સ બેરી કુલર.',
        },
        'classic-veg-burger': {
          name: "AD's ક્રિસ્પી વેજ ચીઝ બર્ગર",
          description:
            'ટોસ્ટેડ તલ બનમાં ક્રિસ્પી હર્બ પેટી, ચીઝ સ્લાઇસ, તાજા ટામેટાં અને લેટ્યુસ.',
          tag: 'લોકપ્રિય',
        },
        'triple-club-sandwich': {
          name: 'ટ્રિપલ-ડેકર કેફે ક્લબ સેન્ડવિચ',
          description:
            'કોલસ્લો, કાકડી, ટામેટાં, ફુદીનાની ચટણી અને ચીઝથી ભરપૂર ત્રણ-સ્તરની ટોસ્ટેડ સેન્ડવિચ.',
        },
        'crispy-samosa-plate': {
          name: 'ક્રિસ્પી પંજાબી સમોસા (2 નંગ)',
          description:
            'જીરા મસાલા બટાકા અને લીલા વટાણા ભરેલા ગરમાગરમ સમોસા, કેચઅપ અને ચટણી સાથે.',
        },
        'margherita-flatbread': {
          name: 'ગાર્ડન વેજ અને ઓલિવ થિન-ક્રસ્ટ પિઝા',
          description:
            'ઓલિવ્સ, કેપ્સિકમ, ટામેટાં અને મોઝેરેલા ચીઝ સાથે ઓવન-બેક્ડ 8-ઇંચ ક્રિસ્પી પિઝા.',
          tag: 'ડાઇન-ઇન હિટ',
        },
        'masala-tadke-maggi': {
          name: 'વેજીટેબલ તડકા મસાલા મેગી',
          description:
            'ડુંગળી, સ્વીટ કોર્ન, લીલા મરચા અને માખણના તડકા સાથે ગરમાગરમ મસાલા મેગી.',
          tag: 'બેસ્ટસેલર',
        },
        'peri-peri-fries': {
          name: 'ગોલ્ડન સોલ્ટેડ અને પેરી-પેરી ફ્રેન્ચ ફ્રાઈસ',
          description:
            "અમારા સિગ્નેચર AD's Cafe બોક્સમાં કેચઅપ સાથે પીરસાતી ક્રિસ્પી ડબલ-ફ્રાઈડ ફ્રાઈસ.",
        },
        'sizzling-brownie': {
          name: 'વોર્મ સ્કિલેટ ફજ બ્રાઉની',
          description:
            'રોસ્ટેડ બદામ અને ચોકલેટ સોસ સાથે ગરમાગરમ 70% ડાર્ક ચોકલેટ અખરોટ બ્રાઉની.',
        },
        'cinnamon-butter-bun': {
          name: 'તજ-એલચી બટર બ્રિઓશ બન',
          description:
            'સાંજની ચા સાથે માણવા માટે બ્રાઉન બટર અને તજ-ખાંડ લગાવેલું નરમ બેકરી બન.',
        },
      },
    },
    beverages: {
      eyebrow: '03. સ્પેશિયલ કોફી અને પીણાં',
      headline: 'ધીમા બ્રુ કરેલી કોલ્ડ કોફી અને મસાલેદાર ચા',
      subtitle:
        'અમદાવાદની બપોર અને સાંજની મુલાકાતો માટે ખાસ—ચિકમગલુર એસ્પ્રેસો સાથે રોસ્ટેડ હેઝલનટ, કાશ્મીરી કેસર અને તાજી આદુ-એલચી ચાનો સ્વાદ.',
      tastingPrefix: 'સ્વાદની ઓળખ:',
      serving: { Hot: 'ગરમ', Iced: 'ઠંડું' },
      bottomNote:
        'ઓર્ડર બેગમાં તમે ખાંડ કે મસાલાની પસંદગી જાતે સેટ કરી શકો છો.',
      browseAll: (count) => `બધી ${count} મેનુ આઇટમ્સ જુઓ`,
      spotlights: {
        'spec-1': {
          name: 'આઇસ્ડ હેઝલનટ કોલ્ડ બ્રુ',
          originNote: 'ચિકમગલુર અરેબિકા · 18-કલાક સ્ટીપ',
          tastingNotes: 'રોસ્ટેડ હેઝલનટ, ડાર્ક કેરામેલ, સ્મૂધ ફિનિશ',
        },
        'spec-2': {
          name: 'કેસર એલચી કોર્ટાડો',
          originNote: 'ડબલ રિસ્ટ્રેટો · કાશ્મીરી કેસર',
          tastingNotes: 'લીલી એલચી, કેસર સુગંધ અને સિલ્કી ક્રીમા',
        },
        'spec-3': {
          name: "AD's સિગ્નેચર કોલ્ડ કોફી",
          originNote: 'હાઉસ એસ્પ્રેસો બ્લેન્ડ · ચિલ્ડ ક્રીમ',
          tastingNotes: 'કોકો નિબ્સ, વેનીલા બીન અને ઘટ્ટ કેફે ફ્રોથ',
        },
        'spec-4': {
          name: 'આદુ એલચી સ્પેશિયલ ચા',
          originNote: 'આસામ સેકન્ડ ફ્લશ · કાઉન્ટર પર તાજી ઉકાળેલી',
          tastingNotes: 'તાજું આદુ, એલચી અને મનમોહક સ્વાદ',
        },
      },
    },
    gallery: {
      eyebrow: '04. વાસ્તવિક જગ્યા અને ફૂડ ગેલેરી',
      headline: "AD's Cafe, બોપલની ઝલક",
      subtitle:
        'અમારું સાંજનું કોર્ટયાર્ડ, ગાર્ડન હીંચકા, સ્વચ્છ કિચન અને વાનગીઓ જુઓ · મોટો ફોટો જોવા ક્લિક કરો.',
      allLabel: (count) => `બધા (${count})`,
      categories: {
        'Ambience & Turf': 'માહોલ અને ટર્ફ',
        'Kitchen & Counter': 'કિચન અને કાઉન્ટર',
        'Food & Menu': 'ભોજન અને મેનુ',
      },
      items: {
        'gal-storefront': {
          title: "AD's Cafe પ્રવેશદ્વાર અને રોમન ક્લોક",
          caption:
            'અનંત યુનિવર્સિટી રોડ પર એડિસન બલ્બ અને રોશનીથી ઝળહળતો અમારો સાંજનો નજારો.',
        },
        'gal-pavilion': {
          title: 'સાંજનું ડાઇનિંગ પેવેલિયન',
          caption:
            'મિત્રો સાથે આરામથી બેસવા માટે વોર્મ લાઇટ્સ નીચે છાંયડાવાળા લાકડાના ટેબલ્સ.',
        },
        'gal-swings': {
          title: 'સાંજના ગાર્ડન હીંચકા',
          caption:
            'લીલા ઘાસના મેદાન અને સ્ટ્રિંગ લાઇટ્સ સાથે ખુલ્લી હવામાં હીંચકાનો આનંદ.',
        },
        'gal-lawn-sign': {
          title: 'ઓપન-એર કોર્ટયાર્ડ અને સ્વિંગ લાઉન્જ',
          caption:
            "કિચન કાઉન્ટરની બાજુમાં લીલોતરી લોન, ગોળ Ad's સાઇન અને હીંચકા.",
        },
        'gal-monsoon-turf': {
          title: 'ચોમાસાની સાંજ અને બોક્સ-ક્રિકેટ ટર્ફ',
          caption:
            'ફ્લડલાઇટ ક્રિકેટ ટર્ફની બરાબર બાજુમાં—દરેક મેચ પછી ગરમાગરમ ચા અને ફ્રાઈસ.',
        },
        'gal-parking': {
          title: 'વિશાળ કોર્ટયાર્ડ અને પાર્કિંગ',
          caption:
            'ટુ-વ્હીલર અને કાર માટે બહાર વિશાળ, સુરક્ષિત અને પ્રકાશિત પાર્કિંગ સુવિધા.',
        },
        'gal-kitchen': {
          title: 'સ્વચ્છ ઓપન કિચન',
          caption:
            'સ્ટેનલેસ-સ્ટીલ કાઉન્ટર, સેન્ડવિચ ગ્રિલર, OTG ઓવન અને વ્યવસ્થિત કિચન.',
        },
        'gal-chai': {
          title: 'તાજી ચા કાઉન્ટર',
          caption:
            'આખો દિવસ ફ્રન્ટ બાર પર ગરમાગરમ ચા અને ટેકઅવે કપ તૈયાર રહે છે.',
        },
        'gal-printed-menu': {
          title: 'હાઉસ મેનુ ફેવરિટ્સ',
          caption:
            'ક્રિસ્પી બર્ગર, પેરી-પેરી ફ્રાઈસ, પિઝા, ક્લબ સેન્ડવિચ, મસાલા મેગી અને થીક શેક્સ.',
        },
        'gal-feast': {
          title: 'સાંજનું સ્વાદિષ્ટ ટેબલ',
          caption:
            'કુલ્લડ મસાલા ચા અને કોલ્ડ કોફીથી લઈને વુડ-ફાયર્ડ પિઝા અને બ્રાઉની સુધી.',
        },
      },
      lightbox: {
        close: 'ફોટો વ્યૂઅર બંધ કરો',
        previous: 'પાછલો ફોટો',
        next: 'આગળનો ફોટો',
        prevMobile: 'પાછળ',
        nextMobile: 'આગળ',
      },
    },
    reviews: {
      eyebrow: '05. ગ્રાહકોના અભિપ્રાય',
      headline: '49 રિવ્યુમાં 4.4 / 5 રેટિંગ',
      subtitle:
        'બોપલ અને ગોધાવીના વિદ્યાર્થીઓ, ડિઝાઇનર્સ અને પરિવારોના અનુભવો.',
      topics: {
        All: 'બધા',
        'Coffee & Chai': 'કોફી અને ચા',
        Food: 'ભોજન',
        Ambience: 'માહોલ',
      },
      items: {
        'rev-1': {
          context: 'આર્કિટેક્ચર વિદ્યાર્થી · અનંત યુનિવર્સિટી રોડ',
          comment:
            'સ્ટુડિયો પછી અમારી ફેવરિટ જગ્યા. આઇસ્ડ હેઝલનટ કોલ્ડ બ્રુ અને ₹30 ની સ્પેશિયલ ચાની ક્વોલિટી અદ્ભુત છે—બોપલ પાસે ₹1–200 માં શ્રેષ્ઠ હેંગઆઉટ.',
        },
        'rev-2': {
          context: 'સાઉથ બોપલ નિવાસી · વીકએન્ડ ડાઇન-ઇન',
          comment:
            'ક્લબ સેન્ડવિચ, તડકા મેગી અને ગોલ્ડન ફ્રાઈસ હંમેશા ગરમાગરમ અને ક્રિસ્પી આવે છે. કિચન ખૂબ જ સ્વચ્છ છે અને ટેકઅવે પેકિંગ પણ ઝડપી છે.',
        },
        'rev-3': {
          context: 'પ્રોડક્ટ ડિઝાઇનર · બોક્સ ક્રિકેટ રેગ્યુલર',
          comment:
            'ખુલ્લી હવાના ગાર્ડન હીંચકા અને વોર્મ લાઇટિંગ ખૂબ ગમ્યા—ખાસ કરીને ટર્ફ ક્રિકેટ મેચ પછી કે ચોમાસાની સાંજે. પાર્કિંગ પણ સરળ છે.',
        },
        'rev-4': {
          context: 'ગોધાવી નિવાસી · સાંજનું ટેકઅવે',
          comment:
            "ટેકઅવે માટે બેલ્જિયન ચોકલેટ વોફલ અને AD's કોલ્ડ કોફી ઓર્ડર કરી હતી—વોફલ એકદમ ક્રિસ્પી રહ્યું અને સ્ટાફ ખૂબ વિનમ્ર છે.",
        },
      },
    },
    location: {
      eyebrow: "06. AD's Cafe ની મુલાકાત લો",
      headline: 'અનંત યુનિવર્સિટી રોડ પર અમારું સ્થળ',
      subtitle:
        'બોપલ, ગોધાવીમાં અનંત નેશનલ યુનિવર્સિટી કેમ્પસથી થોડા જ ડગલાં દૂર, ટુ-વ્હીલર અને કાર માટે વિશાળ પાર્કિંગ સાથે.',
      addressLabel: 'સરનામું',
      addressValue:
        'અનંત યુનિવર્સિટી રોડ, બોપલ, ગોધાવી, અમદાવાદ, ગુજરાત 382115, ભારત',
      hoursLabel: 'ખુલવાનો સમય',
      hoursRows: ['સોમવાર – શુક્રવાર', 'શનિવાર – રવિવાર'],
      phoneLabel: 'ફોન અને સેવાઓ',
      serviceSummary: 'ડાઇન-ઇન અને ટેકઅવે · ₹1–200 પ્રતિ વ્યક્તિ',
      whatsappBtn: 'WhatsApp કરો',
      directionsBtn: 'દિશાઓ મેળવો',
      mapPreparing: 'નકશો તૈયાર થઈ રહ્યો છે...',
      mapLoading: 'ઇન્ટરેક્ટિવ નકશો લોડ થઈ રહ્યો છે...',
      mapLocating: "અનંત યુનિવર્સિટી રોડ પર AD's Cafe શોધાઈ રહ્યું છે...",
      mapUnavailable: 'ઇન્ટરેક્ટિવ નકશો હાલમાં ઉપલબ્ધ નથી.',
      mapFallbackMsg: 'સીધું Google Maps માં રસ્તો જુઓ.',
      openGoogleMaps: 'Google Maps ખોલો',
    },
    drawer: {
      title: 'તમારો ઓર્ડર કસ્ટમાઇઝ કરો',
      subtitle: 'ડાઇન-ઇન, ટેકઅવે અને ગ્રુપ ટર્ફ ઓર્ડર · 10–15 મિનિટમાં તૈયાર',
      closeAria: 'ઓર્ડર બેગ બંધ કરો',
      modes: {
        Takeaway: 'ટેકઅવે',
        'Dine-in': 'ડાઇન-ઇન',
        Group: 'ગ્રુપ / ટર્ફ',
      },
      arrivalLabel: 'પહોંચવાનો સમય',
      arrivalOptions: {
        'In 15 mins': '15 મિનિટમાં',
        'In 30 mins': '30 મિનિટમાં',
        'In 1 hour': '1 કલાકમાં',
        'Evening (7–9 PM)': 'સાંજે (7–9 વાગ્યે)',
      },
      guestsLabel: 'મહેમાનોની સંખ્યા',
      guestOptions: {
        '2': '2 મહેમાન',
        '4': '4 મહેમાન',
        '6': '6 મહેમાન',
        '8+': '8+ ગ્રુપ',
      },
      takeawayNote: 'કાઉન્ટર પર સુરક્ષિત ટેકઅવે પેકિંગ તૈયાર',
      emptyTitle: 'તમારી ઓર્ડર બેગ ખાલી છે',
      emptyBody:
        'મેનુમાંથી સ્પેશિયલ કોફી, ચા, મેગી, સેન્ડવિચ અથવા વોફલ ઉમેરો, અથવા WhatsApp દ્વારા સીધું ટેબલ બુક કરો.',
      selectedCount: (count) => `${count} આઇટમ પસંદ કરી છે`,
      clearAll: 'બધું સાફ કરો',
      each: 'પ્રતિ નંગ',
      preferenceLabel: 'પસંદગી:',
      prepOptions: {
        Standard: 'સામાન્ય',
        'Less Sugar': 'ઓછી ખાંડ',
        'Extra Spicy': 'વધુ તીખું',
        'Jain Prep': 'જૈન તૈયારી',
      },
      nameLabel: 'તમારું નામ (વૈકલ્પિક)',
      namePlaceholder: 'દા.ત. આરવ પટેલ',
      notesLabel: 'ખાસ સૂચના',
      notesPlaceholder: 'દા.ત. એક્સ્ટ્રા ચીઝ ડીપ, ગાર્ડન હીંચકાની સીટ',
      subtotalLabel: 'અંદાજિત કુલ રકમ',
      sendWhatsapp: (modeLabel) => `WhatsApp પર ${modeLabel} વિનંતી મોકલો`,
      callLabel: 'કોલ કરો',
    },
    footer: {
      exploreHeading: 'એક્સપ્લોર કરો',
      quickContactHeading: 'ઝડપી સંપર્ક',
      hoursNote: 'સોમવાર – રવિવાર ખુલ્લું · સવારે 9:00 – રાત્રે 11:00',
      whatsappLink: 'WhatsApp પર મેસેજ કરો',
      directionsLink: 'Google Maps પર રસ્તો જુઓ',
      copyright: (year) => `© ${year} AD's Cafe, અમદાવાદ. બધા હક્કો સુરક્ષિત.`,
      areaLine: 'અનંત યુનિવર્સિટી રોડ, બોપલ, ગોધાવી, ગુજરાત 382115',
      reviewsLabel: 'ગ્રાહક રિવ્યુ',
    },
  },

  hi: {
    documentTitle: "AD's Cafe — स्पेशियलिटी कॉफी और किचन, अहमदाबाद",
    nav: {
      atmosphere: 'माहौल',
      menu: 'मेन्यू',
      beverages: 'पेय',
      gallery: 'गैलरी',
      visitUs: 'पता और समय',
      orderBag: (count) => `ऑर्डर बैग (${count})`,
      orderTakeaway: 'टेकअवे ऑर्डर',
      orderShort: 'ऑर्डर',
      languageLabel: 'भाषा चुनें',
      openMenu: 'नेविगेशन मेन्यू खोलें',
      closeMenu: 'नेविगेशन मेन्यू बंद करें',
      backToTop: 'ऊपर जाएं',
      readingProgress: 'पठन प्रगति',
    },
    hero: {
      locationKicker: 'अनंत यूनिवर्सिटी रोड · बोपल, गोधावी · अहमदाबाद',
      headline: 'गर्मजोशी भरी शाम, स्पेशियलिटी कॉफी और ताज़ा किचन स्वाद',
      subcopy:
        'बोपल में सुनहरी स्ट्रिंग लाइट्स और खुले गार्डन झूलों के बीच—धीमी ब्रू की गई कोल्ड कॉफी, गरमागरम अदरक-इलायची चाय, क्रिस्पी क्लब सैंडविच, थिन-क्रस्ट पिज़्ज़ा और बेल्जियन वॉफल्स का आनंद लें ₹1–200 प्रति व्यक्ति में।',
      exploreMenu: 'मेन्यू देखें',
      whatsappOrder: 'WhatsApp ऑर्डर',
      directions: 'दिशा-निर्देश',
      serviceLine: 'डाइन-इन कोर्टयार्ड और टेकअवे काउंटर',
      hoursLine: 'प्रतिदिन खुला: सुबह 9:00 – रात 11:00',
      photoTitle: 'अनंत यूनिवर्सिटी रोड पर शाम की रोशनी',
      photoSubtitle: 'ओपन-एयर कोर्टयार्ड · गार्डन झूले · ताज़ा किचन',
      kpiRatingLabel: 'ग्राहक रेटिंग',
      kpiRatingSub: (count) => `${count} समीक्षाओं पर आधारित`,
      kpiPricingLabel: 'बजट और कीमत',
      kpiPricingSub: 'प्रति व्यक्ति औसत खर्च',
      kpiServiceLabel: 'उपलब्ध सेवाएं',
      kpiServiceValue: 'डाइन-इन और टेकअवे',
      kpiServiceSub: 'कोर्टयार्ड बैठने की व्यवस्था व पिकअप',
      kpiLocationLabel: 'लोकेशन',
      kpiLocationValue: 'बोपल · गोधावी',
      kpiLocationSub: 'अनंत यूनिवर्सिटी रोड, 382115',
    },
    about: {
      eyebrow: '01. हमारा माहौल और किचन',
      headline: 'सुकून भरी शाम, गार्डन झूले और ऑर्डर पर ताज़ा पकवान',
      p1: "बोपल-गोधावी में अनंत यूनिवर्सिटी रोड पर स्थित AD's Cafe एक सुकून भरा नेबरहुड डाइनिंग लाउंज है—जहाँ वार्म एडिसन लाइट्स, छायादार लकड़ी की मेज़ें, बॉक्स-क्रिकेट टर्फ के ठीक बगल में खुले गार्डन झूले और विशाल पार्किंग उपलब्ध है।",
      p2: 'हमारे स्वच्छ स्टेनलेस-स्टील किचन में हर व्यंजन ताज़ा तैयार होता है: ₹30 की अदरक-इलायची चाय और हेज़लनट कोल्ड ब्रू से लेकर मसाला तड़का मैगी, क्रिस्पी क्लब सैंडविच, थिन-क्रस्ट पिज़्ज़ा और डार्क चॉकलेट वॉफल्स—सब कुछ ₹1–200 प्रति व्यक्ति के भीतर।',
      pavilionCaption: 'कवर्ड वुडन पवेलियन और खुले लॉन झूले',
      kitchenCaption: 'स्वच्छ ओपन किचन · ऑर्डर पर ताज़ा तैयारी',
      pillars: [
        {
          title: 'सुंदर कोर्टयार्ड',
          body: 'दोस्तों के साथ लंबी बातचीत के लिए गार्डन झूले, आरामदायक बैठने की जगह और सुनहरी रोशनी।',
        },
        {
          title: 'हाइजीनिक किचन',
          body: 'साफ़ ग्रेनाइट काउंटर, अलग सैंडविच ग्रिलर और OTG बेकिंग—सीधे गरमागरम आपकी टेबल पर।',
        },
        {
          title: 'डाइन-इन और टेकअवे',
          body: 'बाहर टू-व्हीलर और कार के लिए बड़ा कोर्टयार्ड पार्किंग, साथ ही सुरक्षित टेकअवे पैकिंग।',
        },
      ],
    },
    menu: {
      eyebrow: '02. डाइनिंग मेन्यू',
      headline: 'सिग्नेचर डिशेज़ और कैफे क्लासिक्स',
      subtitle:
        '100% शुद्ध शाकाहारी किचन · डाइन-इन और टेकअवे के लिए ताज़ा तैयार · सभी व्यंजन ₹30 से ₹185 के बीच।',
      viewBag: (count) => `ऑर्डर बैग देखें (${count})`,
      serviceLabel: 'डाइन-इन · टेकअवे',
      addToBag: 'बैग में जोड़ें',
      addShort: 'जोड़ें',
      added: 'जुड़ गया',
      showcaseEyebrow: 'हाउस क्लासिक्स · किचन की खास पेशकश',
      showcaseHeadline: 'कैंपस और बोपल के पसंदीदा स्वाद — गरमागरम तैयार',
      showcaseBody:
        'गरमागरम वेजिटेबल तड़का मैगी, क्रिस्पी पंजाबी समोसे और ट्रिपल-डेकर क्लब सैंडविच से लेकर गोल्डन फ्राइज़, वेज चीज़ बर्गर, थिन-क्रस्ट पिज़्ज़ा और ओरियो शेक—नीचे कीमत या नाम से तुरंत खोजें।',
      showcaseTags: [
        'ताज़ा ग्रिल्ड सैंडविच',
        'ओवन-बेक्ड थिन क्रस्ट पिज़्ज़ा',
        'थिक शेक्स और कूलर्स',
      ],
      searchPlaceholder: 'चाय, कोल्ड ब्रू, मैगी, फ्राइज़, वॉफल खोजें...',
      searchAria: 'मेन्यू आइटम खोजें',
      clearSearch: 'खोज साफ़ करें',
      priceFilters: {
        all: 'सभी ₹1–200',
        under100: '₹100 से कम',
        range100to200: '₹100–200',
      },
      categories: {
        All: 'सभी',
        'Coffee & Chai': 'कॉफी और चाय',
        'Coolers & Shakes': 'कूलर्स और शेक्स',
        'Toasts & Burgers': 'टोस्ट और बर्गर',
        'Pizza, Maggi & Fries': 'पिज़्ज़ा, मैगी और फ्राइज़',
        'Waffles & Desserts': 'वॉफल्स और डेज़र्ट',
      },
      emptyTitle: 'कोई डिश नहीं मिली',
      emptySubtitle: 'कृपया खोज शब्द बदलें या कीमत फ़िल्टर रीसेट करें।',
      resetFilters: 'फ़िल्टर रीसेट करें',
      items: {
        'hazelnut-cold-brew': {
          name: 'आइस्ड हेज़लनट कोल्ड ब्रू',
          description:
            '18 घंटे स्लो-स्टीप्ड अरेबिका कोल्ड ब्रू, ठंडे दूध और रोस्टेड हेज़लनट फ्लेवर के साथ।',
          tag: 'सिग्नेचर',
        },
        'herb-paneer-toastie': {
          name: 'हर्ब पनीर और चेडर टोस्टी',
          description:
            'ओरिगैनो मलाई पनीर, पिघले चेडर चीज़ और मसालेदार पोटैटो वेजेज़ के साथ क्रिस्पी बटर टोस्ट।',
          tag: 'शेफ की पसंद',
        },
        'belgian-hazelnut-waffle': {
          name: 'डार्क चॉकलेट और हेज़लनट बेल्जियन वॉफल',
          description:
            'गर्म डार्क कोको गनाश, भुने हेज़लनट्स और वैनिला आइसक्रीम स्कूप के साथ सुनहरा क्रिस्पी वॉफल।',
          tag: 'बेस्टसेलर',
        },
        'kulhad-masala-chai': {
          name: 'अदरक इलायची स्पेशल चाय',
          description:
            'ताज़ा कुटी अदरक, हरी इलायची और असम चाय की पत्तियों से धीमी आंच पर बनी गरमागरम चाय।',
          tag: 'कैंपस फेवरेट',
        },
        'classic-cappuccino': {
          name: 'वेलवेट लाटे और कैपुचीनो',
          description:
            'सिल्की माइक्रो-फोम लाटे आर्ट के साथ 100% चिकमगलूर सिंगल-एस्टेट एस्प्रेसो।',
        },
        'saffron-cortado': {
          name: 'केसर इलायची कॉर्टाडो',
          description:
            'डबल रिस्ट्रेटो के साथ टेक्सचर्ड दूध, हरी इलायची और कश्मीरी केसर का अनूठा स्वाद।',
          tag: 'हाउस क्राफ्ट',
        },
        'signature-frappe': {
          name: "AD's सिग्नेचर कोल्ड कॉफी",
          description:
            'वैनिला क्रीम, डार्क चॉकलेट और क्रश्ड आइस के साथ व्हीप्ड डबल-शॉट एस्प्रेसो।',
          tag: 'बेस्टसेलर',
        },
        'choco-oreo-shake': {
          name: 'लोडेड ओरियो और बेल्जियन चोको शेक',
          description:
            'डार्क कोको, क्रश्ड चॉकलेट कुकीज़ और व्हीप्ड क्रीम से बना गाढ़ा मिल्कशेक।',
        },
        'fresh-fruit-juice': {
          name: 'फ्रेश सीज़नल फ्रूट कूलर',
          description:
            'पुदीने के साथ ठंडा परोसा जाने वाला ताज़ा आम, संतरा या मिक्स्ड बेरी कूलर।',
        },
        'classic-veg-burger': {
          name: "AD's क्रिस्पी वेज चीज़ बर्गर",
          description:
            'टोस्टेड तिल ब्रियोश बन में क्रिस्पी हर्ब पैटी, चेडर स्लाइस, ताज़ा टमाटर और लेट्यूस।',
          tag: 'लोकप्रिय',
        },
        'triple-club-sandwich': {
          name: 'ट्रिपल-डेकर कैफे क्लब सैंडविच',
          description:
            'कोलस्लॉ, खीरा, टमाटर, पुदीना चटनी और चीज़ से भरपूर तीन-परत टोस्टेड सैंडविच।',
        },
        'crispy-samosa-plate': {
          name: 'क्रिस्पी पंजाबी समोसा और चटनी (2 पीस)',
          description:
            'भुने जीरे के आलू और हरे मटर से भरे सुनहरे समोसे, केचप और पुदीना चटनी के साथ।',
        },
        'margherita-flatbread': {
          name: 'गार्डन वेज और ऑलिव थिन-क्रस्ट पिज़्ज़ा',
          description:
            'ऑलिव्स, शिमला मिर्च, टमाटर और मोज़ेरेला चीज़ से सजा ओवन-बेक्ड 8-इंच क्रिस्पी पिज़्ज़ा।',
          tag: 'डाइन-इन हिट',
        },
        'masala-tadke-maggi': {
          name: 'वेजिटेबल तड़का मसाला मैगी',
          description:
            'प्याज, स्वीट कॉर्न, हरी मिर्च और मक्खन के तड़के के साथ गरमागरम मसाला मैगी।',
          tag: 'बेस्टसेलर',
        },
        'peri-peri-fries': {
          name: 'गोल्डन सॉल्टेड और पेरी-पेरी फ्रेंच फ्राइज़',
          description:
            "हमारे सिग्नेचर AD's Cafe बॉक्स में केचप के साथ परोसी गई क्रिस्पी डबल-फ्राइड फ्राइज़।",
        },
        'sizzling-brownie': {
          name: 'वॉर्म स्किलेट फज ब्राउनी',
          description:
            'भुने बादाम और सिल्की चॉकलेट सॉस के साथ गरमागरम 70% डार्क चॉकलेट वॉलनट ब्राउनी।',
        },
        'cinnamon-butter-bun': {
          name: 'दालचीनी इलायची बटर ब्रियोश बन',
          description:
            'शाम की चाय के साथ परफेक्ट, ब्राउन बटर और दालचीनी-शुगर से सजा मुलायम बेकरी बन।',
        },
      },
    },
    beverages: {
      eyebrow: '03. स्पेशल कॉफी और पेय',
      headline: 'स्लो-स्टीप्ड कोल्ड ब्रू और मसालेदार हाउस चाय',
      subtitle:
        'अहमदाबाद की दोपहर और शाम की गुफ़्तगू के लिए खास—चिकमगलूर एस्प्रेसो के साथ रोस्टेड हेज़लनट, कश्मीरी केसर और ताज़ा अदरक-इलायची चाय का स्वाद।',
      tastingPrefix: 'स्वाद नोट्स:',
      serving: { Hot: 'गर्म', Iced: 'ठंडा' },
      bottomNote:
        'ऑर्डर बैग में आप अपनी पसंद के अनुसार कम चीनी या तीखापन चुन सकते हैं।',
      browseAll: (count) => `सभी ${count} मेन्यू आइटम देखें`,
      spotlights: {
        'spec-1': {
          name: 'आइस्ड हेज़लनट कोल्ड ब्रू',
          originNote: 'चिकमगलूर अरेबिका · 18-घंटे स्टीप',
          tastingNotes: 'रोस्टेड हेज़लनट, डार्क कैरामेल, मखमली स्वाद',
        },
        'spec-2': {
          name: 'केसर इलायची कॉर्टाडो',
          originNote: 'डबल रिस्ट्रेटो · कश्मीरी केसर',
          tastingNotes: 'हरी इलायची, केसर की खुशबू, सिल्की क्रीमा',
        },
        'spec-3': {
          name: "AD's सिग्नेचर कोल्ड कॉफी",
          originNote: 'हाउस एस्प्रेसो ब्लेंड · चिल्ड क्रीम',
          tastingNotes: 'कोको निब्स, वैनिला बीन, गाढ़ा कैफे फ्रोथ',
        },
        'spec-4': {
          name: 'अदरक इलायची स्पेशल चाय',
          originNote: 'असम सेकंड फ्लश · काउंटर पर ताज़ा बनी',
          tastingNotes: 'ताज़ी कुटी अदरक, इलायची और सुकून भरा स्वाद',
        },
      },
    },
    gallery: {
      eyebrow: '04. वास्तविक जगह और फूड गैलरी',
      headline: "AD's Cafe, बोपल की झलक",
      subtitle:
        'हमारा शाम का कोर्टयार्ड, गार्डन झूले, स्वच्छ किचन और ताज़ा व्यंजन देखें · बड़ा देखने के लिए फ़ोटो पर क्लिक करें।',
      allLabel: (count) => `सभी (${count})`,
      categories: {
        'Ambience & Turf': 'माहौल और टर्फ',
        'Kitchen & Counter': 'किचन और काउंटर',
        'Food & Menu': 'भोजन और मेन्यू',
      },
      items: {
        'gal-storefront': {
          title: "AD's Cafe मुख्य द्वार और रोमन घड़ी",
          caption:
            'अनंत यूनिवर्सिटी रोड पर एडिसन लाइट्स और रोशनी से सजा हमारा शाम का लैंडमार्क।',
        },
        'gal-pavilion': {
          title: 'शाम का डाइनिंग पवेलियन',
          caption:
            'दोस्तों के साथ सुकून से बैठने के लिए वार्म लाइट्स के नीचे छायादार लकड़ी की मेज़ें।',
        },
        'gal-swings': {
          title: 'गोधूलि गार्डन झूले',
          caption:
            'हरे लॉन और स्ट्रिंग लाइट्स के साथ खुली हवा में झूलों का आनंद।',
        },
        'gal-lawn-sign': {
          title: 'ओपन-एयर कोर्टयार्ड और स्विंग लाउंज',
          caption:
            "किचन काउंटर के पास हरा-भरा लॉन, रोशन Ad's साइन बोर्ड और आरामदायक झूले।",
        },
        'gal-monsoon-turf': {
          title: 'मानसून की शाम और बॉक्स-क्रिकेट टर्फ',
          caption:
            'फ्लडलाइट क्रिकेट टर्फ के ठीक बगल में—हर मैच के बाद गरमागरम चाय और क्रिस्पी फ्राइज़।',
        },
        'gal-parking': {
          title: 'विशाल कोर्टयार्ड और पार्किंग',
          caption:
            'टू-व्हीलर और कारों के लिए बाहर रोशनी से भरा बड़ा और सुविधाजनक पार्किंग क्षेत्र।',
        },
        'gal-kitchen': {
          title: 'स्वच्छ ओपन किचन',
          caption:
            'स्टेनलेस-स्टील प्रेप काउंटर, अलग सैंडविच ग्रिलर, OTG ओवन और सुव्यवस्थित पैंट्री।',
        },
        'gal-chai': {
          title: 'ताज़ा चाय काउंटर',
          caption:
            'फ्रंट बार पर पूरे दिन गरमागरम चाय और टेकअवे कप तुरंत तैयार रहते हैं।',
        },
        'gal-printed-menu': {
          title: 'हाउस मेन्यू फेवरेट्स',
          caption:
            'क्रिस्पी बर्गर, पेरी-पेरी फ्राइज़, पिज़्ज़ा, क्लब सैंडविच, मसाला मैगी और थिक शेक्स।',
        },
        'gal-feast': {
          title: 'शाम की स्वादिष्ट मेज़',
          caption:
            'कुल्हड़ मसाला चाय और कोल्ड कॉफी से लेकर वुड-फायर्ड पिज़्ज़ा और गर्म ब्राउनी तक।',
        },
      },
      lightbox: {
        close: 'फ़ोटो व्यूअर बंद करें',
        previous: 'पिछली फ़ोटो',
        next: 'अगली फ़ोटो',
        prevMobile: 'पिछला',
        nextMobile: 'अगला',
      },
    },
    reviews: {
      eyebrow: '05. ग्राहकों की राय',
      headline: '49 समीक्षाओं में 4.4 / 5 रेटिंग',
      subtitle:
        'बोपल और गोधावी के छात्रों, डिज़ाइनरों और परिवारों के अनुभव।',
      topics: {
        All: 'सभी',
        'Coffee & Chai': 'कॉफी और चाय',
        Food: 'भोजन',
        Ambience: 'माहौल',
      },
      items: {
        'rev-1': {
          context: 'आर्किटेक्चर छात्र · अनंत यूनिवर्सिटी रोड',
          comment:
            'स्टूडियो क्रिटिक के बाद हमारी पसंदीदा जगह। आइस्ड हेज़लनट कोल्ड ब्रू और ₹30 की स्पेशल चाय लाजवाब है—बोपल के पास ₹1–200 में सबसे बेहतरीन अड्डा।',
        },
        'rev-2': {
          context: 'साउथ बोपल निवासी · वीकेंड डाइन-इन',
          comment:
            'क्लब सैंडविच, तड़का मैगी और गोल्डन फ्राइज़ हर बार गरमागरम और क्रिस्पी मिलते हैं। किचन बेहद साफ़ है और टेकअवे पैकिंग भी तेज़ है।',
        },
        'rev-3': {
          context: 'प्रोडक्ट डिज़ाइनर · बॉक्स क्रिकेट रेगुलर',
          comment:
            'खुली हवा के गार्डन झूले और वार्म लाइट्स बहुत पसंद आए—खासतौर पर टर्फ क्रिकेट मैच के बाद या बारिश की शाम को। पार्किंग भी आसान है।',
        },
        'rev-4': {
          context: 'गोधावी निवासी · शाम का टेकअवे',
          comment:
            "टेकअवे के लिए बेल्जियन चॉकलेट वॉफल और AD's कोल्ड कॉफी ऑर्डर की थी—वॉफल क्रिस्पी रहा और स्टाफ का व्यवहार बेहद मिलनसार है।",
        },
      },
    },
    location: {
      eyebrow: "06. AD's Cafe पर आएं",
      headline: 'अनंत यूनिवर्सिटी रोड पर हमारा पता',
      subtitle:
        'बोपल, गोधावी में अनंत नेशनल यूनिवर्सिटी कैंपस से कुछ ही कदम दूर, टू-व्हीलर और कारों के लिए खुली पार्किंग के साथ।',
      addressLabel: 'पता',
      addressValue:
        'अनंत यूनिवर्सिटी रोड, बोपल, गोधावी, अहमदाबाद, गुजरात 382115, भारत',
      hoursLabel: 'खुलने का समय',
      hoursRows: ['सोमवार – शुक्रवार', 'शनिवार – रविवार'],
      phoneLabel: 'फ़ोन और सेवाएं',
      serviceSummary: 'डाइन-इन और टेकअवे · ₹1–200 प्रति व्यक्ति',
      whatsappBtn: 'WhatsApp करें',
      directionsBtn: 'रास्ता देखें',
      mapPreparing: 'मैप तैयार हो रहा है...',
      mapLoading: 'इंटरैक्टिव मैप लोड हो रहा है...',
      mapLocating: "अनंत यूनिवर्सिटी रोड पर AD's Cafe खोजा जा रहा है...",
      mapUnavailable: 'इंटरैक्टिव मैप अभी उपलब्ध नहीं है।',
      mapFallbackMsg: 'सीधे Google Maps में दिशा-निर्देश खोलें।',
      openGoogleMaps: 'Google Maps खोलें',
    },
    drawer: {
      title: 'अपना ऑर्डर कस्टमाइज़ करें',
      subtitle: 'डाइन-इन, टेकअवे और ग्रुप टर्फ ऑर्डर · 10–15 मिनट में तैयार',
      closeAria: 'ऑर्डर बैग बंद करें',
      modes: {
        Takeaway: 'टेकअवे',
        'Dine-in': 'डाइन-इन',
        Group: 'ग्रुप / टर्फ',
      },
      arrivalLabel: 'पहुंचने का समय',
      arrivalOptions: {
        'In 15 mins': '15 मिनट में',
        'In 30 mins': '30 मिनट में',
        'In 1 hour': '1 घंटे में',
        'Evening (7–9 PM)': 'शाम (7–9 बजे)',
      },
      guestsLabel: 'मेहमानों की संख्या',
      guestOptions: {
        '2': '2 मेहमान',
        '4': '4 मेहमान',
        '6': '6 मेहमान',
        '8+': '8+ ग्रुप',
      },
      takeawayNote: 'काउंटर पर सुरक्षित टेकअवे पैकिंग तैयार',
      emptyTitle: 'आपका ऑर्डर बैग खाली है',
      emptyBody:
        'मेन्यू से स्पेशल कॉफी, चाय, मैगी, सैंडविच या वॉफल जोड़ें, या WhatsApp के ज़रिए सीधे टेबल बुक करें।',
      selectedCount: (count) => `${count} आइटम चुने गए`,
      clearAll: 'सभी हटाएं',
      each: 'प्रति पीस',
      preferenceLabel: 'पसंद:',
      prepOptions: {
        Standard: 'सामान्य',
        'Less Sugar': 'कम चीनी',
        'Extra Spicy': 'ज्यादा तीखा',
        'Jain Prep': 'जैन तैयारी',
      },
      nameLabel: 'आपका नाम (वैकल्पिक)',
      namePlaceholder: 'उदा. आरव पटेल',
      notesLabel: 'विशेष कुकिंग निर्देश',
      notesPlaceholder: 'उदा. एक्स्ट्रा चीज़ डिप, गार्डन झूले वाली सीट',
      subtotalLabel: 'अनुमानित कुल राशि',
      sendWhatsapp: (modeLabel) => `WhatsApp पर ${modeLabel} अनुरोध भेजें`,
      callLabel: 'कॉल करें',
    },
    footer: {
      exploreHeading: 'एक्सप्लोर करें',
      quickContactHeading: 'त्वरित संपर्क',
      hoursNote: 'सोमवार – रविवार खुला · सुबह 9:00 – रात 11:00',
      whatsappLink: 'WhatsApp पर संदेश भेजें',
      directionsLink: 'Google Maps पर रास्ता देखें',
      copyright: (year) => `© ${year} AD's Cafe, अहमदाबाद। सर्वाधिकार सुरक्षित।`,
      areaLine: 'अनंत यूनिवर्सिटी रोड, बोपल, गोधावी, गुजरात 382115',
      reviewsLabel: 'ग्राहक समीक्षाएं',
    },
  },
};
