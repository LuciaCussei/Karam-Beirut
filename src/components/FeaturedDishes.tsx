import { memo, useEffect, useMemo, useState } from "react";
import { LQIP_HOME } from "../data/lqipHome";
import { useI18n } from "../i18n/I18nContext";
import { getFeaturedDishAlt } from "../i18n/featuredDishAlts";
import { getCinematicSources } from "../utils/imagePaths";
import { preloadResponsiveImage } from "../utils/imagePreloader";
import { DishLightbox } from "./DishLightbox";
import { MaskedTextReveal, ParallaxFrame, useRevealInView } from "./Motion";
import { SafeImage } from "./SafeImage";

interface CinematicDish {
  id: string;
  image: string;
  alt: string;
  /** Focuses food cleanly inside uniform tall rounded frames (avoiding vertical collage dividers) */
  objectPositionClass?: string;
  /** Optional natural-proportion frame override so added photographs are never distorted or cropped */
  frameClass?: string;
  /** Natural image dimensions to prevent layout shift */
  width: number;
  height: number;
  /** Optional subtle parallax amplitude tailored to card height */
  parallaxStrength?: number;
}

/**
 * Curated featured dish photographs served as optimized WebP assets from /assets/optimized/cinematic/.
 */
const CINEMATIC_DISHES: CinematicDish[] = [
  {
    id: "featured-batch-1",
    image: "/assets/optimized/cinematic/featured-batch-1.webp",
    alt: "Assorted Lebanese pastries (kibbeh, sambousek, cheese rolls) and charcoal mixed grills at Karam Beirut",
    frameClass: "block aspect-[2/3] w-full max-w-[840px]",
    width: 960,
    height: 1440,
    parallaxStrength: 12,
  },
  {
    id: "featured-batch-2",
    image: "/assets/optimized/cinematic/featured-batch-2.webp",
    alt: "Fresh tabbouleh, hot cast-iron skillets with manakish, and full Lebanese breakfast on the terrace",
    frameClass: "block aspect-[3/4] sm:aspect-[960/1050] w-full max-w-[840px]",
    width: 960,
    height: 1050,
    parallaxStrength: 10,
  },
  {
    id: "featured-batch-3",
    image: "/assets/optimized/cinematic/featured-batch-3.webp",
    alt: "Grilled jumbo shrimp with charred lemon, shredded carrot, crisp lettuce, and signature sauces",
    frameClass: "block aspect-[4/5] sm:aspect-[960/1035] w-full max-w-[840px]",
    width: 960,
    height: 1035,
    parallaxStrength: 10,
  },
  {
    id: "featured-batch-4",
    image: "/assets/optimized/cinematic/featured-batch-4.webp",
    alt: "Lebanese hot starters platter paired with fresh tabbouleh and creamy hummus with chickpeas",
    frameClass: "block aspect-[3/4] sm:aspect-[960/1111] w-full max-w-[840px]",
    width: 960,
    height: 1111,
    parallaxStrength: 10,
  },
  {
    id: "featured-batch-5",
    image: "/assets/optimized/cinematic/featured-batch-5.webp",
    alt: "Close-up of charcoal-grilled Lebanese kafta with sumac lemon, fresh parsley, onions, and roasted tomato",
    frameClass: "block aspect-[2/3] w-full max-w-[840px]",
    width: 960,
    height: 1440,
    parallaxStrength: 12,
  },
  {
    id: "featured-batch-6",
    image: "/assets/optimized/cinematic/featured-batch-6.webp",
    alt: "Stuffed grape leaves (warak enab) glazed with olive oil, pomegranate seeds, mint, and garden salad",
    frameClass: "block aspect-[1/1] sm:aspect-[4/3] w-full max-w-[920px]",
    width: 960,
    height: 720,
    parallaxStrength: 8,
  },
  {
    id: "featured-batch-7",
    image: "/assets/optimized/cinematic/featured-batch-7.webp",
    alt: "Grilled chicken wings with toasted Arabic flatbread, golden fries, garlic dip, and dipping sauces",
    frameClass: "block aspect-[1/1] sm:aspect-[4/3] w-full max-w-[920px]",
    objectPositionClass: "object-[32%_50%]",
    width: 960,
    height: 720,
    parallaxStrength: 8,
  },
  {
    id: "featured-batch-8",
    image: "/assets/optimized/cinematic/featured-batch-8.webp",
    alt: "Vibrant beetroot salad with red onion, pomegranate seeds, sesame, radish, and crisp lettuce",
    frameClass: "block aspect-[1/1] sm:aspect-[4/3] w-full max-w-[920px]",
    width: 960,
    height: 720,
    parallaxStrength: 8,
  },
  {
    id: "featured-batch-9",
    image: "/assets/optimized/cinematic/featured-batch-9.webp",
    alt: "Beetroot salad paired with crispy falafel, lemon wedges, sesame bread, and pomegranate",
    frameClass: "block aspect-[4/5] sm:aspect-[960/990] w-full max-w-[840px]",
    width: 960,
    height: 990,
    parallaxStrength: 10,
  },
  {
    id: "featured-batch-10",
    image: "/assets/optimized/cinematic/featured-batch-10.webp",
    alt: "Four golden crispy Lebanese cheese rolls served on fresh green lettuce",
    frameClass: "block aspect-[4/5] sm:aspect-[960/1030] w-full max-w-[840px]",
    width: 960,
    height: 1030,
    parallaxStrength: 10,
  },
  {
    id: "featured-batch-11",
    image: "/assets/optimized/cinematic/featured-batch-11.webp",
    alt: "Chilled pomegranate juice with ice paired with crispy fried kibbeh and chicken liver with lemon molasses",
    frameClass: "block aspect-[4/5] sm:aspect-[960/1026] w-full max-w-[840px]",
    width: 960,
    height: 1026,
    parallaxStrength: 10,
  },
  {
    id: "featured-batch-12",
    image: "/assets/optimized/cinematic/featured-batch-12.webp",
    alt: "Crispy golden kataifi-wrapped shrimp rolls served over fresh lettuce with cherry tomatoes and grilled mushrooms",
    frameClass: "block aspect-[4/5] sm:aspect-[960/1026] w-full max-w-[840px]",
    width: 960,
    height: 1026,
    parallaxStrength: 10,
  },
  {
    id: "featured-batch-13",
    image: "/assets/optimized/cinematic/featured-batch-13.webp",
    alt: "Traditional Lebanese makanek sausages glazed in pomegranate molasses with toasted pine nuts and fresh mint",
    frameClass: "block aspect-[3/4] sm:aspect-[960/1118] w-full max-w-[840px]",
    width: 960,
    height: 1118,
    parallaxStrength: 10,
  },
  {
    id: "featured-batch-14",
    image: "/assets/optimized/cinematic/featured-batch-14.webp",
    alt: "Charcoal-grilled kafta skewers with flatbread and fries paired with creamy baba ghanoush topped with pomegranate seeds",
    frameClass: "block aspect-[3/4] sm:aspect-[960/1125] w-full max-w-[840px]",
    width: 960,
    height: 1125,
    parallaxStrength: 10,
  },
  {
    id: "featured-batch-15",
    image: "/assets/optimized/cinematic/featured-batch-15.webp",
    alt: "Grilled chicken shish tawook with toasted spiced flatbread, golden fries, roasted tomato, onion, and green pepper",
    frameClass: "block aspect-[4/5] sm:aspect-[960/1027] w-full max-w-[840px]",
    width: 960,
    height: 1027,
    parallaxStrength: 10,
  },
  {
    id: "featured-batch-16",
    image: "/assets/optimized/cinematic/featured-batch-16.webp",
    alt: "Lebanese desserts featuring golden kunafa and white osmaliyeh topped with pistachios, fresh strawberries, and pomegranate seeds",
    frameClass: "block aspect-[3/4] sm:aspect-[960/1132] w-full max-w-[840px]",
    width: 960,
    height: 1132,
    parallaxStrength: 10,
  },
  {
    id: "featured-batch-17",
    image: "/assets/optimized/cinematic/featured-batch-17.webp",
    alt: "Charcoal-grilled kafta skewers served over spiced flatbread with fresh parsley, red onion, roasted tomato, and lemon",
    frameClass: "block aspect-[4/5] sm:aspect-[960/1027] w-full max-w-[840px]",
    width: 960,
    height: 1027,
    parallaxStrength: 10,
  },
  {
    id: "featured-batch-18",
    image: "/assets/optimized/cinematic/featured-batch-18.webp",
    alt: "Fresh Lebanese tabbouleh salad with chopped parsley, tomato, lemon slice, romaine lettuce, and extra virgin olive oil",
    frameClass: "block aspect-[3/4] w-full max-w-[840px]",
    width: 960,
    height: 1280,
    parallaxStrength: 12,
  },
  {
    id: "featured-batch-19",
    image: "/assets/optimized/cinematic/featured-batch-19.webp",
    alt: "Full Lebanese breakfast spread with skillet eggs, shrimp, labneh, hummus, omelette, croissants, olives, and fresh vegetables",
    frameClass: "block aspect-[4/5] sm:aspect-[960/989] w-full max-w-[840px]",
    width: 960,
    height: 989,
    parallaxStrength: 10,
  },
  {
    id: "featured-batch-20",
    image: "/assets/optimized/cinematic/featured-batch-20.webp",
    alt: "Arugula and grilled halloumi cheese salad with radish, tomato, and pomegranate molasses dressing",
    frameClass: "block aspect-[3/4] sm:aspect-[960/1132] w-full max-w-[840px]",
    width: 960,
    height: 1132,
    parallaxStrength: 10,
  },
  {
    id: "featured-batch-21",
    image: "/assets/optimized/cinematic/featured-batch-21.webp",
    alt: "Halawet el Jibn filled with ashta cream, chopped pistachios, and candied fruit",
    frameClass: "block aspect-[3/4] w-full max-w-[840px]",
    width: 960,
    height: 1280,
    parallaxStrength: 12,
  },
  {
    id: "featured-batch-22",
    image: "/assets/optimized/cinematic/featured-batch-22.webp",
    alt: "Lebanese Ghazal el Banat dessert with ice cream, chocolate sauce, and chopped pistachios",
    frameClass: "block aspect-[3/4] w-full max-w-[840px]",
    width: 960,
    height: 1280,
    parallaxStrength: 12,
  },
  {
    id: "featured-expansion-1",
    image: "/assets/optimized/cinematic/featured-expansion-1.webp",
    alt: "Warm Lebanese mezze spread in cast-iron skillets with shrimp, calamari, makanek, wings, rolls, batata harra, and olives",
    frameClass: "block aspect-[3/4] sm:aspect-[4/5] w-full max-w-[840px]",
    width: 960,
    height: 1200,
    parallaxStrength: 12,
  },
  {
    id: "featured-expansion-2",
    image: "/assets/optimized/cinematic/featured-expansion-2.webp",
    alt: "Full Lebanese breakfast on the terrace with hummus, labneh, fresh pita, zaatar manakish, salads, and fresh juices",
    frameClass: "block aspect-[3/4] sm:aspect-[4/5] w-full max-w-[840px]",
    width: 960,
    height: 1136,
    parallaxStrength: 12,
  },
  {
    id: "featured-expansion-3",
    image: "/assets/optimized/cinematic/featured-expansion-3.webp",
    alt: "Creamy traditional hummus with whole chickpeas, extra virgin olive oil, paprika, and fresh mint",
    frameClass: "block aspect-[5/4] sm:aspect-[16/9] w-full max-w-[960px]",
    width: 1200,
    height: 676,
    parallaxStrength: 7,
  },
  {
    id: "featured-expansion-4",
    image: "/assets/optimized/cinematic/featured-expansion-4.webp",
    alt: "Lebanese table with freshly baked pita bread, hummus with meat and pine nuts, and skillet eggs",
    frameClass: "block aspect-[5/4] sm:aspect-[16/9] w-full max-w-[960px]",
    width: 960,
    height: 540,
    parallaxStrength: 7,
  },
  {
    id: "featured-expansion-5",
    image: "/assets/optimized/cinematic/featured-expansion-5.webp",
    alt: "Lebanese mezze feast with hummus, beetroot mutabal, baba ghanoush, sesame pita, grilled skewers, and fresh salads",
    frameClass: "block aspect-[3/4] sm:aspect-[4/5] w-full max-w-[840px]",
    width: 960,
    height: 1152,
    parallaxStrength: 12,
  },
];

