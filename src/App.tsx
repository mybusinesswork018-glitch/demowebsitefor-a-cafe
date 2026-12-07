import {
  lazy,
  Suspense,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock,
  MapPin,
  MessageCircle,
  Minus,
  Navigation,
  Phone,
  Plus,
  Search,
  ShoppingBag,
  Star,
  X,
} from 'lucide-react';
import {
  CAFE_IMAGES,
  CAFE_INFO,
  CUSTOMER_REVIEWS,
  GALLERY_ITEMS,
  GalleryCategory,
  MENU_CATEGORIES,
  MENU_ITEMS,
  MenuItem,
  SPECIAL_BEVERAGES,
} from './data/cafeData';
import { Navbar } from './components/Navbar';
import { ResilientImage } from './components/ResilientImage';
import { ScrollProgressIndicator } from './components/ScrollProgressIndicator';
import type { BagLine, ItemPrepOption } from './components/TakeawayDrawer';
import {
  LanguageCode,
  TRANSLATIONS,
} from './i18n/translations';

// Code-split heavy interactive overlays and Google Maps SDK
const TakeawayDrawer = lazy(() => import('./components/TakeawayDrawer'));
const GalleryLightbox = lazy(() => import('./components/GalleryLightbox'));
const LocationMap = lazy(() => import('./components/LocationMap'));

const BAG_STORAGE_KEY = 'ads_cafe_bag_v1';
const LANG_STORAGE_KEY = 'ads_cafe_lang_v1';

type PriceRangeFilter = 'all' | 'under-100' | '100-200';

function readStoredLang(): LanguageCode {
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'en' || saved === 'gu' || saved === 'hi') {
      return saved;
    }
  } catch {
    // Ignore storage read errors
  }
  return 'en';
}

function readStoredBag(): BagLine[] {
  try {
    const raw = window.localStorage.getItem(BAG_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (line): line is BagLine =>
        Boolean(line) &&
        typeof line === 'object' &&
        typeof (line as BagLine).quantity === 'number' &&
        (line as BagLine).quantity > 0 &&
        Boolean((line as BagLine).item?.id)
    );
  } catch {
    return [];
  }
}

