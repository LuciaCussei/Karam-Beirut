import { memo, useCallback, useEffect, useMemo, useRef, useState, useTransition } from "react";
import { Link } from "react-router-dom";
import { DishLightbox } from "../components/DishLightbox";
import { Header } from "../components/Header";
import { MaskedTextReveal, StaggerItem, useRevealInView } from "../components/Motion";
import { SafeImage } from "../components/SafeImage";
import { SocialLinks } from "../components/SocialLinks";
import { MENU_CATEGORIES, MENU_ITEMS, type MenuDishItem } from "../data/dishes";
import { LQIP_MENU } from "../data/lqipMenu";
import { useI18n } from "../i18n/I18nContext";
import { getCategoryLabel, getLocalizedDish } from "../i18n/menuArabic";
import { getMenuImageSources, stripAssetQuery } from "../utils/imagePaths";
import { preloadResponsiveImage } from "../utils/imagePreloader";
import { getMenuPhotoClarityClass } from "../utils/menuPhotoClarity";
import { openCookiePreferences } from "../utils/cookieConsent";

interface MenuPageProps {
  menuOpen: boolean;
  onOpenMenu: () => void;
  selectedLanguage: string;
  onSelectLanguage: (code: string) => void;
  onUnconfiguredAction: (title: string, message: string) => void;
}

const INITIAL_SECTION_COUNT = 4;
const SECTION_BATCH_SIZE = 4;

const MENU_FX_VARIANTS = [
  "karam-fx--prism-left",
  "karam-fx--glide-right",
  "karam-fx--horizon",
  "karam-fx--drop",
  "karam-fx--prism-right",
  "karam-fx--slice",
  "karam-fx--drop-left",
  "karam-fx--aperture",
  "karam-fx--drop-right",
  "karam-fx--curtain",
  "karam-fx--orbit",
  "karam-fx--tilt",
] as const;

interface MenuCardProps {
  item: MenuDishItem;
  isAboveFold?: boolean;
  staggerMs?: number;
  fxIndex?: number;
  photoIndex?: number;
  onOpenPhotoIndex?: (index: number) => void;
}