interface RevealSlideProps {
  dish: CinematicDish;
  index: number;
  onOpen: (index: number) => void;
}

const RevealSlide = memo(function RevealSlide({ dish, index, onOpen }: RevealSlideProps) {
  const { code, t } = useI18n();
  const localizedAlt = getFeaturedDishAlt(dish.id, index, code);
  const sources = getCinematicSources(dish.id, dish.image);
  const lqip = LQIP_HOME[dish.image];
  const { ref, isVisible } = useRevealInView<HTMLElement>({
    immediate: index < 1,
    threshold: 0.02,
    rootMargin: "0px 0px -20px 0px",
  });

  // Lookahead preloader: warm the next 2 upcoming dishes smoothly ahead of scroll
  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          observer.disconnect();
          for (let offset = 1; offset <= 2; offset++) {
            const target = CINEMATIC_DISHES[index + offset];
            if (!target) continue;
            const targetSources = getCinematicSources(target.id, target.image);
            void preloadResponsiveImage({
              avifMobile: targetSources.avifMobile,
              avifDesktop: targetSources.avifDesktop,
              webpMobile: targetSources.webpMobile,
              webpDesktop: target.image,
              mobileBreakpointW: target.id.startsWith("featured-batch-") ? 640 : 600,
              renderedDesktopW: 920,
              mobileVw: 0.97,
              high: offset === 1,
            });
          }
        }
      },
      { rootMargin: "0px 0px 1400px 0px", threshold: 0.01 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [index, ref]);

  const fxVariants = [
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

  const revealClass = `karam-fx ${fxVariants[index % fxVariants.length]} ${
    isVisible ? "karam-fx--visible" : ""
  }`;

  const frameClass =
    dish.frameClass ??
    "block h-[84svh] min-h-[520px] max-h-[920px] w-full sm:h-[88svh] md:h-[90svh] md:max-h-[940px] md:max-w-[840px]";
  // Keep every homepage featured image 100% pure with zero CSS filter alteration or GPU filter cost
  const imgClass = `karam-fx-img block h-full w-full object-cover ${
    dish.objectPositionClass ?? "object-center"
  }`;

  return (
    <section
      ref={ref}
      aria-label={t.hero.photoLabel(index + 1, CINEMATIC_DISHES.length)}
      className="relative z-10 flex w-full items-center justify-center px-1.5 py-2.5 sm:px-6 sm:py-5 md:px-10 md:py-7"
    >
      <button
        type="button"
        onClick={() => onOpen(index)}
        aria-label={t.hero.zoomImageAria(index + 1)}
        className={`cinematic-frame relative cursor-pointer p-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f5c928] ${frameClass} ${revealClass}`}
      >
        <div className="absolute inset-0">
          <ParallaxFrame strength={dish.parallaxStrength ?? 14}>
            <SafeImage
              src={dish.image}
              lqip={lqip}
              avifSrcSet={sources.avifSrcSet}
              webpSrcSet={sources.webpSrcSet}
              sizes="(max-width: 767px) 97vw, 920px"
              width={dish.width}
              height={dish.height}
              alt={localizedAlt}
              loading={index < 2 ? "eager" : "lazy"}
              decoding="async"
              fetchPriority={index < 1 ? "high" : "auto"}
              className={imgClass}
            />
          </ParallaxFrame>
        </div>
      </button>
    </section>
  );
});