export default function App() {
  const [lang, setLang] = useState<LanguageCode>(readStoredLang);
  const [quotaExceeded, setQuotaExceeded] = useState(false);
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof MENU_CATEGORIES)[number]>('All');
  const [priceFilter, setPriceFilter] = useState<PriceRangeFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [reviewTopic, setReviewTopic] = useState<
    'All' | 'Coffee & Chai' | 'Food' | 'Ambience'
  >('All');
  const [galleryFilter, setGalleryFilter] = useState<'All' | GalleryCategory>(
    'All'
  );
  const [bag, setBag] = useState<BagLine[]>(readStoredBag);
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [justAddedId, setJustAddedId] = useState<string | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [shouldMountMap, setShouldMountMap] = useState(false);

  const locationSectionRef = useRef<HTMLElement | null>(null);
  const t = TRANSLATIONS[lang];

  // Sync HTML lang, document title & persist language preference
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t.documentTitle;
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage quota errors
    }
  }, [lang, t.documentTitle]);

  // Persist bag locally
  useEffect(() => {
    try {
      window.localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(bag));
    } catch {
      // Ignore storage quota errors
    }
  }, [bag]);

  // Listen for Google Maps Platform Demo Key quota events
  useEffect(() => {
    const onQuotaExceeded = () => setQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () =>
      window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }, []);

  // Lazy-mount Google Maps only when user scrolls near Location section
  useEffect(() => {
    if (shouldMountMap) return;
    const node = locationSectionRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setShouldMountMap(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldMountMap(true);
          observer.disconnect();
        }
      },
      { rootMargin: '400px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [shouldMountMap]);

  const totalBagCount = useMemo(
    () => bag.reduce((sum, line) => sum + line.quantity, 0),
    [bag]
  );

  const bagQtyById = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const line of bag) {
      counts[line.item.id] = line.quantity;
    }
    return counts;
  }, [bag]);

  const featuredMenuItems = useMemo(
    () => MENU_ITEMS.filter((item) => item.featured),
    []
  );

  const filteredMenuItems = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      if (selectedCategory !== 'All' && item.category !== selectedCategory) {
        return false;
      }
      if (priceFilter === 'under-100' && item.price >= 100) {
        return false;
      }
      if (priceFilter === '100-200' && (item.price < 100 || item.price > 200)) {
        return false;
      }
      if (normalizedQuery) {
        const localized = t.menu.items[item.id];
        const localizedCat = t.menu.categories[item.category] ?? '';
        const hay = [
          item.name,
          item.description,
          item.category,
          localized?.name ?? '',
          localized?.description ?? '',
          localizedCat,
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(normalizedQuery)) return false;
      }
      return true;
    });
  }, [selectedCategory, priceFilter, searchQuery, t.menu.items, t.menu.categories]);

  const filteredReviews = useMemo(() => {
    if (reviewTopic === 'All') return CUSTOMER_REVIEWS;
    return CUSTOMER_REVIEWS.filter((r) => r.topic === reviewTopic);
  }, [reviewTopic]);

  const filteredGallery = useMemo(() => {
    if (galleryFilter === 'All') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((g) => g.category === galleryFilter);
  }, [galleryFilter]);

  const addToBag = useCallback((item: MenuItem) => {
    setBag((prev) => {
      const existing = prev.find((line) => line.item.id === item.id);
      if (existing) {
        return prev.map((line) =>
          line.item.id === item.id
            ? { ...line, quantity: line.quantity + 1 }
            : line
        );
      }
      return [...prev, { item, quantity: 1, prep: 'Standard' }];
    });
    setJustAddedId(item.id);
    window.setTimeout(() => {
      setJustAddedId((curr) => (curr === item.id ? null : curr));
    }, 1000);
  }, []);

  const updateBagQty = useCallback((id: string, delta: number) => {
    setBag((prev) =>
      prev
        .map((line) =>
          line.item.id === id
            ? { ...line, quantity: line.quantity + delta }
            : line
        )
        .filter((line) => line.quantity > 0)
    );
  }, []);

  const updateBagPrep = useCallback((id: string, prep: ItemPrepOption) => {
    setBag((prev) =>
      prev.map((line) => (line.item.id === id ? { ...line, prep } : line))
    );
  }, []);

  const removeBagItem = useCallback((id: string) => {
    setBag((prev) => prev.filter((line) => line.item.id !== id));
  }, []);

  const clearBag = useCallback(() => setBag([]), []);

  const handleAddSpotlight = useCallback(
    (name: string) => {
      const matched = MENU_ITEMS.find((m) => m.name === name);
      if (matched) {
        addToBag(matched);
      }
    },
    [addToBag]
  );

  const resetMenuFilters = useCallback(() => {
    setSelectedCategory('All');
    setPriceFilter('all');
    setSearchQuery('');
  }, []);

  return (
    <div id="top" className="min-h-screen bg-[#0E0B09] text-[#F5EFE6]">
      <ScrollProgressIndicator
        backToTopLabel={t.nav.backToTop}
        progressLabel={t.nav.readingProgress}
      />

      {/* Google Maps Platform Demo Key Quota Banner */}
      {quotaExceeded && (
        <div className="bg-amber-950/95 border-b border-[#D4A359]/40 text-amber-100 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-[#F5D08A] hover:text-white"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      {/* Top Navigation */}
      <Navbar
        bagCount={totalBagCount}
        onOpenBag={() => setIsBagOpen(true)}
        lang={lang}
        onChangeLang={setLang}
        t={t.nav}
      />

      <main>
        {/* 1. LUXURY RESTAURANT HERO SECTION */}
        <section className="relative overflow-hidden bg-gradient-to-b from-[#17110D] via-[#100C09] to-[#0E0B09] pt-8 pb-16 lg:pt-14 lg:pb-24">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-0 w-[520px] h-[520px] rounded-full bg-[radial-gradient(circle,rgba(198,139,69,0.14)_0%,transparent_70%)]"
          />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
              {/* Left Editorial Copy */}
              <div className="lg:col-span-6 flex flex-col justify-between py-2 lg:py-4">
                <div>
                  <p className="text-xs sm:text-sm font-medium tracking-wider text-[#D4A359]">
                    {t.hero.locationKicker}
                  </p>

                  <h1 className="font-serif text-[clamp(2.5rem,4.6vw,4.4rem)] font-semibold leading-[1.06] tracking-tight text-[#F5EFE6] mt-5">
                    {t.hero.headline}
                  </h1>

                  <p className="text-base sm:text-lg text-[#C7B8A5] leading-relaxed mt-6 max-w-xl tracking-wide">
                    {t.hero.subcopy}
                  </p>

                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <a
                      href="#menu"
                      className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold bg-[#D4A359] text-[#120D0A] rounded-md hover:bg-[#E2B66E] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0E0B09] focus-visible:ring-[#D4A359]"
                    >
                      <span>{t.hero.exploreMenu}</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>

                    <a
                      href={CAFE_INFO.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-medium border border-[#D4A359]/35 bg-[#1C1511]/80 text-[#F5EFE6] rounded-md hover:border-[#D4A359] hover:bg-[#241B15] transition-colors duration-150 whitespace-nowrap shrink-0"
                    >
                      <MessageCircle className="w-4 h-4 text-[#D4A359]" />
                      <span>{t.hero.whatsappOrder}</span>
                    </a>

                    <a
                      href={CAFE_INFO.directionsHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-2 py-2 text-sm font-medium text-[#D4A359] hover:text-[#F5EFE6] underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>{t.hero.directions}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>

                <div className="mt-10 pt-6 border-t border-[#D4A359]/15 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-[#B8A793]">
                  <span>{t.hero.serviceLine}</span>
                  <span aria-hidden="true">·</span>
                  <span>{t.hero.hoursLine}</span>
                </div>
              </div>

              {/* Right Floating Visual */}
              <div className="lg:col-span-6">
                <div className="animate-float-hero relative h-[340px] sm:h-[440px] lg:h-full min-h-[420px] rounded-xl overflow-hidden bg-[#18120E] border border-[#D4A359]/25 shadow-2xl">
                  <ResilientImage
                    priority
                    src={CAFE_IMAGES.storefront}
                    alt="AD's Cafe illuminated storefront with Roman clock and warm string lights on Anant University Road, Ahmedabad"
                    fallbackTitle="AD's Cafe"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0E0B09]/95 via-[#0E0B09]/45 to-transparent p-5 sm:p-6">
                    <p className="font-serif text-xl font-medium text-[#F5EFE6]">
                      {t.hero.photoTitle}
                    </p>
                    <p className="text-xs text-[#D4A359] mt-0.5">
                      {t.hero.photoSubtitle}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* 4-Column Dark Cocoa Summary Bar below Hero Split */}
            <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 border border-[#D4A359]/20 rounded-xl bg-[#18120E] divide-y lg:divide-y-0 lg:divide-x divide-[#D4A359]/15">
              <div className="p-5 sm:p-6">
                <p className="text-xs font-medium text-[#B8A793]">
                  {t.hero.kpiRatingLabel}
                </p>
                <p className="font-serif text-2xl sm:text-3xl font-semibold text-[#F5EFE6] mt-1 tabular-nums flex items-center gap-2">
                  <span>4.4 / 5</span>
                  <Star className="w-5 h-5 fill-[#D4A359] text-[#D4A359]" />
                </p>
                <p className="text-xs text-[#9E8D79] mt-1 tabular-nums">
                  {t.hero.kpiRatingSub(CAFE_INFO.reviewCount)}
                </p>
              </div>

              <div className="p-5 sm:p-6">
                <p className="text-xs font-medium text-[#B8A793]">
                  {t.hero.kpiPricingLabel}
                </p>
                <p className="font-serif text-2xl sm:text-3xl font-semibold text-[#D4A359] mt-1 tabular-nums">
                  ₹1–200
                </p>
                <p className="text-xs text-[#9E8D79] mt-1">
                  {t.hero.kpiPricingSub}
                </p>
              </div>

              <div className="p-5 sm:p-6">
                <p className="text-xs font-medium text-[#B8A793]">
                  {t.hero.kpiServiceLabel}
                </p>
                <p className="font-serif text-2xl sm:text-3xl font-semibold text-[#F5EFE6] mt-1">
                  {t.hero.kpiServiceValue}
                </p>
                <p className="text-xs text-[#9E8D79] mt-1">
                  {t.hero.kpiServiceSub}
                </p>
              </div>

              <div className="p-5 sm:p-6">
                <p className="text-xs font-medium text-[#B8A793]">
                  {t.hero.kpiLocationLabel}
                </p>
                <p className="font-serif text-2xl sm:text-3xl font-semibold text-[#F5EFE6] mt-1">
                  {t.hero.kpiLocationValue}
                </p>
                <p className="text-xs text-[#9E8D79] mt-1">
                  {t.hero.kpiLocationSub}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 2. ABOUT AD'S CAFE & ATMOSPHERE */}
        <section
          id="about"
          className="section-optimize border-t border-[#D4A359]/15 bg-[#15100D] py-16 lg:py-24"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch">
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-5">
              <div className="animate-float-a relative h-[260px] lg:h-[290px] rounded-xl overflow-hidden bg-[#1C1511] border border-[#D4A359]/25 shadow-lg">
                <ResilientImage
                  src={CAFE_IMAGES.pavilion}
                  alt="Covered teakwood table dining pavilion under warm string lights at AD's Cafe"
                  fallbackTitle={t.about.pavilionCaption}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0E0B09]/90 via-[#0E0B09]/35 to-transparent px-4 py-3.5">
                  <p className="text-xs font-medium text-[#F5EFE6]">
                    {t.about.pavilionCaption}
                  </p>
                </div>
              </div>

              <div className="animate-float-b relative h-[240px] lg:h-[250px] rounded-xl overflow-hidden bg-[#1C1511] border border-[#D4A359]/25 shadow-lg">
                <ResilientImage
                  src={CAFE_IMAGES.kitchen}
                  alt="Clean modern AD's Cafe kitchen with sandwich griller, OTG oven, and granite prep counters"
                  fallbackTitle={t.about.kitchenCaption}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0E0B09]/90 via-[#0E0B09]/35 to-transparent px-4 py-3.5">
                  <p className="text-xs font-medium text-[#F5EFE6]">
                    {t.about.kitchenCaption}
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-center py-2">
              <p className="text-xs font-medium tracking-wider text-[#D4A359]">
                {t.about.eyebrow}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.85rem] font-semibold leading-tight text-[#F5EFE6] mt-3">
                {t.about.headline}
              </h2>

              <div className="mt-6 space-y-4 text-base text-[#C7B8A5] leading-relaxed max-w-2xl">
                <p>{t.about.p1}</p>
                <p>{t.about.p2}</p>
              </div>

              <div className="mt-10 pt-8 border-t border-[#D4A359]/15 grid grid-cols-1 sm:grid-cols-3 gap-6">
                {t.about.pillars.map((pillar) => (
                  <div key={pillar.title}>
                    <h3 className="font-serif text-xl font-semibold text-[#D4A359]">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-[#B8A793] mt-1.5 leading-relaxed">
                      {pillar.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 3. FOOD & DRINKS MENU */}
        <section
          id="menu"
          className="section-optimize border-t border-[#D4A359]/15 bg-[#0E0B09] py-16 lg:py-24"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <p className="text-xs font-medium tracking-wider text-[#D4A359]">
                  {t.menu.eyebrow}
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.85rem] font-semibold text-[#F5EFE6] mt-2">
                  {t.menu.headline}
                </h2>
                <p className="text-sm sm:text-base text-[#C7B8A5] mt-2 max-w-xl">
                  {t.menu.subtitle}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setIsBagOpen(true)}
                className="inline-flex items-center gap-2 self-start md:self-auto px-4 py-2.5 text-xs sm:text-sm font-medium border border-[#D4A359]/35 bg-[#1C1511] text-[#F5EFE6] rounded-md hover:border-[#D4A359] hover:text-[#D4A359] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4 text-[#D4A359]" />
                <span>{t.menu.viewBag(totalBagCount)}</span>
              </button>
            </div>

            {/* Signature Photo Trio — Rich Dark Menu Cards */}
            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
              {featuredMenuItems.map((item) => {
                const qty = bagQtyById[item.id] || 0;
                const isAdded = justAddedId === item.id;
                const itemText = t.menu.items[item.id];
                const displayName = itemText?.name ?? item.name;
                const displayDesc = itemText?.description ?? item.description;
                const displayTag = itemText?.tag ?? item.tag;
                const displayCat =
                  t.menu.categories[item.category] ?? item.category;
                return (
                  <article
                    key={item.id}
                    className="group bg-[#18120E] rounded-xl border border-[#D4A359]/20 overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#D4A359]/45"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#120D0A]">
                      <ResilientImage
                        src={item.image || CAFE_IMAGES.toastie}
                        alt={displayName}
                        fallbackTitle={displayName}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                      />
                      <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#18120E] to-transparent pointer-events-none" />
                    </div>
                    <div className="p-6 flex-1 flex flex-col justify-between">
                      <div>
                        <p className="text-xs font-medium text-[#D4A359]">
                          {displayCat}
                          {displayTag ? ` · ${displayTag}` : ''}
                        </p>
                        <div className="mt-1.5 flex items-baseline justify-between gap-4">
                          <h3 className="font-serif text-2xl font-semibold text-[#F5EFE6] leading-snug">
                            {displayName}
                          </h3>
                          <span className="font-serif text-xl font-semibold text-[#D4A359] tabular-nums shrink-0">
                            ₹{item.price}
                          </span>
                        </div>
                        <p className="text-sm text-[#B8A793] mt-2 leading-relaxed">
                          {displayDesc}
                        </p>
                      </div>

                      <div className="mt-5 pt-4 border-t border-[#D4A359]/12 flex items-center justify-between gap-3">
                        <span className="text-xs text-[#9E8D79]">
                          {t.menu.serviceLabel}
                        </span>
                        {qty > 0 ? (
                          <div className="inline-flex items-center border border-[#D4A359]/40 rounded-md bg-[#0E0B09]">
                            <button
                              type="button"
                              aria-label={`Remove one ${displayName}`}
                              onClick={() => updateBagQty(item.id, -1)}
                              className="w-8 h-8 inline-flex items-center justify-center text-[#F5EFE6] hover:bg-[#241B15] transition-colors cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="w-7 text-center text-xs font-semibold text-[#D4A359] tabular-nums">
                              {qty}
                            </span>
                            <button
                              type="button"
                              aria-label={`Add another ${displayName}`}
                              onClick={() => updateBagQty(item.id, 1)}
                              className="w-8 h-8 inline-flex items-center justify-center text-[#F5EFE6] hover:bg-[#241B15] transition-colors cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => addToBag(item)}
                            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                              isAdded
                                ? 'bg-[#D4A359] text-[#120D0A]'
                                : 'bg-[#241B15] text-[#F5EFE6] border border-[#D4A359]/25 hover:bg-[#D4A359] hover:text-[#120D0A]'
                            }`}
                          >
                            {isAdded ? (
                              <>
                                <Check className="w-3.5 h-3.5" />
                                <span>{t.menu.added}</span>
                              </>
                            ) : (
                              <>
                                <Plus className="w-3.5 h-3.5" />
                                <span>{t.menu.addToBag}</span>
                              </>
                            )}
                          </button>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Chef's Table & Visual Menu Showcase Strip */}
            <div className="mt-10 bg-gradient-to-br from-[#1C1511] to-[#140F0C] rounded-xl border border-[#D4A359]/20 p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
              <div className="lg:col-span-5">
                <div className="animate-float-c aspect-[4/3] rounded-lg overflow-hidden bg-[#0E0B09] border border-[#D4A359]/25 shadow-xl">
                  <ResilientImage
                    src={CAFE_IMAGES.printedMenu}
                    alt="AD's Cafe visual menu showcasing burgers, fries, pizzas, club sandwiches, coffee, samosas, Maggi, and shakes"
                    fallbackTitle={t.menu.showcaseHeadline}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="lg:col-span-7">
                <p className="text-xs font-medium tracking-wider text-[#D4A359]">
                  {t.menu.showcaseEyebrow}
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#F5EFE6] mt-1.5">
                  {t.menu.showcaseHeadline}
                </h3>
                <p className="text-sm sm:text-base text-[#C7B8A5] mt-2.5 leading-relaxed">
                  {t.menu.showcaseBody}
                </p>
                <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-xs text-[#D4A359]">
                  <span>{t.menu.showcaseTags[0]}</span>
                  <span aria-hidden="true">·</span>
                  <span>{t.menu.showcaseTags[1]}</span>
                  <span aria-hidden="true">·</span>
                  <span>{t.menu.showcaseTags[2]}</span>
                </div>
              </div>
            </div>

            {/* Interactive Menu Controls: Search + Price Filter + Category Tabs */}
            <div className="mt-14 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="relative flex-1 max-w-md">
                  <Search
                    className="w-4 h-4 text-[#9E8D79] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={t.menu.searchPlaceholder}
                    aria-label={t.menu.searchAria}
                    className="w-full pl-10 pr-9 py-2.5 text-sm bg-[#18120E] text-[#F5EFE6] placeholder:text-[#8E7D6B] border border-[#D4A359]/20 rounded-lg focus:outline-none focus:border-[#D4A359]"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label={t.menu.clearSearch}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#9E8D79] hover:text-[#F5EFE6] cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-1 p-1 bg-[#18120E] border border-[#D4A359]/20 rounded-lg self-start sm:self-auto overflow-x-auto max-w-full">
                  {(
                    [
                      { key: 'all', label: t.menu.priceFilters.all },
                      { key: 'under-100', label: t.menu.priceFilters.under100 },
                      {
                        key: '100-200',
                        label: t.menu.priceFilters.range100to200,
                      },
                    ] as const
                  ).map((range) => (
                    <button
                      key={range.key}
                      type="button"
                      onClick={() => setPriceFilter(range.key)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        priceFilter === range.key
                          ? 'bg-[#D4A359] text-[#120D0A] font-semibold'
                          : 'text-[#C7B8A5] hover:text-[#F5EFE6]'
                      }`}
                    >
                      {range.label}
                    </button>
                  ))}
                </div>
              </div>

              <div
                role="tablist"
                aria-label="Menu categories"
                className="flex items-center gap-1.5 overflow-x-auto pb-3 border-b border-[#D4A359]/15"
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
                          ? 'bg-[#D4A359] text-[#120D0A] font-semibold'
                          : 'text-[#C7B8A5] hover:text-[#F5EFE6] hover:bg-[#1C1511]'
                      }`}
                    >
                      {t.menu.categories[category]}
                    </button>
                  );
                })}
              </div>

              {/* Full Menu Fine-Dining Ledger */}
              {filteredMenuItems.length === 0 ? (
                <div className="mt-8 py-12 text-center border border-dashed border-[#D4A359]/25 rounded-xl bg-[#18120E]">
                  <p className="font-serif text-2xl text-[#F5EFE6]">
                    {t.menu.emptyTitle}
                  </p>
                  <p className="text-sm text-[#B8A793] mt-1">
                    {t.menu.emptySubtitle}
                  </p>
                  <button
                    type="button"
                    onClick={resetMenuFilters}
                    className="mt-4 px-4 py-2 text-xs font-semibold bg-[#D4A359] text-[#120D0A] rounded-md hover:bg-[#E2B66E] transition-colors cursor-pointer"
                  >
                    {t.menu.resetFilters}
                  </button>
                </div>
              ) : (
                <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-2">
                  {filteredMenuItems.map((item) => {
                    const qty = bagQtyById[item.id] || 0;
                    const isAdded = justAddedId === item.id;
                    const itemText = t.menu.items[item.id];
                    const displayName = itemText?.name ?? item.name;
                    const displayDesc = itemText?.description ?? item.description;
                    const displayTag = itemText?.tag ?? item.tag;
                    const displayCat =
                      t.menu.categories[item.category] ?? item.category;
                    return (
                      <div
                        key={item.id}
                        className="py-5 border-b border-[#D4A359]/12 flex items-start justify-between gap-5"
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                            <h3 className="font-serif text-xl font-semibold text-[#F5EFE6]">
                              {displayName}
                            </h3>
                            {displayTag && (
                              <span className="text-xs font-medium text-[#D4A359]">
                                · {displayTag}
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-[#9E8D79] mt-0.5">
                            {displayCat}
                          </p>
                          <p className="text-sm text-[#B8A793] mt-1.5 leading-relaxed">
                            {displayDesc}
                          </p>
                        </div>

                        <div className="flex flex-col items-end gap-2.5 shrink-0">
                          <span className="font-serif text-lg font-semibold text-[#D4A359] tabular-nums">
                            ₹{item.price}
                          </span>
                          {qty > 0 ? (
                            <div className="inline-flex items-center border border-[#D4A359]/40 rounded-md bg-[#18120E]">
                              <button
                                type="button"
                                aria-label={`Remove one ${displayName}`}
                                onClick={() => updateBagQty(item.id, -1)}
                                className="w-7 h-7 inline-flex items-center justify-center text-[#F5EFE6] hover:bg-[#241B15] transition-colors cursor-pointer"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="w-6 text-center text-xs font-semibold text-[#D4A359] tabular-nums">
                                {qty}
                              </span>
                              <button
                                type="button"
                                aria-label={`Add another ${displayName}`}
                                onClick={() => updateBagQty(item.id, 1)}
                                className="w-7 h-7 inline-flex items-center justify-center text-[#F5EFE6] hover:bg-[#241B15] transition-colors cursor-pointer"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => addToBag(item)}
                              aria-label={`Add ${displayName} to bag`}
                              className={`inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium rounded-md border transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                                isAdded
                                  ? 'bg-[#D4A359] border-[#D4A359] text-[#120D0A] font-semibold'
                                  : 'border-[#D4A359]/25 bg-[#18120E] text-[#F5EFE6] hover:border-[#D4A359] hover:text-[#D4A359]'
                              }`}
                            >
                              {isAdded ? (
                                <>
                                  <Check className="w-3.5 h-3.5" />
                                  <span>{t.menu.added}</span>
                                </>
                              ) : (
                                <>
                                  <Plus className="w-3.5 h-3.5" />
                                  <span>{t.menu.addShort}</span>
                                </>
                              )}
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* 4. SPECIAL COFFEE & BEVERAGES (Roasted Caramel & Espresso Lounge) */}
        <section
          id="beverages"
          className="section-optimize border-t border-[#D4A359]/15 bg-gradient-to-b from-[#1B130E] via-[#15100D] to-[#120D0A] text-[#F5EFE6] py-16 lg:py-24"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <p className="text-xs font-medium tracking-wider text-[#D4A359]">
                  {t.beverages.eyebrow}
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.85rem] font-semibold leading-tight text-[#F5EFE6] mt-3">
                  {t.beverages.headline}
                </h2>
                <p className="text-sm sm:text-base text-[#C7B8A5] mt-4 leading-relaxed">
                  {t.beverages.subtitle}
                </p>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-3.5">
                <div className="animate-float-d aspect-[4/3] w-full rounded-xl overflow-hidden border border-[#D4A359]/25 bg-[#120D0A] shadow-lg">
                  <ResilientImage
                    src={CAFE_IMAGES.beverage}
                    alt="Iced hazelnut cold brew and saffron cardamom cortado on a brass tray"
                    fallbackTitle={t.beverages.eyebrow}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="animate-float-b aspect-[4/3] w-full rounded-xl overflow-hidden border border-[#D4A359]/25 bg-[#120D0A] shadow-lg">
                  <ResilientImage
                    src={CAFE_IMAGES.chaiCounter}
                    alt="Fresh hot chai cups ready at AD's Cafe counter"
                    fallbackTitle="AD's Cafe"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-center">
              <div className="divide-y divide-[#D4A359]/15 border-t border-b border-[#D4A359]/15">
                {SPECIAL_BEVERAGES.map((bev, idx) => {
                  const matchedMenuItem = MENU_ITEMS.find(
                    (m) => m.name === bev.name
                  );
                  const qty = matchedMenuItem
                    ? bagQtyById[matchedMenuItem.id] || 0
                    : 0;
                  const isAdded =
                    matchedMenuItem && justAddedId === matchedMenuItem.id;
                  const bevText = t.beverages.spotlights[bev.id];
                  const displayName = bevText?.name ?? bev.name;
                  const displayOrigin = bevText?.originNote ?? bev.originNote;
                  const displayNotes =
                    bevText?.tastingNotes ?? bev.tastingNotes;
                  return (
                    <div
                      key={bev.id}
                      className="py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#D4A359]">
                          <span className="tabular-nums font-medium">
                            0{idx + 1}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{t.beverages.serving[bev.serving]}</span>
                          <span aria-hidden="true">·</span>
                          <span>{displayOrigin}</span>
                        </div>
                        <h3 className="font-serif text-2xl font-semibold text-[#F5EFE6]">
                          {displayName}
                        </h3>
                        <p className="text-sm text-[#B8A793]">
                          {t.beverages.tastingPrefix} {displayNotes}
                        </p>
                      </div>

                      <div className="flex items-center gap-5 shrink-0">
                        <span className="font-serif text-2xl font-semibold text-[#D4A359] tabular-nums">
                          ₹{bev.price}
                        </span>
                        {matchedMenuItem && qty > 0 ? (
                          <div className="inline-flex items-center border border-[#D4A359]/40 rounded-md bg-[#0E0B09]">
                            <button
                              type="button"
                              aria-label={`Remove one ${displayName}`}
                              onClick={() => updateBagQty(matchedMenuItem.id, -1)}
                              className="w-8 h-8 inline-flex items-center justify-center text-[#F5EFE6] hover:bg-[#241B15] transition-colors cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="w-7 text-center text-xs font-semibold text-[#D4A359] tabular-nums">
                              {qty}
                            </span>
                            <button
                              type="button"
                              aria-label={`Add another ${displayName}`}
                              onClick={() => updateBagQty(matchedMenuItem.id, 1)}
                              className="w-8 h-8 inline-flex items-center justify-center text-[#F5EFE6] hover:bg-[#241B15] transition-colors cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => handleAddSpotlight(bev.name)}
                            className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                              isAdded
                                ? 'bg-[#D4A359] text-[#120D0A]'
                                : 'bg-[#241B15] text-[#F5EFE6] border border-[#D4A359]/25 hover:bg-[#D4A359] hover:text-[#120D0A]'
                            }`}
                          >
                            {isAdded ? (
                              <>
                                <Check className="w-3.5 h-3.5" />
                                <span>{t.menu.added}</span>
                              </>
                            ) : (
                              <>
                                <Plus className="w-3.5 h-3.5" />
                                <span>{t.menu.addShort}</span>
                              </>
                            )}
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs sm:text-sm text-[#B8A793]">
                  {t.beverages.bottomNote}
                </p>
                <a
                  href="#menu"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#D4A359] hover:text-[#F5EFE6] underline underline-offset-4 transition-colors"
                >
                  <span>{t.beverages.browseAll(MENU_ITEMS.length)}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 5. BEAUTIFUL FOOD & SPACE GALLERY */}
        <section
          id="gallery"
          className="section-optimize border-t border-[#D4A359]/15 bg-[#0E0B09] py-16 lg:py-24"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div>
                <p className="text-xs font-medium tracking-wider text-[#D4A359]">
                  {t.gallery.eyebrow}
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.85rem] font-semibold text-[#F5EFE6] mt-2">
                  {t.gallery.headline}
                </h2>
                <p className="text-sm text-[#B8A793] mt-1.5">
                  {t.gallery.subtitle}
                </p>
              </div>

              <div className="flex items-center gap-1 p-1 bg-[#18120E] border border-[#D4A359]/20 rounded-lg self-start lg:self-auto overflow-x-auto max-w-full">
                {(
                  [
                    'All',
                    'Ambience & Turf',
                    'Kitchen & Counter',
                    'Food & Menu',
                  ] as const
                ).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setGalleryFilter(cat)}
                    className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      galleryFilter === cat
                        ? 'bg-[#D4A359] text-[#120D0A] font-semibold'
                        : 'text-[#C7B8A5] hover:text-[#F5EFE6]'
                    }`}
                  >
                    {cat === 'All'
                      ? t.gallery.allLabel(GALLERY_ITEMS.length)
                      : t.gallery.categories[cat]}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
              {filteredGallery.map((photo) => {
                const originalIndex = GALLERY_ITEMS.findIndex(
                  (g) => g.id === photo.id
                );
                const photoText = t.gallery.items[photo.id];
                const displayTitle = photoText?.title ?? photo.title;
                const displayCaption = photoText?.caption ?? photo.caption;
                const displayCategory =
                  t.gallery.categories[photo.category] ?? photo.category;
                return (
                  <button
                    key={photo.id}
                    type="button"
                    onClick={() => setLightboxIndex(originalIndex)}
                    className={`group relative overflow-hidden rounded-xl border border-[#D4A359]/20 hover:border-[#D4A359]/55 bg-[#18120E] text-left cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A359] ${
                      galleryFilter === 'All' ? photo.spanClass : 'md:col-span-1'
                    } h-[260px] sm:h-[300px] lg:h-[320px]`}
                  >
                    <ResilientImage
                      src={photo.src}
                      alt={photo.alt}
                      fallbackTitle={displayTitle}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0E0B09]/90 via-[#0E0B09]/30 to-transparent flex flex-col justify-end p-5 sm:p-6">
                      <span className="text-[11px] font-medium text-[#D4A359]">
                        {displayCategory}
                      </span>
                      <p className="font-serif text-xl sm:text-2xl font-medium text-[#F5EFE6] mt-0.5">
                        {displayTitle}
                      </p>
                      <p className="text-xs sm:text-sm text-[#D6C7B4] mt-1 line-clamp-2">
                        {displayCaption}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* 6. CUSTOMER REVIEWS */}
        <section
          id="reviews"
          className="section-optimize border-t border-[#D4A359]/15 bg-[#15100D] py-16 lg:py-24"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div>
                <p className="text-xs font-medium tracking-wider text-[#D4A359]">
                  {t.reviews.eyebrow}
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.85rem] font-semibold text-[#F5EFE6] mt-2">
                  {t.reviews.headline}
                </h2>
                <p className="text-sm sm:text-base text-[#C7B8A5] mt-2">
                  {t.reviews.subtitle}
                </p>
              </div>

              {/* Interactive Topic Filter */}
              <div className="flex items-center gap-1 p-1 bg-[#0E0B09] border border-[#D4A359]/20 rounded-lg self-start lg:self-auto overflow-x-auto max-w-full">
                {(['All', 'Coffee & Chai', 'Food', 'Ambience'] as const).map(
                  (topic) => (
                    <button
                      key={topic}
                      type="button"
                      onClick={() => setReviewTopic(topic)}
                      className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        reviewTopic === topic
                          ? 'bg-[#D4A359] text-[#120D0A] font-semibold'
                          : 'text-[#C7B8A5] hover:text-[#F5EFE6]'
                      }`}
                    >
                      {t.reviews.topics[topic]}
                    </button>
                  )
                )}
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredReviews.map((review) => {
                const reviewText = t.reviews.items[review.id];
                const displayComment = reviewText?.comment ?? review.comment;
                const displayContext = reviewText?.context ?? review.context;
                const displayTopic =
                  t.reviews.topics[review.topic] ?? review.topic;
                return (
                  <article
                    key={review.id}
                    className="bg-[#1C1511] rounded-xl border border-[#D4A359]/20 p-6 sm:p-8 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-4">
                        <div
                          className="flex items-center gap-1"
                          aria-label={`${review.rating} / 5`}
                        >
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star
                              key={i}
                              className={`w-4 h-4 ${
                                i < review.rating
                                  ? 'fill-[#D4A359] text-[#D4A359]'
                                  : 'text-[#4E3E31]'
                              }`}
                            />
                          ))}
                        </div>
                        <span className="text-xs text-[#D4A359]">
                          {displayTopic}
                        </span>
                      </div>

                      <blockquote className="mt-4 text-base text-[#F5EFE6] leading-relaxed">
                        &ldquo;{displayComment}&rdquo;
                      </blockquote>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#D4A359]/12">
                      <p className="text-sm font-semibold text-[#F5EFE6]">
                        {review.author}
                      </p>
                      <p className="text-xs text-[#B8A793] mt-0.5">
                        {displayContext}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 7, 8 & 9. LOCATION WITH GOOGLE MAPS, CONTACT, HOURS, WHATSAPP & DIRECTIONS */}
        <section
          ref={locationSectionRef}
          id="location"
          className="section-optimize border-t border-[#D4A359]/15 bg-[#0E0B09] py-16 lg:py-24"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-wider text-[#D4A359]">
                {t.location.eyebrow}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.85rem] font-semibold text-[#F5EFE6] mt-2">
                {t.location.headline}
              </h2>
              <p className="text-sm sm:text-base text-[#C7B8A5] mt-2">
                {t.location.subtitle}
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
              {/* Lazy-Mounted Google Map Column */}
              <div className="lg:col-span-7">
                {shouldMountMap ? (
                  <Suspense
                    fallback={
                      <div className="w-full h-[420px] md:h-[480px] rounded-xl border border-[#D4A359]/20 bg-[#1C1511] flex items-center justify-center p-8 text-sm text-[#C7B8A5]">
                        {t.location.mapLoading}
                      </div>
                    }
                  >
                    <LocationMap t={t.location} />
                  </Suspense>
                ) : (
                  <div className="w-full h-[420px] md:h-[480px] rounded-xl border border-[#D4A359]/20 bg-[#1C1511] flex items-center justify-center p-8 text-sm text-[#C7B8A5]">
                    {t.location.mapPreparing}
                  </div>
                )}
              </div>

              {/* Contact, Opening Hours, WhatsApp & Directions Column */}
              <div className="lg:col-span-5 flex flex-col justify-between bg-[#18120E] border border-[#D4A359]/20 rounded-xl p-6 sm:p-8">
                <div className="space-y-6">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-medium text-[#D4A359]">
                      <MapPin className="w-4 h-4" />
                      <span>{t.location.addressLabel}</span>
                    </div>
                    <p className="text-base font-medium text-[#F5EFE6] mt-1.5 leading-relaxed">
                      {t.location.addressValue}
                    </p>
                  </div>

                  <div className="pt-5 border-t border-[#D4A359]/15">
                    <div className="flex items-center gap-2 text-xs font-medium text-[#D4A359]">
                      <Clock className="w-4 h-4" />
                      <span>{t.location.hoursLabel}</span>
                    </div>
                    <dl className="mt-2 space-y-2 text-sm">
                      {CAFE_INFO.hours.map((slot, i) => (
                        <div
                          key={slot.days}
                          className="flex items-center justify-between gap-4"
                        >
                          <dt className="text-[#C7B8A5]">
                            {t.location.hoursRows[i] ?? slot.days}
                          </dt>
                          <dd className="font-medium text-[#F5EFE6] tabular-nums">
                            {slot.time}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>

                  <div className="pt-5 border-t border-[#D4A359]/15">
                    <div className="flex items-center gap-2 text-xs font-medium text-[#D4A359]">
                      <Phone className="w-4 h-4" />
                      <span>{t.location.phoneLabel}</span>
                    </div>
                    <a
                      href={CAFE_INFO.phoneHref}
                      className="block font-serif text-2xl font-semibold text-[#F5EFE6] hover:text-[#D4A359] mt-1 tabular-nums transition-colors"
                    >
                      {CAFE_INFO.phoneDisplay}
                    </a>
                    <p className="text-xs text-[#B8A793] mt-1">
                      {t.location.serviceSummary}
                    </p>
                  </div>
                </div>

                {/* WhatsApp Contact and Directions Action Buttons */}
                <div className="mt-8 pt-6 border-t border-[#D4A359]/15 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <a
                    href={CAFE_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold bg-[#D4A359] text-[#120D0A] rounded-md hover:bg-[#E2B66E] transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>{t.location.whatsappBtn}</span>
                  </a>

                  <a
                    href={CAFE_INFO.directionsHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium border border-[#D4A359]/30 bg-[#1C1511] text-[#F5EFE6] rounded-md hover:border-[#D4A359] hover:bg-[#241B15] transition-colors whitespace-nowrap"
                  >
                    <Navigation className="w-4 h-4 text-[#D4A359]" />
                    <span>{t.location.directionsBtn}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 10. QUIET EDITORIAL FOOTER */}
      <footer className="section-optimize border-t border-[#D4A359]/15 bg-[#0A0806] text-[#C7B8A5] py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#D4A359]/15">
            <div className="md:col-span-5">
              <a
                href="#top"
                className="font-serif text-3xl font-semibold text-[#F5EFE6] hover:text-[#D4A359] transition-colors"
              >
                AD&apos;s Cafe
              </a>
              <p className="text-sm text-[#B8A793] mt-3 max-w-sm leading-relaxed">
                {t.location.addressValue}
              </p>
              <p className="text-xs text-[#9E8D79] mt-2">
                {t.location.serviceSummary}
              </p>
            </div>

            <div className="md:col-span-3 space-y-2.5 text-sm">
              <p className="text-xs font-medium text-[#D4A359] mb-3">
                {t.footer.exploreHeading}
              </p>
              <a
                href="#about"
                className="block hover:text-[#F5EFE6] transition-colors"
              >
                {t.nav.atmosphere}
              </a>
              <a
                href="#menu"
                className="block hover:text-[#F5EFE6] transition-colors"
              >
                {t.nav.menu}
              </a>
              <a
                href="#beverages"
                className="block hover:text-[#F5EFE6] transition-colors"
              >
                {t.nav.beverages}
              </a>
              <a
                href="#gallery"
                className="block hover:text-[#F5EFE6] transition-colors"
              >
                {t.nav.gallery}
              </a>
              <a
                href="#reviews"
                className="block hover:text-[#F5EFE6] transition-colors"
              >
                {t.footer.reviewsLabel}
              </a>
            </div>

            <div className="md:col-span-4 space-y-3 text-sm">
              <p className="text-xs font-medium text-[#D4A359]">
                {t.footer.quickContactHeading}
              </p>
              <a
                href={CAFE_INFO.phoneHref}
                className="block text-[#F5EFE6] font-medium hover:text-[#D4A359] tabular-nums transition-colors"
              >
                {CAFE_INFO.phoneDisplay}
              </a>
              <p className="text-xs text-[#9E8D79]">{t.footer.hoursNote}</p>
              <div className="pt-2 flex flex-wrap gap-4">
                <a
                  href={CAFE_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#F5EFE6] underline underline-offset-4 hover:text-[#D4A359]"
                >
                  <span>{t.footer.whatsappLink}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href={CAFE_INFO.directionsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#F5EFE6] underline underline-offset-4 hover:text-[#D4A359]"
                >
                  <span>{t.footer.directionsLink}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#8E7D6B]">
            <p>{t.footer.copyright(new Date().getFullYear())}</p>
            <p>{t.footer.areaLine}</p>
          </div>
        </div>
      </footer>

      {/* Lazy-Loaded Interactive Takeaway & Dine-in Order Drawer */}
      {isBagOpen && (
        <Suspense fallback={null}>
          <TakeawayDrawer
            isOpen={isBagOpen}
            onClose={() => setIsBagOpen(false)}
            items={bag}
            onUpdateQty={updateBagQty}
            onUpdatePrep={updateBagPrep}
            onRemoveItem={removeBagItem}
            onClearBag={clearBag}
            t={t.drawer}
            menuItemsText={t.menu.items}
          />
        </Suspense>
      )}

      {/* Lazy-Loaded Interactive Gallery Lightbox */}
      {lightboxIndex !== null && (
        <Suspense fallback={null}>
          <GalleryLightbox
            items={GALLERY_ITEMS}
            activeIndex={lightboxIndex}
            onClose={() => setLightboxIndex(null)}
            onNavigate={(idx) => setLightboxIndex(idx)}
            t={t.gallery}
          />
        </Suspense>
      )}

      {/* Fixed Bottom-Left WhatsApp Button */}
      <a
        href={CAFE_INFO.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${t.location.whatsappBtn} (${CAFE_INFO.phoneDisplay})`}
        title={`${t.location.whatsappBtn} · ${CAFE_INFO.phoneDisplay}`}
        className="fixed bottom-5 left-4 sm:bottom-6 sm:left-6 z-40 inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#25D366] hover:bg-[#20BD5A] text-white shadow-xl shadow-black/55 ring-2 ring-[#D4A359]/45 hover:scale-105 transition-transform duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0E0B09] focus-visible:ring-[#25D366]"
      >
        <svg
          viewBox="0 0 32 32"
          fill="currentColor"
          className="w-6 h-6 sm:w-7 sm:h-7"
          aria-hidden="true"
        >
          <path d="M16.004 3.2c-7.058 0-12.8 5.741-12.8 12.8 0 2.256.591 4.462 1.711 6.404L3.1 28.8l6.544-1.716a12.74 12.74 0 0 0 6.36 1.692h.006c7.057 0 12.794-5.742 12.794-12.8 0-3.418-1.331-6.632-3.748-9.051A12.716 12.716 0 0 0 16.004 3.2Zm7.448 18.086c-.315.885-1.838 1.694-2.55 1.8-.651.097-1.475.138-2.381-.149-.549-.174-1.253-.405-2.155-.794-3.792-1.637-6.268-5.453-6.457-5.706-.189-.253-1.542-2.052-1.542-3.915 0-1.863.975-2.778 1.321-3.157.346-.379.756-.474 1.008-.474.252 0 .504.002.724.013.232.011.543-.088.85.648.315.758 1.071 2.619 1.166 2.809.094.189.157.41.031.663-.126.253-.189.41-.378.632-.189.221-.397.494-.567.663-.189.189-.386.395-.166.774.221.379.981 1.617 2.106 2.62 1.448 1.292 2.668 1.692 3.046 1.882.378.189.599.158.819-.095.22-.253.945-1.105 1.197-1.484.252-.379.504-.316.85-.189.346.126 2.205 1.04 2.583 1.229.378.189.63.284.724.442.094.158.094.916-.221 1.801Z" />
        </svg>
      </a>
    </div>
  );
}