const MenuDishCard = memo(function MenuDishCard({
  item,
  isAboveFold = false,
  staggerMs = 0,
  fxIndex = 0,
  photoIndex,
  onOpenPhotoIndex,
}: MenuCardProps) {
  const { code, t } = useI18n();
  const localized = getLocalizedDish(item, code);
  const fxClass = MENU_FX_VARIANTS[fxIndex % MENU_FX_VARIANTS.length];
  const hasPhoto = Boolean(item.image) && !item.isPhotoPending;
  const imgSources = getMenuImageSources(item.image, "(max-width: 767px) 94vw, 520px", true);
  const lqip = item.image
    ? (LQIP_MENU[item.image] ?? LQIP_MENU[stripAssetQuery(item.image)])
    : undefined;
  const { ref, isVisible } = useRevealInView<HTMLElement>({
    immediate: isAboveFold,
    threshold: 0.02,
    rootMargin: "0px 0px -18px 0px",
  });

  // Lookahead preloader so upcoming menu photos are decoded well before scrolling into view
  useEffect(() => {
    if (!hasPhoto || isAboveFold) return;
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          observer.disconnect();
          void preloadResponsiveImage({
            avifMobile: imgSources.avifMobile,
            avifDesktop: imgSources.avifSrc,
            webpMobile: imgSources.webpMobile,
            webpDesktop: imgSources.src,
            mobileBreakpointW: 480,
            renderedDesktopW: 520,
            mobileVw: 0.94,
          });
        }
      },
      { rootMargin: "0px 0px 1200px 0px", threshold: 0.01 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [hasPhoto, isAboveFold, imgSources.avifMobile, imgSources.avifSrc, imgSources.webpMobile, imgSources.src, ref]);

  if (!hasPhoto) {
    return (
      <article
        ref={ref}
        style={{ transitionDelay: isVisible ? `${staggerMs}ms` : "0ms" }}
        className={`karam-menu-card karam-stagger-reveal ${
          isVisible ? "karam-stagger-reveal--visible" : ""
        } karam-card-glass flex flex-col justify-between self-start rounded-[22px] px-4 py-4 sm:px-5 sm:py-5`}
      >
        <div>
          <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
            <h3 className="karam-typo-rise font-display-serif text-[21px] leading-snug font-bold text-[#fbf0c4] sm:text-[23px]">
              {localized.name}
            </h3>
            <span dir="ltr" className="karam-typo-rise shrink-0 text-[19px] font-bold whitespace-nowrap text-[#e7c673] tabular-nums sm:text-[21px]">
              {item.price}
            </span>
          </div>

          {localized.description && (
            <p className="karam-typo-fade font-body-serif mt-2 text-[15px] leading-relaxed text-[#f3dc93] sm:text-[16px]">
              {localized.description}
            </p>
          )}
        </div>
      </article>
    );
  }

  return (
    <article
      ref={ref}
      className={`${
        isAboveFold || isVisible ? "karam-card-visible " : ""
      }karam-menu-card karam-card-glass flex h-full flex-col overflow-hidden rounded-[26px] transition-shadow duration-200 hover:shadow-[0_18px_40px_rgba(0,0,0,0.42),0_0_0_1px_rgba(255,248,228,0.38)]`}
    >
      {/* Large, crisp, text-free food photograph with GPU directional reveal */}
      <div className="p-2.5 pb-0 sm:p-3 sm:pb-0">
        <button
          type="button"
          onClick={
            photoIndex !== undefined && onOpenPhotoIndex
              ? () => onOpenPhotoIndex(photoIndex)
              : undefined
          }
          aria-label={t.menu.viewPhotoAria(localized.name)}
          style={{ transitionDelay: isVisible ? `${staggerMs}ms` : "0ms" }}
          className={`group relative block aspect-square w-full cursor-pointer overflow-hidden rounded-[9%] karam-adaptive-slot focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fbf0c4] karam-fx ${fxClass} ${
            isAboveFold || isVisible ? "karam-fx--visible" : ""
          }`}
        >
          <SafeImage
            src={imgSources.src ?? item.image}
            lqip={lqip}
            avifSrcSet={imgSources.avifSrcSet}
            webpSrcSet={imgSources.webpSrcSet}
            sizes={imgSources.sizes}
            fallbackSrc={item.image}
            width={960}
            height={960}
            alt={localized.name}
            loading={fxIndex < 4 ? "eager" : "lazy"}
            fetchPriority={isAboveFold && fxIndex < 2 ? "high" : "auto"}
            decoding="async"
            className={`karam-fx-img ${getMenuPhotoClarityClass(item.id)} block h-full w-full object-cover object-center`}
          />
        </button>
      </div>

      {/* Dish name, price/currency, and description (zero overlays on food) */}
      <div className="flex flex-1 flex-col justify-between px-4 pt-3.5 pb-5 sm:px-5 sm:pt-4 sm:pb-6">
        <div>
          <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
            <h3 className="karam-typo-rise font-display-serif text-[21px] leading-snug font-bold text-[#fbf0c4] sm:text-[23px]">
              {localized.name}
            </h3>
            <span dir="ltr" className="karam-typo-rise shrink-0 text-[19px] font-bold whitespace-nowrap text-[#e7c673] tabular-nums sm:text-[21px]">
              {item.price}
            </span>
          </div>

          {localized.description && (
            <p className="karam-typo-fade font-body-serif mt-2.5 text-[15px] leading-relaxed text-[#f3dc93] sm:text-[16px]">
              {localized.description}
            </p>
          )}
        </div>
      </div>
    </article>
  );
});

