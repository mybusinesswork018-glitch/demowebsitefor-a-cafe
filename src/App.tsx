import { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Plus,
  ShoppingBag,
  Star,
} from 'lucide-react';
import {
  CAFE_IMAGES,
  CAFE_INFO,
  CUSTOMER_REVIEWS,
  GALLERY_ITEMS,
  MENU_CATEGORIES,
  MENU_ITEMS,
  MenuItem,
  SPECIAL_BEVERAGES,
} from './data/cafeData';
import { Navbar } from './components/Navbar';
import { ResilientImage } from './components/ResilientImage';
import { BagLine, TakeawayDrawer } from './components/TakeawayDrawer';
import { GalleryLightbox } from './components/GalleryLightbox';
import { LocationMap } from './components/LocationMap';

const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function App() {
  const [quotaExceeded, setQuotaExceeded] = useState(false);
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof MENU_CATEGORIES)[number]>('All');
  const [reviewTopic, setReviewTopic] = useState<
    'All' | 'Coffee & Chai' | 'Food' | 'Ambience'
  >('All');
  const [bag, setBag] = useState<BagLine[]>([]);
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [justAddedId, setJustAddedId] = useState<string | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Listen for Google Maps Platform Demo Key quota events
  useEffect(() => {
    const onQuotaExceeded = () => setQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () =>
      window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }, []);

  const totalBagCount = useMemo(
    () => bag.reduce((sum, line) => sum + line.quantity, 0),
    [bag]
  );

  const featuredMenuItems = useMemo(
    () => MENU_ITEMS.filter((item) => item.featured),
    []
  );

  const filteredMenuItems = useMemo(() => {
    if (selectedCategory === 'All') return MENU_ITEMS;
    return MENU_ITEMS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const filteredReviews = useMemo(() => {
    if (reviewTopic === 'All') return CUSTOMER_REVIEWS;
    return CUSTOMER_REVIEWS.filter((r) => r.topic === reviewTopic);
  }, [reviewTopic]);

  const addToBag = (item: MenuItem) => {
    setBag((prev) => {
      const existing = prev.find((line) => line.item.id === item.id);
      if (existing) {
        return prev.map((line) =>
          line.item.id === item.id
            ? { ...line, quantity: line.quantity + 1 }
            : line
        );
      }
      return [...prev, { item, quantity: 1 }];
    });
    setJustAddedId(item.id);
    window.setTimeout(() => {
      setJustAddedId((curr) => (curr === item.id ? null : curr));
    }, 1200);
  };

  const updateBagQty = (id: string, delta: number) => {
    setBag((prev) =>
      prev
        .map((line) =>
          line.item.id === id
            ? { ...line, quantity: line.quantity + delta }
            : line
        )
        .filter((line) => line.quantity > 0)
    );
  };

  const removeBagItem = (id: string) => {
    setBag((prev) => prev.filter((line) => line.item.id !== id));
  };

  const handleAddSpotlight = (name: string) => {
    const matched = MENU_ITEMS.find((m) => m.name === name);
    if (matched) {
      addToBag(matched);
    }
  };

  return (
    <div id="top" className="min-h-screen bg-[#F8F8F6] text-[#161514]">
      {/* Google Maps Platform Demo Key Quota Banner */}
      {quotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      {/* Top Navigation */}
      <Navbar bagCount={totalBagCount} onOpenBag={() => setIsBagOpen(true)} />

      <main>
        {/* 1. PREMIUM HERO SECTION */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-8 pb-14 lg:pt-12 lg:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            {/* Left Content Column */}
            <div className="lg:col-span-6 flex flex-col justify-between py-2 lg:py-4">
              <div>
                <p className="text-xs sm:text-sm font-medium tracking-wide text-[#5C5852]">
                  Anant University Road · Bopal, Godhavi · Ahmedabad
                </p>

                <h1 className="font-serif text-[clamp(2.65rem,4.6vw,4.5rem)] font-semibold leading-[1.04] tracking-tight text-[#161514] mt-5">
                  Specialty Coffee &amp; Honest Kitchen in the Heart of Bopal
                </h1>

                <p className="text-base sm:text-lg text-[#4A4640] leading-relaxed mt-6 max-w-xl">
                  From slow-steeped hazelnut cold brews and steaming earthen
                  kulhad chai to crisp sourdough toasties and Belgian waffles—crafted
                  fresh every day for ₹1–200 per person.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href="#menu"
                    className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium bg-[#1B3B2B] text-[#F8F8F6] rounded-md hover:bg-[#142D20] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1B3B2B]"
                  >
                    <span>Explore Full Menu</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>

                  <a
                    href={CAFE_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-medium border border-[#161514]/20 text-[#161514] rounded-md hover:bg-white transition-colors duration-150 whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="w-4 h-4 text-[#1B3B2B]" />
                    <span>WhatsApp Order</span>
                  </a>

                  <a
                    href={CAFE_INFO.directionsHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-2 py-2 text-sm font-medium text-[#161514] hover:text-[#1B3B2B] underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Directions</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>

              <div className="mt-10 pt-6 border-t border-[#161514]/10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-[#5C5852]">
                <span>Dine-in &amp; Takeaway Available</span>
                <span aria-hidden="true">·</span>
                <span>Open Daily 9:00 AM – 11:00 PM</span>
              </div>
            </div>

            {/* Right Visual Column */}
            <div className="lg:col-span-6">
              <div className="h-[340px] sm:h-[440px] lg:h-full min-h-[420px] rounded-xl overflow-hidden bg-[#EFEFED] border border-[#161514]/10">
                <ResilientImage
                  src={CAFE_IMAGES.hero}
                  alt="Sunlit dining tables, espresso bar, and artisanal plates at AD's Cafe in Bopal, Ahmedabad"
                  fallbackTitle="AD's Cafe Interior"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* 4-Column Summary Strip below Hero Split */}
          <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 border border-[#161514]/10 rounded-xl bg-white divide-y lg:divide-y-0 lg:divide-x divide-[#161514]/10">
            <div className="p-5 sm:p-6">
              <p className="text-xs font-medium text-[#5C5852]">Guest Rating</p>
              <p className="font-serif text-2xl sm:text-3xl font-semibold text-[#161514] mt-1 tabular-nums flex items-center gap-2">
                <span>4.4 / 5</span>
                <Star className="w-5 h-5 fill-[#C59B5F] text-[#C59B5F]" />
              </p>
              <p className="text-xs text-[#5C5852] mt-1 tabular-nums">
                Based on {CAFE_INFO.reviewCount} Google reviews
              </p>
            </div>

            <div className="p-5 sm:p-6">
              <p className="text-xs font-medium text-[#5C5852]">
                Everyday Pricing
              </p>
              <p className="font-serif text-2xl sm:text-3xl font-semibold text-[#161514] mt-1 tabular-nums">
                ₹1–200
              </p>
              <p className="text-xs text-[#5C5852] mt-1">
                Typical spend per person
              </p>
            </div>

            <div className="p-5 sm:p-6">
              <p className="text-xs font-medium text-[#5C5852]">Service Mode</p>
              <p className="font-serif text-2xl sm:text-3xl font-semibold text-[#161514] mt-1">
                Dine-in &amp; Takeaway
              </p>
              <p className="text-xs text-[#5C5852] mt-1">
                Quick counter pickup &amp; table service
              </p>
            </div>

            <div className="p-5 sm:p-6">
              <p className="text-xs font-medium text-[#5C5852]">Neighborhood</p>
              <p className="font-serif text-2xl sm:text-3xl font-semibold text-[#161514] mt-1">
                Bopal · Godhavi
              </p>
              <p className="text-xs text-[#5C5852] mt-1">
                Anant University Road, 382115
              </p>
            </div>
          </div>
        </section>

        {/* 2. ABOUT AD'S CAFE */}
        <section
          id="about"
          className="border-t border-[#161514]/10 bg-white py-16 lg:py-24"
        >
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, ease: EASE_OUT }}
            className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch"
          >
            <div className="lg:col-span-5">
              <div className="h-[420px] lg:h-full min-h-[460px] rounded-xl overflow-hidden bg-[#EFEFED] border border-[#161514]/10">
                <ResilientImage
                  src={CAFE_IMAGES.about}
                  alt="Barista pouring latte art at AD's Cafe espresso counter"
                  fallbackTitle="Craft Espresso Bar"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-center py-2">
              <p className="text-xs font-medium tracking-wide text-[#1B3B2B]">
                01. Our Story &amp; Kitchen Philosophy
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-tight text-[#161514] mt-3">
                A Calm Neighbourhood Table Along Anant University Road
              </h2>

              <div className="mt-6 space-y-4 text-base text-[#4A4640] leading-relaxed max-w-2xl">
                <p>
                  Born on the leafy stretch linking Bopal and Godhavi near Anant
                  National University, AD&apos;s Cafe was built around a simple
                  conviction: thoughtful specialty coffee and freshly griddled
                  cafe food belong to everyday campus and neighbourhood life—not
                  inflated luxury markups.
                </p>
                <p>
                  Whether you stop by at 9 AM for a single-estate V60 pour-over
                  and warm brioche, drop in between design critiques for ₹40
                  adrak kulhad chai, or meet friends after dusk over sourdough
                  toasties and dark chocolate Belgian waffles, every plate stays
                  honest, freshly prepared, and comfortably within ₹1–200 per
                  person.
                </p>
              </div>

              <div className="mt-10 pt-8 border-t border-[#161514]/10 grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div>
                  <h3 className="font-serif text-xl font-semibold text-[#161514]">
                    Small-Batch Roasts
                  </h3>
                  <p className="text-sm text-[#5C5852] mt-1.5 leading-relaxed">
                    100% Chikmagalur Arabica beans ground fresh for espresso,
                    cortados, and 18-hour cold brew.
                  </p>
                </div>
                <div>
                  <h3 className="font-serif text-xl font-semibold text-[#161514]">
                    Made-to-Order Plates
                  </h3>
                  <p className="text-sm text-[#5C5852] mt-1.5 leading-relaxed">
                    Zero pre-heated trays—every toastie, flatbread, and Belgian
                    waffle hits the pass crisp and warm.
                  </p>
                </div>
                <div>
                  <h3 className="font-serif text-xl font-semibold text-[#161514]">
                    Dine-in &amp; Takeaway
                  </h3>
                  <p className="text-sm text-[#5C5852] mt-1.5 leading-relaxed">
                    Unhurried teak seating for study or catch-ups, plus spill-safe
                    takeaway packaging on the go.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* 3. FOOD & DRINKS MENU */}
        <section
          id="menu"
          className="border-t border-[#161514]/10 bg-[#F8F8F6] py-16 lg:py-24"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <p className="text-xs font-medium tracking-wide text-[#1B3B2B]">
                  02. Food &amp; Drinks Menu
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-[#161514] mt-2">
                  Curated Plates &amp; Daily Brews
                </h2>
                <p className="text-sm sm:text-base text-[#4A4640] mt-2 max-w-xl">
                  100% vegetarian kitchen · Freshly prepared for Dine-in &amp;
                  Takeaway · All items priced between ₹40 and ₹190.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setIsBagOpen(true)}
                className="inline-flex items-center gap-2 self-start md:self-auto px-4 py-2.5 text-xs sm:text-sm font-medium border border-[#161514]/20 bg-white text-[#161514] rounded-md hover:border-[#1B3B2B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4 text-[#1B3B2B]" />
                <span>View Order Bag ({totalBagCount})</span>
              </button>
            </div>

            {/* Signature Photo Trio */}
            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
              {featuredMenuItems.map((item) => {
                const isAdded = justAddedId === item.id;
                return (
                  <article
                    key={item.id}
                    className="group bg-white rounded-xl border border-[#161514]/10 overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5"
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden bg-[#EFEFED]">
                      <ResilientImage
                        src={item.image || CAFE_IMAGES.toastie}
                        alt={item.name}
                        fallbackTitle={item.name}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="p-6 flex-1 flex flex-col justify-between">
                      <div>
                        <p className="text-xs text-[#5C5852]">
                          {item.category}
                          {item.tag ? ` · ${item.tag}` : ''}
                        </p>
                        <div className="mt-1.5 flex items-baseline justify-between gap-4">
                          <h3 className="font-serif text-2xl font-semibold text-[#161514] leading-snug">
                            {item.name}
                          </h3>
                          <span className="text-base font-semibold text-[#161514] tabular-nums shrink-0">
                            ₹{item.price}
                          </span>
                        </div>
                        <p className="text-sm text-[#4A4640] mt-2 leading-relaxed">
                          {item.description}
                        </p>
                      </div>

                      <div className="mt-5 pt-4 border-t border-[#161514]/8 flex items-center justify-between">
                        <span className="text-xs text-[#5C5852]">
                          Dine-in · Takeaway
                        </span>
                        <button
                          type="button"
                          onClick={() => addToBag(item)}
                          className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                            isAdded
                              ? 'bg-[#1B3B2B] text-white'
                              : 'bg-[#EFEFED] text-[#161514] hover:bg-[#1B3B2B] hover:text-white'
                          }`}
                        >
                          {isAdded ? (
                            <>
                              <Check className="w-3.5 h-3.5" />
                              <span>Added</span>
                            </>
                          ) : (
                            <>
                              <Plus className="w-3.5 h-3.5" />
                              <span>Add to Bag</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Category Filter Tabs */}
            <div className="mt-14">
              <div
                role="tablist"
                aria-label="Menu categories"
                className="flex items-center gap-1.5 overflow-x-auto pb-2 border-b border-[#161514]/10"
              >
                {MENU_CATEGORIES.map((category) => {
                  const active = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      role="tab"
                      aria-selected={active}
                      type="button"
                      onClick={() => setSelectedCategory(category)}
                      className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-[#1B3B2B] text-[#F8F8F6]'
                          : 'text-[#4A4640] hover:text-[#161514] hover:bg-[#EFEFED]'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>

              {/* Full Menu Architectural Ledger */}
              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-2">
                {filteredMenuItems.map((item) => {
                  const isAdded = justAddedId === item.id;
                  return (
                    <div
                      key={item.id}
                      className="py-5 border-b border-[#161514]/10 flex items-start justify-between gap-5"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                          <h3 className="font-serif text-xl font-semibold text-[#161514]">
                            {item.name}
                          </h3>
                          {item.tag && (
                            <span className="text-xs font-medium text-[#1B3B2B]">
                              · {item.tag}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-[#5C5852] mt-0.5">
                          {item.category}
                        </p>
                        <p className="text-sm text-[#4A4640] mt-1.5 leading-relaxed">
                          {item.description}
                        </p>
                      </div>

                      <div className="flex flex-col items-end gap-2.5 shrink-0">
                        <span className="text-base font-semibold text-[#161514] tabular-nums">
                          ₹{item.price}
                        </span>
                        <button
                          type="button"
                          onClick={() => addToBag(item)}
                          aria-label={`Add ${item.name} to bag`}
                          className={`inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium rounded-md border transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                            isAdded
                              ? 'bg-[#1B3B2B] border-[#1B3B2B] text-white'
                              : 'border-[#161514]/15 bg-white text-[#161514] hover:border-[#1B3B2B] hover:text-[#1B3B2B]'
                          }`}
                        >
                          {isAdded ? (
                            <>
                              <Check className="w-3.5 h-3.5" />
                              <span>Added</span>
                            </>
                          ) : (
                            <>
                              <Plus className="w-3.5 h-3.5" />
                              <span>Add</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* 4. SPECIAL COFFEE & BEVERAGES (Obsidian Roast Contrast Section) */}
        <section
          id="beverages"
          className="bg-[#141312] text-[#F8F8F6] py-16 lg:py-24"
        >
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, ease: EASE_OUT }}
            className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch"
          >
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <p className="text-xs font-medium tracking-wide text-[#C59B5F]">
                  03. Special Coffee &amp; Beverages
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-tight text-[#F8F8F6] mt-3">
                  Slow-Steeped Cold Brews &amp; Spiced House Pours
                </h2>
                <p className="text-sm sm:text-base text-[#D6D3CD] mt-4 leading-relaxed">
                  Crafted for Ahmedabad afternoons—pairing Chikmagalur estate
                  espresso with roasted Piedmont hazelnut, Kashmiri saffron,
                  and freshly pounded cardamom in fired clay kulhads.
                </p>
              </div>

              <div className="mt-8 aspect-[4/3] w-full rounded-xl overflow-hidden border border-white/10 bg-[#1E1C1A]">
                <ResilientImage
                  src={CAFE_IMAGES.beverage}
                  alt="Iced hazelnut cold brew and saffron cardamom cortado on a brass tray"
                  fallbackTitle="Signature Beverages"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-center">
              <div className="divide-y divide-white/10 border-t border-b border-white/10">
                {SPECIAL_BEVERAGES.map((bev, idx) => {
                  const matchedMenuItem = MENU_ITEMS.find(
                    (m) => m.name === bev.name
                  );
                  const isAdded =
                    matchedMenuItem && justAddedId === matchedMenuItem.id;
                  return (
                    <div
                      key={bev.id}
                      className="py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-3 text-xs text-[#C59B5F]">
                          <span className="tabular-nums">0{idx + 1}</span>
                          <span aria-hidden="true">·</span>
                          <span>{bev.serving}</span>
                          <span aria-hidden="true">·</span>
                          <span>{bev.originNote}</span>
                        </div>
                        <h3 className="font-serif text-2xl font-semibold text-[#F8F8F6]">
                          {bev.name}
                        </h3>
                        <p className="text-sm text-[#B8B3AA]">
                          Tasting notes: {bev.tastingNotes}
                        </p>
                      </div>

                      <div className="flex items-center gap-5 shrink-0">
                        <span className="font-serif text-2xl font-semibold text-[#F8F8F6] tabular-nums">
                          ₹{bev.price}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleAddSpotlight(bev.name)}
                          className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                            isAdded
                              ? 'bg-[#C59B5F] text-[#141312]'
                              : 'bg-white/10 text-[#F8F8F6] hover:bg-[#C59B5F] hover:text-[#141312]'
                          }`}
                        >
                          {isAdded ? (
                            <>
                              <Check className="w-3.5 h-3.5" />
                              <span>Added</span>
                            </>
                          ) : (
                            <>
                              <Plus className="w-3.5 h-3.5" />
                              <span>Add</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs sm:text-sm text-[#B8B3AA]">
                  Custom oat or low-sugar prep available on request at the bar.
                </p>
                <a
                  href="#menu"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#C59B5F] hover:underline underline-offset-4"
                >
                  <span>See all 18 food &amp; drink items</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </motion.div>
        </section>

        {/* 5. BEAUTIFUL FOOD GALLERY */}
        <section
          id="gallery"
          className="border-t border-[#161514]/10 bg-white py-16 lg:py-24"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="text-xs font-medium tracking-wide text-[#1B3B2B]">
                  04. Food &amp; Space Gallery
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-[#161514] mt-2">
                  From the Pass &amp; Sunlit Corners
                </h2>
              </div>
              <p className="text-sm text-[#5C5852]">
                Select any photograph to view full size
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
              {GALLERY_ITEMS.map((photo, index) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  className={`group relative overflow-hidden rounded-xl border border-[#161514]/10 bg-[#EFEFED] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B3B2B] ${
                    photo.spanClass
                  } ${
                    index === 0
                      ? 'aspect-[16/10] md:aspect-auto md:min-h-[420px]'
                      : 'aspect-[4/3]'
                  }`}
                >
                  <ResilientImage
                    src={photo.src}
                    alt={photo.alt}
                    fallbackTitle={photo.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent flex flex-col justify-end p-5 sm:p-6">
                    <p className="font-serif text-xl sm:text-2xl font-medium text-white">
                      {photo.title}
                    </p>
                    <p className="text-xs sm:text-sm text-[#E7E4DE] mt-1 line-clamp-2">
                      {photo.caption}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* 6. CUSTOMER REVIEWS */}
        <section
          id="reviews"
          className="border-t border-[#161514]/10 bg-[#F8F8F6] py-16 lg:py-24"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div>
                <p className="text-xs font-medium tracking-wide text-[#1B3B2B]">
                  05. Guest Voices
                </p>
                <div className="mt-2 flex flex-wrap items-baseline gap-4">
                  <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-[#161514]">
                    Rated 4.4 / 5 Across 49 Reviews
                  </h2>
                </div>
                <p className="text-sm sm:text-base text-[#4A4640] mt-2">
                  Stories from students, designers, and families around Bopal
                  and Godhavi.
                </p>
              </div>

              {/* Interactive Topic Filter */}
              <div className="flex items-center gap-1 p-1 bg-[#EFEFED] rounded-lg self-start lg:self-auto">
                {(['All', 'Coffee & Chai', 'Food', 'Ambience'] as const).map(
                  (topic) => (
                    <button
                      key={topic}
                      type="button"
                      onClick={() => setReviewTopic(topic)}
                      className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        reviewTopic === topic
                          ? 'bg-white text-[#161514] shadow-sm'
                          : 'text-[#5C5852] hover:text-[#161514]'
                      }`}
                    >
                      {topic}
                    </button>
                  )
                )}
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredReviews.map((review) => (
                <article
                  key={review.id}
                  className="bg-white rounded-xl border border-[#161514]/10 p-6 sm:p-8 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <div
                        className="flex items-center gap-1"
                        aria-label={`${review.rating} out of 5 stars`}
                      >
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < review.rating
                                ? 'fill-[#C59B5F] text-[#C59B5F]'
                                : 'text-[#D6D3CD]'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-xs text-[#5C5852]">
                        {review.topic}
                      </span>
                    </div>

                    <blockquote className="mt-4 text-base text-[#161514] leading-relaxed">
                      &ldquo;{review.comment}&rdquo;
                    </blockquote>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#161514]/8">
                    <p className="text-sm font-semibold text-[#161514]">
                      {review.author}
                    </p>
                    <p className="text-xs text-[#5C5852] mt-0.5">
                      {review.context}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 7, 8 & 9. LOCATION WITH GOOGLE MAPS, CONTACT, HOURS, WHATSAPP & DIRECTIONS */}
        <section
          id="location"
          className="border-t border-[#161514]/10 bg-white py-16 lg:py-24"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-wide text-[#1B3B2B]">
                06. Visit AD&apos;s Cafe
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-[#161514] mt-2">
                Find Us on Anant University Road
              </h2>
              <p className="text-sm sm:text-base text-[#4A4640] mt-2">
                Easy parking for two-wheelers and cars, steps away from Anant
                National University campus in Bopal, Godhavi.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
              {/* Google Map Column */}
              <div className="lg:col-span-7">
                <LocationMap />
              </div>

              {/* Contact, Opening Hours, WhatsApp & Directions Column */}
              <div className="lg:col-span-5 flex flex-col justify-between bg-[#F8F8F6] border border-[#161514]/10 rounded-xl p-6 sm:p-8">
                <div className="space-y-6">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-medium text-[#5C5852]">
                      <MapPin className="w-4 h-4 text-[#1B3B2B]" />
                      <span>Address</span>
                    </div>
                    <p className="text-base font-medium text-[#161514] mt-1.5 leading-relaxed">
                      {CAFE_INFO.address}
                    </p>
                  </div>

                  <div className="pt-5 border-t border-[#161514]/10">
                    <div className="flex items-center gap-2 text-xs font-medium text-[#5C5852]">
                      <Clock className="w-4 h-4 text-[#1B3B2B]" />
                      <span>Opening Hours</span>
                    </div>
                    <dl className="mt-2 space-y-2 text-sm">
                      {CAFE_INFO.hours.map((slot) => (
                        <div
                          key={slot.days}
                          className="flex items-center justify-between gap-4"
                        >
                          <dt className="text-[#4A4640]">{slot.days}</dt>
                          <dd className="font-medium text-[#161514] tabular-nums">
                            {slot.time}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>

                  <div className="pt-5 border-t border-[#161514]/10">
                    <div className="flex items-center gap-2 text-xs font-medium text-[#5C5852]">
                      <Phone className="w-4 h-4 text-[#1B3B2B]" />
                      <span>Phone &amp; Services</span>
                    </div>
                    <a
                      href={CAFE_INFO.phoneHref}
                      className="block font-serif text-2xl font-semibold text-[#161514] hover:text-[#1B3B2B] mt-1 tabular-nums transition-colors"
                    >
                      {CAFE_INFO.phoneDisplay}
                    </a>
                    <p className="text-xs text-[#5C5852] mt-1">
                      Dine-in &amp; Takeaway · ₹1–200 per person
                    </p>
                  </div>
                </div>

                {/* WhatsApp Contact and Directions Action Buttons */}
                <div className="mt-8 pt-6 border-t border-[#161514]/10 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <a
                    href={CAFE_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium bg-[#1B3B2B] text-[#F8F8F6] rounded-md hover:bg-[#142D20] transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp Us</span>
                  </a>

                  <a
                    href={CAFE_INFO.directionsHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium border border-[#161514]/20 bg-white text-[#161514] rounded-md hover:bg-[#EFEFED] transition-colors whitespace-nowrap"
                  >
                    <Navigation className="w-4 h-4 text-[#1B3B2B]" />
                    <span>Get Directions</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 10. QUIET EDITORIAL FOOTER */}
      <footer className="border-t border-[#161514]/10 bg-[#141312] text-[#D6D3CD] py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/10">
            <div className="md:col-span-5">
              <a
                href="#top"
                className="font-serif text-3xl font-semibold text-[#F8F8F6]"
              >
                AD&apos;s Cafe
              </a>
              <p className="text-sm text-[#A8A39B] mt-3 max-w-sm leading-relaxed">
                {CAFE_INFO.address}
              </p>
              <p className="text-xs text-[#A8A39B] mt-2">
                Dine-in · Takeaway · ₹1–200 per person
              </p>
            </div>

            <div className="md:col-span-3 space-y-2.5 text-sm">
              <p className="text-xs font-medium text-[#C59B5F] mb-3">Explore</p>
              <a
                href="#about"
                className="block hover:text-white transition-colors"
              >
                About Us
              </a>
              <a
                href="#menu"
                className="block hover:text-white transition-colors"
              >
                Food &amp; Drinks Menu
              </a>
              <a
                href="#beverages"
                className="block hover:text-white transition-colors"
              >
                Special Beverages
              </a>
              <a
                href="#gallery"
                className="block hover:text-white transition-colors"
              >
                Photo Gallery
              </a>
              <a
                href="#reviews"
                className="block hover:text-white transition-colors"
              >
                Guest Reviews
              </a>
            </div>

            <div className="md:col-span-4 space-y-3 text-sm">
              <p className="text-xs font-medium text-[#C59B5F]">
                Quick Contact
              </p>
              <a
                href={CAFE_INFO.phoneHref}
                className="block text-[#F8F8F6] font-medium hover:text-[#C59B5F] tabular-nums transition-colors"
              >
                {CAFE_INFO.phoneDisplay}
              </a>
              <p className="text-xs text-[#A8A39B]">
                Open Monday – Sunday · 9:00 AM – 11:00 PM
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href={CAFE_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#F8F8F6] underline underline-offset-4 hover:text-[#C59B5F]"
                >
                  <span>Message on WhatsApp</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href={CAFE_INFO.directionsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#F8F8F6] underline underline-offset-4 hover:text-[#C59B5F]"
                >
                  <span>Directions on Google Maps</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#8C877F]">
            <p>© {new Date().getFullYear()} AD&apos;s Cafe, Ahmedabad. All rights reserved.</p>
            <p>
              Anant University Road, Bopal, Godhavi, Gujarat 382115
            </p>
          </div>
        </div>
      </footer>

      {/* Interactive Takeaway & Dine-in Order Drawer */}
      <TakeawayDrawer
        isOpen={isBagOpen}
        onClose={() => setIsBagOpen(false)}
        items={bag}
        onUpdateQty={updateBagQty}
        onRemoveItem={removeBagItem}
        onClearBag={() => setBag([])}
      />

      {/* Interactive Gallery Lightbox */}
      <GalleryLightbox
        items={GALLERY_ITEMS}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(idx) => setLightboxIndex(idx)}
      />
    </div>
  );
}