export function FeaturedDishes() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const { code, t } = useI18n();
  const lightboxItems = useMemo(
    () =>
      CINEMATIC_DISHES.map((d, i) => ({
        id: d.id,
        image: d.image,
        alt: getFeaturedDishAlt(d.id, i, code),
      })),
    [code],
  );

  // Warm the first 3 featured dishes right after initial Hero request starts (zero Hero contention)
  useEffect(() => {
    const timer = window.setTimeout(() => {
      for (let i = 0; i < Math.min(3, CINEMATIC_DISHES.length); i++) {
        const target = CINEMATIC_DISHES[i];
        const targetSources = getCinematicSources(target.id, target.image);
        void preloadResponsiveImage({
          avifMobile: targetSources.avifMobile,
          avifDesktop: targetSources.avifDesktop,
          webpMobile: targetSources.webpMobile,
          webpDesktop: target.image,
          mobileBreakpointW: target.id.startsWith("featured-batch-") ? 640 : 600,
          renderedDesktopW: 920,
          mobileVw: 0.97,
          high: i < 2,
        });
      }
    }, 150);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <section
      aria-labelledby="featured-dishes-heading"
      className="cinematic-gallery-root relative z-10 w-full pt-3 pb-6 sm:pt-6 sm:pb-10"
    >
      {/* Preserved existing section heading */}
      <div className="mx-auto mb-2 max-w-5xl px-3 sm:mb-4 sm:px-6">
        <div className="flex items-center justify-center gap-3 sm:gap-5">
          <span
            aria-hidden="true"
            className="h-[2.5px] w-14 rounded-full bg-gradient-to-r from-[#c99d4a]/60 to-[#fbf0c4] sm:w-28"
          />
          <h2
            id="featured-dishes-heading"
            className="font-display-serif flex flex-wrap items-center justify-center gap-x-[0.26em] text-center text-[24px] leading-tight font-bold tracking-wide [text-shadow:0_2px_12px_rgba(0,0,0,0.72)] sm:text-[34px] md:text-[42px]"
          >
            <MaskedTextReveal
              text={t.hero.featuredLead}
              mode="words"
              className="text-[#fcf0c6]"
            />
            <MaskedTextReveal
              text={t.hero.featuredAccent}
              mode="words"
              delayMs={55}
              className="text-[#e7c673]"
            />
          </h2>
          <span
            aria-hidden="true"
            className="h-[2.5px] w-14 rounded-full bg-gradient-to-l from-[#c99d4a]/60 to-[#fbf0c4] sm:w-28"
          />
        </div>

        <p className="mt-1 text-center text-[15px] font-medium text-[#f3dc93] [text-shadow:0_2px_10px_rgba(0,0,0,0.76)] sm:mt-2 sm:text-[18px]">
          <MaskedTextReveal
            text={t.hero.featuredSubtitle}
            mode="block"
            delayMs={85}
          />
        </p>
      </div>

      {/* Curated featured dish photographs */}
      <div className="flex w-full flex-col">
        {CINEMATIC_DISHES.map((dish, index) => (
          <RevealSlide
            key={dish.id}
            dish={dish}
            index={index}
            onOpen={setActiveIndex}
          />
        ))}
      </div>

      <DishLightbox
        items={lightboxItems}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onChangeIndex={setActiveIndex}
      />
    </section>
  );
}
