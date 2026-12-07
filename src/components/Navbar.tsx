import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Globe, Menu, ShoppingBag, X } from 'lucide-react';
import {
  LANGUAGE_OPTIONS,
  LanguageCode,
  TranslationBundle,
} from '../i18n/translations';

interface NavbarProps {
  bagCount: number;
  onOpenBag: () => void;
  lang: LanguageCode;
  onChangeLang: (lang: LanguageCode) => void;
  t: TranslationBundle['nav'];
}

export function Navbar({
  bagCount,
  onOpenBag,
  lang,
  onChangeLang,
  t,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const langMenuRef = useRef<HTMLDivElement | null>(null);

  const navLinks = [
    { label: t.atmosphere, href: '#about' },
    { label: t.menu, href: '#menu' },
    { label: t.beverages, href: '#beverages' },
    { label: t.gallery, href: '#gallery' },
    { label: t.visitUs, href: '#location' },
  ];

  const currentLangOption =
    LANGUAGE_OPTIONS.find((opt) => opt.code === lang) ?? LANGUAGE_OPTIONS[0];

  useEffect(() => {
    if (!langOpen) return;

    const handlePointerDown = (e: MouseEvent) => {
      if (
        langMenuRef.current &&
        !langMenuRef.current.contains(e.target as Node)
      ) {
        setLangOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLangOpen(false);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [langOpen]);

  const handleSelectLanguage = (code: LanguageCode) => {
    onChangeLang(code);
    setLangOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#0E0B09]/96 border-b border-[#D4A359]/18">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-10 h-16 flex items-center justify-between gap-2 sm:gap-4 lg:gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="font-serif text-lg sm:text-[1.75rem] font-semibold tracking-tight text-[#F5EFE6] hover:text-[#D4A359] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A359] rounded-sm"
        >
          AD&apos;s Cafe
        </a>

        {/* Zone 2: 5 concise single-line text navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-5 lg:gap-7 text-sm font-medium text-[#C7B8A5] tracking-wide"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#F5EFE6] transition-colors duration-150 py-1 border-b border-transparent hover:border-[#D4A359] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A359] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Language dropdown + Primary Order Action + Mobile drawer trigger */}
        <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
          {/* Accessible Language Selector Dropdown */}
          <div className="relative" ref={langMenuRef}>
            <button
              type="button"
              aria-haspopup="listbox"
              aria-expanded={langOpen}
              aria-label={t.languageLabel}
              onClick={() => setLangOpen((prev) => !prev)}
              className="inline-flex items-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-1.5 sm:py-2 text-xs font-medium text-[#F5EFE6] bg-[#18120E] border border-[#D4A359]/25 rounded-md hover:border-[#D4A359]/60 hover:text-[#D4A359] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A359]"
            >
              <Globe className="w-3.5 h-3.5 text-[#D4A359] shrink-0" />
              <span className="hidden sm:inline" lang={currentLangOption.code}>
                {currentLangOption.nativeLabel}
              </span>
              <span className="sm:hidden" lang={currentLangOption.code}>
                {currentLangOption.shortCode}
              </span>
              <ChevronDown
                className={`w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#C7B8A5] transition-transform duration-150 ${
                  langOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {langOpen && (
              <ul
                role="listbox"
                aria-label={t.languageLabel}
                className="absolute right-0 mt-2 w-40 py-1 bg-[#18120E] border border-[#D4A359]/30 rounded-lg shadow-2xl z-50"
              >
                {LANGUAGE_OPTIONS.map((option) => {
                  const isSelected = option.code === lang;
                  return (
                    <li
                      key={option.code}
                      role="option"
                      aria-selected={isSelected}
                    >
                      <button
                        type="button"
                        lang={option.code}
                        onClick={() => handleSelectLanguage(option.code)}
                        className={`w-full px-3.5 py-2 text-left text-xs sm:text-sm flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-[#D4A359]/15 text-[#D4A359] font-semibold'
                            : 'text-[#F5EFE6] hover:bg-[#241B15]'
                        }`}
                      >
                        <span>{option.nativeLabel}</span>
                        {isSelected && (
                          <Check className="w-3.5 h-3.5 text-[#D4A359] shrink-0" />
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          <button
            type="button"
            onClick={onOpenBag}
            className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-semibold bg-[#D4A359] text-[#120D0A] rounded-md hover:bg-[#E2B66E] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0E0B09] focus-visible:ring-[#D4A359]"
          >
            <ShoppingBag className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" strokeWidth={1.9} />
            <span className="sm:hidden">
              {bagCount > 0 ? `${t.orderShort} (${bagCount})` : t.orderShort}
            </span>
            <span className="hidden sm:inline">
              {bagCount > 0 ? t.orderBag(bagCount) : t.orderTakeaway}
            </span>
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? t.closeMenu : t.openMenu}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-9 h-9 text-[#F5EFE6] rounded-md border border-[#D4A359]/20 bg-[#18120E] hover:bg-[#1C1511] transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A359]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#D4A359]/15 bg-[#15100D] px-4 py-4 flex flex-col gap-1"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="px-3 py-3 text-base font-medium text-[#F5EFE6] hover:bg-[#1C1511] hover:text-[#D4A359] rounded-md transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}