export function MenuPage({
  menuOpen,
  onOpenMenu,
  selectedLanguage,
  onSelectLanguage,
  onUnconfiguredAction,
}: MenuPageProps) {
  const { code, t } = useI18n();
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [activeTab, setActiveTab] = useState<string>("all");
  const [, startTransition] = useTransition();
  const [visibleCount, setVisibleCount] = useState<number>(INITIAL_SECTION_COUNT);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const sentinelRef = useRef<HTMLDivElement>(null);

  const allSections = useMemo(() => {
    const categories = MENU_CATEGORIES.filter((c) => c.id !== "all");
    if (selectedCategory === "all") {
      return categories
        .map((category) => ({
          category,
          items: MENU_ITEMS.filter((item) => item.categoryId === category.id),
        }))
        .filter((group) => group.items.length > 0);
    }

    const active = categories.find((c) => c.id === selectedCategory);
    if (!active) return [];
    return [
      {
        category: active,
        items: MENU_ITEMS.filter((item) => item.categoryId === active.id),
      },
    ];
  }, [selectedCategory]);

  const visibleSections = useMemo(() => {
    if (selectedCategory !== "all") return allSections;
    return allSections.slice(0, visibleCount);
  }, [allSections, selectedCategory, visibleCount]);

  const hasMoreSections =
    selectedCategory === "all" && visibleCount < allSections.length;

  useEffect(() => {
    if (!hasMoreSections) return;
    const node = sentinelRef.current;
    if (!node) return;
    if (typeof IntersectionObserver === "undefined") {
      setVisibleCount(allSections.length);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisibleCount((prev) =>
            Math.min(prev + SECTION_BATCH_SIZE, allSections.length),
          );
        }
      },
      { rootMargin: "0px 0px 1800px 0px", threshold: 0.01 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [hasMoreSections, allSections.length, visibleCount]);

  // Warm the first 4 visible category dish photos immediately on mount or category change
  useEffect(() => {
    const firstWithPhotos = allSections
      .flatMap((s) => s.items)
      .filter((i) => i.image && !i.isPhotoPending)
      .slice(0, 4);
    for (let idx = 0; idx < firstWithPhotos.length; idx++) {
      const target = getMenuImageSources(firstWithPhotos[idx].image, "(max-width: 767px) 94vw, 520px", true);
      void preloadResponsiveImage({
        avifMobile: target.avifMobile,
        avifDesktop: target.avifSrc,
        webpMobile: target.webpMobile,
        webpDesktop: target.src,
        mobileBreakpointW: 480,
        renderedDesktopW: 520,
        mobileVw: 0.94,
        high: idx < 2,
      });
    }
  }, [allSections]);

  const handleOpenPhotoIndex = useCallback((index: number) => {
    setLightboxIndex(index);
  }, []);

  const lightboxItems = useMemo(() => {
    const list: Array<{
      id: string;
      image: string;
      alt: string;
      caption: string;
      price: string;
      roundCorners: boolean;
      imgClassName?: string;
    }> = [];
    for (const section of allSections) {
      for (const item of section.items) {
        if (item.image && !item.isPhotoPending) {
          const localized = getLocalizedDish(item, code);
          list.push({
            id: item.id,
            image: item.image,
            alt: localized.name,
            caption: localized.name,
            price: item.price,
            roundCorners: true,
            imgClassName: getMenuPhotoClarityClass(item.id),
          });
        }
      }
    }
    return list;
  }, [allSections, code]);

  const photoIndexById = useMemo(() => {
    const map = new Map<string, number>();
    lightboxItems.forEach((item, index) => {
      map.set(item.id, index);
    });
    return map;
  }, [lightboxItems]);

  return (
    <div className="karam-page-bg relative flex min-h-[100dvh] flex-col justify-between overflow-x-clip">
      {/* Top Header: White Hamburger + Golden English Pill */}
      <div className="relative z-30">
        <Header
          menuOpen={menuOpen}
          onOpenMenu={onOpenMenu}
          selectedLanguage={selectedLanguage}
          onSelectLanguage={onSelectLanguage}
        />
      </div>

      {/* Main Content */}
      <main className="relative z-20 mx-auto w-full max-w-[560px] flex-1 px-3.5 pt-0 pb-8 sm:px-6 md:max-w-[960px] lg:max-w-[1060px]">
        {/* Top-center Emblem + KARAM BEIRUT + Diamond Divider */}
        <div className="-mt-8 flex flex-col items-center text-center sm:-mt-10">
          <Link
            to="/"
            aria-label={t.meta.returnHomeAria}
            className="flex flex-col items-center focus-visible:outline-2 focus-visible:outline-[#f5c928]"
          >
            <img
              src="/assets/optimized/brand/karam-emblem.webp"
              width={320}
              height={286}
              alt={t.about.emblemAlt}
              className="h-auto w-[96px] drop-shadow-[0_4px_10px_rgba(0,0,0,0.45)] sm:w-[116px]"
            />
            <span className="font-display-serif karam-gold-text mt-1 text-[32px] leading-none font-bold tracking-[0.06em] sm:text-[38px]">
              KARAM
            </span>
            <span className="font-display-serif karam-gold-text mt-0.5 text-[14px] leading-none font-semibold tracking-[0.42em] sm:text-[16px]">
              BEIRUT
            </span>
          </Link>

          {/* Horizontal Gold Line with Central Hollow Diamond */}
          <div className="mt-2.5 flex w-full max-w-[230px] items-center gap-2.5 sm:max-w-[280px]">
            <span className="karam-gold-line flex-1" aria-hidden="true" />
            <span
              aria-hidden="true"
              className="h-2.5 w-2.5 rotate-45 border-[1.5px] border-[#e7c673] bg-[#002b20]"
            />
            <span className="karam-gold-line-right flex-1" aria-hidden="true" />
          </div>

          {/* Script "Our Menu" Heading + Golden Swoop */}
          <h1
            className="mt-2 flex flex-wrap justify-center gap-x-[0.22em] text-[48px] leading-none font-bold italic drop-shadow-[0_3px_10px_rgba(0,0,0,0.6)] sm:mt-3 sm:text-[62px]"
            style={{ fontFamily: '"Lobster Two", Georgia, serif' }}
          >
            <MaskedTextReveal text={t.menu.ourWord} mode="block" immediate className="text-[#fcf0c6]" />
            <MaskedTextReveal
              text={t.menu.menuWord}
              mode="block"
              immediate
              delayMs={120}
              className="text-[#e7c673]"
            />
          </h1>

          <svg
            viewBox="0 0 260 18"
            className="mt-0.5 h-3 w-[210px] sm:h-3.5 sm:w-[270px]"
            fill="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="ourMenuSwoop" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#c99d4a" stopOpacity="0.1" />
                <stop offset="30%" stopColor="#fbf0c4" stopOpacity="1" />
                <stop offset="70%" stopColor="#e7c673" stopOpacity="1" />
                <stop offset="100%" stopColor="#c99d4a" stopOpacity="0.1" />
              </linearGradient>
            </defs>
            <path
              d="M6 12 C 82 2, 178 15, 254 6"
              stroke="url(#ourMenuSwoop)"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
          </svg>

          {/* Two-line Serif Subtitle */}
          <p className="font-body-serif mt-2 text-[16px] leading-snug text-[#f3dc93] sm:text-[18px]">
            <MaskedTextReveal text={t.menu.subtitleLine1} mode="block" immediate delayMs={160} />
            <br />
            <MaskedTextReveal text={t.menu.subtitleLine2} mode="block" immediate delayMs={230} />
          </p>
        </div>

        {/* Category Filter Pills — localized English / Arabic */}
        <div
          role="tablist"
          aria-label={t.menu.categoriesAria}
          className="mt-5 flex items-center gap-2 overflow-x-auto pb-1.5 sm:mx-auto sm:flex-wrap sm:justify-center sm:gap-2.5 sm:overflow-visible"
        >
          {MENU_CATEGORIES.map((category) => {
            const active = activeTab === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setActiveTab(category.id);
                  setLightboxIndex(null);
                  startTransition(() => {
                    setSelectedCategory(category.id);
                    if (category.id === "all") {
                      setVisibleCount(INITIAL_SECTION_COUNT);
                    }
                  });
                }}
                className={`flex h-9 shrink-0 items-center justify-center rounded-full px-3.5 text-[13px] whitespace-nowrap transition-transform duration-100 active:scale-95 sm:h-10 sm:px-4.5 sm:text-[14px] ${
                  active
                    ? "karam-gold-btn karam-no-sheen font-bold text-[#1a1204]"
                    : "karam-liquid-pill font-semibold text-[#fbf0c4]"
                }`}
              >
                {getCategoryLabel(category.id, code)}
              </button>
            );
          })}
        </div>

        {/* Grouped Menu Sections — large full-width cards on mobile, 2-column grid on desktop */}
        <div className="mt-6 space-y-9 sm:mt-8 sm:space-y-12">
          {visibleSections.map(({ category, items }, sectionIdx) => {
            const categoryTitle = getCategoryLabel(category.id, code);
            return (
            <section
              key={category.id}
              aria-labelledby={`menu-section-${category.id}`}
            >
              {/* Category heading with gold diamond lines */}
              <div className="mb-4 flex items-center justify-center gap-3 sm:mb-6 sm:gap-5">
                <span className="karam-gold-line max-w-[90px] flex-1 sm:max-w-[160px]" aria-hidden="true" />
                <h2
                  id={`menu-section-${category.id}`}
                  className="text-center text-[25px] font-bold tracking-wide text-[#fbf0c4] drop-shadow-[0_2px_8px_rgba(0,0,0,0.65)] sm:text-[31px]"
                >
                  <MaskedTextReveal text={categoryTitle} mode="block" />
                </h2>
                <span className="karam-gold-line-right max-w-[90px] flex-1 sm:max-w-[160px]" aria-hidden="true" />
              </div>

              <div className="grid grid-cols-1 gap-6 sm:gap-7 md:grid-cols-2 md:gap-8">
                {items.map((item, itemIdx) => {
                  const photoIdx = photoIndexById.get(item.id);
                  return (
                    <MenuDishCard
                      key={item.id}
                      item={item}
                      isAboveFold={sectionIdx === 0 && itemIdx < 2}
                      staggerMs={(itemIdx % 2) * 55}
                      fxIndex={sectionIdx * 3 + itemIdx}
                      photoIndex={photoIdx}
                      onOpenPhotoIndex={handleOpenPhotoIndex}
                    />
                  );
                })}
              </div>
            </section>
            );
          })}
        </div>

        {/* Invisible sentinel for progressive section loading */}
        {hasMoreSections && (
          <div
            ref={sentinelRef}
            aria-hidden="true"
            className="h-10 w-full"
          />
        )}
      </main>

      {/* Bottom Footer matching Reference: Flanking Gold Lines + 3 Social Buttons + Copyright */}
      <footer className="relative z-20 mx-auto w-full max-w-[540px] px-6 pt-3 pb-7 text-center sm:max-w-[760px] sm:pb-9">
        <div className="flex items-center justify-center gap-3.5 sm:gap-5">
          <div className="flex max-w-[90px] flex-1 items-center sm:max-w-[140px]" aria-hidden="true">
            <span className="h-[2px] flex-1 rounded-full bg-gradient-to-r from-transparent to-[#e7c673]" />
            <span className="h-1.5 w-1.5 rotate-45 bg-[#e7c673]" />
          </div>

          <SocialLinks onUnconfiguredAction={onUnconfiguredAction} />

          <div className="flex max-w-[90px] flex-1 items-center sm:max-w-[140px]" aria-hidden="true">
            <span className="h-1.5 w-1.5 rotate-45 bg-[#e7c673]" />
            <span className="h-[2px] flex-1 rounded-full bg-gradient-to-l from-transparent to-[#e7c673]" />
          </div>
        </div>

        <StaggerItem delayMs={60}>
          <p className="karam-typo-rise mt-3 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-[13px] font-medium text-[#f3dc93] sm:text-sm">
            <span>{t.menu.rights}</span>
            <span aria-hidden="true" className="opacity-60">
              ·
            </span>
            <button
              type="button"
              onClick={openCookiePreferences}
              className="underline decoration-[#e7c673]/55 underline-offset-2 transition hover:text-[#fbf0c4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e7c673]"
            >
              {t.cookies.preferences}
            </button>
          </p>
        </StaggerItem>
      </footer>

      <DishLightbox
        items={lightboxItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </div>
  );
}
