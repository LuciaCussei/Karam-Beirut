import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import {
  HERO_SLIDES,
  SYNC_CROSSFADE_MS,
  useBackgroundSync,
} from "../context/BackgroundSyncContext";
import { LQIP_HOME } from "../data/lqipHome";
import { RESTAURANT_CONFIG } from "../data/restaurant";
import { useI18n } from "../i18n/I18nContext";
import { Header } from "./Header";
import { MagneticButton, ParallaxFrame } from "./Motion";

interface HeroProps {
  menuOpen: boolean;
  onOpenMenu: () => void;
  selectedLanguage: string;
  onSelectLanguage: (code: string) => void;
}

export function Hero({
  menuOpen,
  onOpenMenu,
  selectedLanguage,
  onSelectLanguage,
}: HeroProps) {
  const navigate = useNavigate();
  const { t } = useI18n();
  const { heroSlideIndex } = useBackgroundSync();
  const [mountFountainSlide, setMountFountainSlide] = useState(false);

  // Defer downloading the invisible 2nd hero photo so the primary hero opens instantaneously
  useEffect(() => {
    if (heroSlideIndex === 1) {
      setMountFountainSlide(true);
      return;
    }
    const timer = window.setTimeout(() => {
      setMountFountainSlide(true);
    }, 4200);
    return () => window.clearTimeout(timer);
  }, [heroSlideIndex]);

  const exteriorSlide = HERO_SLIDES[0];
  const fountainSlide = HERO_SLIDES[1];
  const heroLqip = LQIP_HOME["/assets/optimized/brand/hero-exterior-v2.webp"];

  return (
    <section
      aria-label={t.hero.heroAria}
      className="relative z-10 w-full overflow-x-clip bg-[#001610]"
    >
      {/* Grand full-bleed Hero container meeting the slideshow section at an exact 0px seam */}
      <div className="relative h-[92svh] min-h-[620px] max-h-[1080px] w-full sm:h-[96svh] md:h-[100svh] md:min-h-[760px] md:max-h-[1160px]">
        <div
          className="absolute inset-0 overflow-hidden bg-[#001610] bg-cover bg-center"
          style={heroLqip ? { backgroundImage: `url("${heroLqip}")`, backgroundPosition: exteriorSlide.position } : undefined}
        >
          <ParallaxFrame strength={14}>
            <div className="karam-hero-media-settle relative h-full w-full">
              <div className="karam-hero-kenburns relative h-full w-full">
              <picture className="block h-full w-full">
                {exteriorSlide.avifSrcSet && (
                  <source
                    type="image/avif"
                    srcSet={exteriorSlide.avifSrcSet}
                    sizes={exteriorSlide.sizes}
                  />
                )}
                <img
                  src={exteriorSlide.src}
                  srcSet={exteriorSlide.srcSet}
                  sizes={exteriorSlide.sizes}
                  width={1086}
                  height={1448}
                  alt={t.hero.exteriorAlt}
                  fetchPriority="high"
                  loading="eager"
                  decoding="async"
                  onError={(e) => {
                    const img = e.currentTarget;
                    if (!img.dataset.fallback) {
                      img.dataset.fallback = "1";
                      img.removeAttribute("srcset");
                      img.src = "/assets/optimized/brand/hero-exterior-v2.webp";
                    }
                  }}
                  style={{ objectPosition: exteriorSlide.position }}
                  className="h-full w-full object-cover"
                />
              </picture>

              {mountFountainSlide && (
                <picture className="pointer-events-none absolute inset-0 block h-full w-full">
                  {fountainSlide.avifSrcSet && (
                    <source
                      type="image/avif"
                      srcSet={fountainSlide.avifSrcSet}
                      sizes={fountainSlide.sizes}
                    />
                  )}
                  <img
                    src={fountainSlide.src}
                    srcSet={fountainSlide.srcSet}
                    sizes={fountainSlide.sizes}
                    width={1254}
                    height={1254}
                    alt={t.hero.fountainAlt}
                    loading="lazy"
                    decoding="async"
                    aria-hidden="true"
                    onError={(e) => {
                      const img = e.currentTarget;
                      if (!img.dataset.fallback) {
                        img.dataset.fallback = "1";
                        img.removeAttribute("srcset");
                        img.src = "/assets/optimized/brand/hero-dubai-fountain-v2.webp";
                      }
                    }}
                    style={{
                      objectPosition: fountainSlide.position,
                      opacity: heroSlideIndex === 1 ? 1 : 0,
                      transitionDuration: `${SYNC_CROSSFADE_MS}ms`,
                    }}
                    className="karam-hero-slide-sync pointer-events-none absolute inset-0 h-full w-full object-cover"
                  />
                </picture>
              )}
              </div>
            </div>
          </ParallaxFrame>

          {/* Delicate luminous shading keeping golden facade vivid while grounding lower edge seamlessly */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(0, 14, 10, 0.08) 0%, rgba(0, 0, 0, 0) 34%, rgba(0, 18, 12, 0.08) 68%, rgba(0, 22, 16, 0.34) 88%, rgba(0, 22, 16, 0.56) 100%)",
            }}
          />
        </div>

        {/* Continuous bottom atmospheric edge veil matching .karam-cinema-bg__veil--section top */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-28 sm:h-36"
          style={{
            background:
              "linear-gradient(180deg, rgba(0, 22, 16, 0) 0%, rgba(0, 22, 16, 0.32) 60%, rgba(0, 22, 16, 0.56) 100%)",
          }}
        />

        {/* Floating dark translucent pill bar with gold crest, wordmark, language selector, and 3-bar menu button */}
        <Header
          menuOpen={menuOpen}
          onOpenMenu={onOpenMenu}
          selectedLanguage={selectedLanguage}
          onSelectLanguage={onSelectLanguage}
          overlayOnHero
        />

        {/* Center Hero lockup positioned across the glass doorway matching the reference image */}
        <div className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center px-3 pt-28 text-center sm:pt-36 md:pt-44">
          <div className="pointer-events-auto relative flex w-full max-w-[680px] flex-col items-center px-2 py-3 sm:px-6">
            {/* Soft invisible contrast lift behind lettering so champagne-gold script reads crisply over bright glass */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 -top-2 bottom-0 -z-10 rounded-full"
              style={{
                background:
                  "radial-gradient(ellipse at center, rgba(0, 20, 15, 0.56) 0%, rgba(0, 20, 15, 0.28) 48%, rgba(0, 20, 15, 0) 76%)",
              }}
            />

            <h1
              aria-label={RESTAURANT_CONFIG.name}
              className="flex flex-col items-center select-none"
            >
              <span className="karam-hero-champagne-gold karam-hero-line-1 inline-block px-5 pt-2 pb-1 text-[clamp(3.9rem,16vw,7.4rem)] leading-[0.88] tracking-[0.01em] sm:px-7">
                Karam
              </span>
              <span className="karam-hero-champagne-gold karam-hero-line-2 -mt-3 inline-block translate-x-6 px-5 pt-1 pb-2 text-[clamp(3.4rem,13.8vw,6.4rem)] leading-[0.9] tracking-[0.01em] sm:-mt-5 sm:translate-x-10 sm:px-7">
                Beirut
              </span>
            </h1>

            {/* Horizontal champagne-gold lines framing the centered circular gold crest */}
            <div className="mt-2.5 flex w-[84%] max-w-[440px] items-center gap-3 sm:mt-3.5 sm:gap-4">
              <span
                aria-hidden="true"
                className="karam-hero-divider-left h-[2.5px] flex-1 rounded-full bg-gradient-to-r from-[#c99d4a]/45 via-[#e7c673] to-[#fbf0c4] shadow-[0_2px_6px_rgba(0,0,0,0.35)]"
              />
              <div className="karam-hero-emblem-enter flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#1a1408]/72 p-1 ring-[2.5px] ring-[#e7c673] shadow-[0_3px_14px_rgba(0,0,0,0.5)] sm:h-14 sm:w-14">
                <img
                  src="/assets/optimized/brand/karam-emblem.webp"
                  width={320}
                  height={286}
                  decoding="async"
                  alt=""
                  aria-hidden="true"
                  className="h-full w-full object-contain"
                />
              </div>
              <span
                aria-hidden="true"
                className="karam-hero-divider-right h-[2.5px] flex-1 rounded-full bg-gradient-to-l from-[#c99d4a]/45 via-[#e7c673] to-[#fbf0c4] shadow-[0_2px_6px_rgba(0,0,0,0.35)]"
              />
            </div>

            {/* Shining luxury gold-bar CTA button */}
            <div className="karam-hero-cta-enter mt-4 sm:mt-5">
              <MagneticButton>
                <button
                  type="button"
                  onClick={() => navigate("/menu")}
                  className="karam-gold-btn group inline-flex items-center justify-center gap-2 rounded-full px-8 py-2.5 text-[15px] font-bold tracking-[0.02em] text-[#1a1204] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#fbf0c4] sm:px-11 sm:py-3 sm:text-[18px]"
                >
                  <span>{t.hero.exploreMenu}</span>
                  <ArrowRight
                    className="h-4.5 w-4.5 stroke-[2.4] text-[#1a1204] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1 sm:h-5 sm:w-5"
                    aria-hidden="true"
                  />
                </button>
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
