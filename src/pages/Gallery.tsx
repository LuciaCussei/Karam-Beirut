import { memo, useEffect, useMemo, useState } from "react";
import { DishLightbox } from "../components/DishLightbox";
import { Footer } from "../components/Footer";
import { Header } from "../components/Header";
import { MaskedTextReveal, ParallaxFrame, useRevealInView } from "../components/Motion";
import { SafeImage } from "../components/SafeImage";
import { GALLERY_PHOTOS, type GalleryPhoto } from "../data/dishes";
import { LQIP_HOME } from "../data/lqipHome";
import { LQIP_MENU } from "../data/lqipMenu";
import { useI18n } from "../i18n/I18nContext";
import { getGalleryImageSources, stripAssetQuery } from "../utils/imagePaths";
import { preloadResponsiveImage } from "../utils/imagePreloader";
import { getMenuPhotoClarityClass } from "../utils/menuPhotoClarity";

interface GalleryPageProps {
  menuOpen: boolean;
  onOpenMenu: () => void;
  selectedLanguage: string;
  onSelectLanguage: (code: string) => void;
  onUnconfiguredAction: (title: string, message: string) => void;
}

const GALLERY_FX = [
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

const GalleryTile = memo(function GalleryTile({
  photo,
  idx,
  onOpen,
}: {
  photo: GalleryPhoto;
  idx: number;
  onOpen: (index: number) => void;
}) {
  const { t } = useI18n();
  const { ref, isVisible } = useRevealInView<HTMLButtonElement>({
    immediate: idx < 4,
    threshold: 0.02,
    rootMargin: "0px 0px -18px 0px",
  });
  const fxClass = GALLERY_FX[idx % GALLERY_FX.length];
  const staggerMs = idx < 4 ? idx * 35 : 0;

  const sources = getGalleryImageSources(photo.image);
  const lqip =
    LQIP_HOME[photo.image] ??
    LQIP_MENU[photo.image] ??
    LQIP_MENU[stripAssetQuery(photo.image)] ??
    LQIP_HOME[sources.src];
  const isMenuRef = photo.image.startsWith("/assets/menu-real/");
  const menuDishId = isMenuRef ? photo.image.slice("/assets/menu-real/".length).replace(/\.webp(?:\?.*)?$/, "") : "";
  const clarityClass = isMenuRef ? getMenuPhotoClarityClass(menuDishId) : "";

  useEffect(() => {
    if (idx < 4) return;
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          observer.disconnect();
          const avifParts = sources.avifSrcSet?.split(",").map((s) => s.trim().split(" ")[0]);
          const webpParts = sources.webpSrcSet?.split(",").map((s) => s.trim().split(" ")[0]);
          void preloadResponsiveImage({
            avifMobile: avifParts?.[0] ?? sources.avifSrc,
            avifDesktop: avifParts?.[1] ?? avifParts?.[0] ?? sources.avifSrc,
            webpMobile: webpParts?.[0] ?? sources.src,
            webpDesktop: webpParts?.[1] ?? sources.src,
          });
        }
      },
      { rootMargin: "0px 0px 1200px 0px", threshold: 0.01 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [idx, ref, sources.avifSrc, sources.avifSrcSet, sources.src, sources.webpSrcSet]);

  return (
    <button
      ref={ref}
      type="button"
      onClick={() => onOpen(idx)}
      aria-label={t.gallery.openImageAria(photo.alt)}
      style={{ transitionDelay: isVisible ? `${staggerMs}ms` : "0ms" }}
      className={`karam-dish-card karam-fx ${fxClass} ${
        isVisible ? "karam-fx--visible" : ""
      } group relative aspect-[4/5] overflow-hidden border border-[#e7c673]/55 karam-adaptive-slot focus-visible:outline-2 focus-visible:outline-[#fbf0c4]`}
    >
      <ParallaxFrame strength={8}>
        <SafeImage
          src={sources.src}
          fallbackSrc={sources.fallbackSrc}
          lqip={lqip}
          avifSrc={sources.avifSrc}
          avifSrcSet={sources.avifSrcSet}
          avifMedia={sources.avifMedia}
          webpSrcSet={sources.webpSrcSet}
          sizes={sources.sizes}
          width={480}
          height={600}
          alt={photo.alt}
          referrerPolicy="no-referrer"
          loading={idx < 4 ? "eager" : "lazy"}
          fetchPriority={idx < 2 ? "high" : "auto"}
          decoding="async"
          className={`karam-fx-img h-full w-full object-cover ${clarityClass}`}
        />
      </ParallaxFrame>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] ring-1 ring-inset ring-[#fbf0c4]/12 transition-opacity duration-500 group-hover:opacity-100"
      />
    </button>
  );
});

export function GalleryPage({
  menuOpen,
  onOpenMenu,
  selectedLanguage,
  onSelectLanguage,
  onUnconfiguredAction,
}: GalleryPageProps) {
  const { t } = useI18n();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const lightboxItems = useMemo(
    () =>
      GALLERY_PHOTOS.map((photo) => {
        const isMenuRef = photo.image.startsWith("/assets/menu-real/");
        const menuDishId = isMenuRef
          ? photo.image.slice("/assets/menu-real/".length).replace(/\.webp(?:\?.*)?$/, "")
          : "";
        return {
          id: photo.id,
          image: photo.image,
          alt: photo.alt,
          imgClassName: isMenuRef ? getMenuPhotoClarityClass(menuDishId) : undefined,
        };
      }),
    [],
  );

  return (
    <div className="karam-page-bg flex flex-col justify-between">
      <div>
        <Header
          menuOpen={menuOpen}
          onOpenMenu={onOpenMenu}
          selectedLanguage={selectedLanguage}
          onSelectLanguage={onSelectLanguage}
          showHomeLink
        />

        <main className="relative z-10 mx-auto max-w-5xl px-4 pt-2 pb-10 sm:px-6 sm:pt-4">
          <div className="flex flex-col items-center text-center">
            <img
              src="/assets/optimized/brand/karam-emblem.webp"
              width={320}
              height={286}
              decoding="async"
              alt={t.about.emblemAlt}
              className="karam-hero-emblem-enter h-auto w-20 sm:w-24"
            />
            <div className="mt-2 flex items-center justify-center gap-3 sm:gap-5">
              <span className="karam-gold-line karam-hero-divider-left w-12 sm:w-24" aria-hidden="true" />
              <h1 className="font-display-serif karam-gold-text text-3xl font-bold tracking-wider sm:text-5xl">
                <MaskedTextReveal text={t.gallery.title} mode="words" immediate />
              </h1>
              <span className="karam-gold-line-right karam-hero-divider-right w-12 sm:w-24" aria-hidden="true" />
            </div>
            <p className="mt-2 text-base font-medium text-[#f3dc93]">
              <MaskedTextReveal
                text={t.gallery.subtitle}
                mode="block"
                immediate
                delayMs={85}
              />
            </p>
          </div>

          {/* Pure Reference Photo Gallery — zero dish names, zero prices */}
          <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4.5">
            {GALLERY_PHOTOS.map((photo, idx) => (
              <GalleryTile
                key={photo.id}
                photo={photo}
                idx={idx}
                onOpen={setLightboxIndex}
              />
            ))}
          </div>
        </main>
      </div>

      <Footer onUnconfiguredAction={onUnconfiguredAction} showSubNav />

      <DishLightbox
        items={lightboxItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </div>
  );
}
