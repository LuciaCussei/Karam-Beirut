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
    alt: "Pastéis mistos libaneses (kibbeh, sambousek, rolinhos de queijo) e grelhados mistos na brasa",
    frameClass: "block aspect-[2/3] w-full max-w-[840px]",
    width: 960,
    height: 1440,
    parallaxStrength: 12,
  },
  {
    id: "featured-batch-2",
    image: "/assets/optimized/cinematic/featured-batch-2.webp",
    alt: "Tabule fresco, frigideiras com manakish e pequeno-almoço libanês completo na esplanada",
    frameClass: "block aspect-[3/4] sm:aspect-[960/1050] w-full max-w-[840px]",
    width: 960,
    height: 1050,
    parallaxStrength: 10,
  },
  {
    id: "featured-batch-3",
    image: "/assets/optimized/cinematic/featured-batch-3.webp",
    alt: "Camarões grelhados com limão grelhado, cenoura ralada, alface fresca e dois molhos",
    frameClass: "block aspect-[4/5] sm:aspect-[960/1035] w-full max-w-[840px]",
    width: 960,
    height: 1035,
    parallaxStrength: 10,
  },
  {
    id: "featured-batch-4",
    image: "/assets/optimized/cinematic/featured-batch-4.webp",
    alt: "Prato de entradas libanesas com pastéis mistos, tabule fresco e homus cremoso",
    frameClass: "block aspect-[3/4] sm:aspect-[960/1111] w-full max-w-[840px]",
    width: 960,
    height: 1111,
    parallaxStrength: 10,
  },
  {
    id: "featured-batch-5",
    image: "/assets/optimized/cinematic/featured-batch-5.webp",
    alt: "Kafta libanesa grelhada na brasa com limão com sumac, salsa fresca, cebola e tomate assado",
    frameClass: "block aspect-[2/3] w-full max-w-[840px]",
    width: 960,
    height: 1440,
    parallaxStrength: 12,
  },
  {
    id: "featured-batch-6",
    image: "/assets/optimized/cinematic/featured-batch-6.webp",
    alt: "Folhas de videira recheadas (warak enab) com sementes de romã, hortelã e salada fresca",
    frameClass: "block aspect-[1/1] sm:aspect-[4/3] w-full max-w-[920px]",
    width: 960,
    height: 720,
    parallaxStrength: 8,
  },
  {
    id: "featured-batch-7",
    image: "/assets/optimized/cinematic/featured-batch-7.webp",
    alt: "Asas de frango grelhadas com pão árabe tostado, batatas fritas douradas e molhos",
    frameClass: "block aspect-[1/1] sm:aspect-[4/3] w-full max-w-[920px]",
    objectPositionClass: "object-[32%_50%]",
    width: 960,
    height: 720,
    parallaxStrength: 8,
  },
  {
    id: "featured-batch-8",
    image: "/assets/optimized/cinematic/featured-batch-8.webp",
    alt: "Salada de beterraba fresca com cebola roxa, romã, sésamo, rabanete e alface",
    frameClass: "block aspect-[1/1] sm:aspect-[4/3] w-full max-w-[920px]",
    width: 960,
    height: 720,
    parallaxStrength: 8,
  },
  {
    id: "featured-batch-9",
    image: "/assets/optimized/cinematic/featured-batch-9.webp",
    alt: "Salada de beterraba acompanhada de falafel crocante com limão, pão com sésamo e romã",
    frameClass: "block aspect-[4/5] sm:aspect-[960/990] w-full max-w-[840px]",
    width: 960,
    height: 990,
    parallaxStrength: 10,
  },
  {
    id: "featured-batch-10",
    image: "/assets/optimized/cinematic/featured-batch-10.webp",
    alt: "Quatro rolinhos de queijo libaneses dourados e crocantes sobre alface fresca",
    frameClass: "block aspect-[4/5] sm:aspect-[960/1030] w-full max-w-[840px]",
    width: 960,
    height: 1030,
    parallaxStrength: 10,
  },
  {
    id: "featured-batch-11",
    image: "/assets/optimized/cinematic/featured-batch-11.webp",
    alt: "Sumo de romã fresco com gelo acompanhado de kibbeh crocante e fígado de frango com limão e melaço de romã",
    frameClass: "block aspect-[4/5] sm:aspect-[960/1026] w-full max-w-[840px]",
    width: 960,
    height: 1026,
    parallaxStrength: 10,
  },
  {
    id: "featured-batch-12",
    image: "/assets/optimized/cinematic/featured-batch-12.webp",
    alt: "Rolinhos crocantes dourados em massa kataifi servidos sobre alface fresca com tomate-cereja e cogumelos grelhados",
    frameClass: "block aspect-[4/5] sm:aspect-[960/1026] w-full max-w-[840px]",
    width: 960,
    height: 1026,
    parallaxStrength: 10,
  },
  {
    id: "featured-batch-13",
    image: "/assets/optimized/cinematic/featured-batch-13.webp",
    alt: "Makanek libanesas tradicionais em melaço de romã com pinhões dourados e folhas de hortelã fresca",
    frameClass: "block aspect-[3/4] sm:aspect-[960/1118] w-full max-w-[840px]",
    width: 960,
    height: 1118,
    parallaxStrength: 10,
  },
  {
    id: "featured-batch-14",
    image: "/assets/optimized/cinematic/featured-batch-14.webp",
    alt: "Espetos de kafta grelhada na brasa com pão pita, batatas fritas e baba ghanoush cremoso com romã e hortelã",
    frameClass: "block aspect-[3/4] sm:aspect-[960/1125] w-full max-w-[840px]",
    width: 960,
    height: 1125,
    parallaxStrength: 10,
  },
  {
    id: "featured-batch-15",
    image: "/assets/optimized/cinematic/featured-batch-15.webp",
    alt: "Shish tawook grelhado com pão pita tostado, batatas fritas douradas, tomate, cebola roxa e pimento assado",
    frameClass: "block aspect-[4/5] sm:aspect-[960/1027] w-full max-w-[840px]",
    width: 960,
    height: 1027,
    parallaxStrength: 10,
  },
  {
    id: "featured-batch-16",
    image: "/assets/optimized/cinematic/featured-batch-16.webp",
    alt: "Sobremesas libanesas com kunafa dourada e osmaliyeh branca com pistácio picado, morangos frescos e sementes de romã",
    frameClass: "block aspect-[3/4] sm:aspect-[960/1132] w-full max-w-[840px]",
    width: 960,
    height: 1132,
    parallaxStrength: 10,
  },
  {
    id: "featured-batch-17",
    image: "/assets/optimized/cinematic/featured-batch-17.webp",
    alt: "Espetos de kafta grelhada na brasa sobre pão pita temperado com salsa fresca, cebola roxa, tomate assado e limão",
    frameClass: "block aspect-[4/5] sm:aspect-[960/1027] w-full max-w-[840px]",
    width: 960,
    height: 1027,
    parallaxStrength: 10,
  },
  {
    id: "featured-batch-18",
    image: "/assets/optimized/cinematic/featured-batch-18.webp",
    alt: "Salada tabule libanesa fresca com salsa picada, tomate, fatia de limão, folha de alface romana e azeite virgem extra",
    frameClass: "block aspect-[3/4] w-full max-w-[840px]",
    width: 960,
    height: 1280,
    parallaxStrength: 12,
  },
  {
    id: "featured-batch-19",
    image: "/assets/optimized/cinematic/featured-batch-19.webp",
    alt: "Mesa completa de pequeno-almoço libanês com ovos na frigideira, camarões, labneh, homus, omelete, croissants, azeitonas e legumes frescos",
    frameClass: "block aspect-[4/5] sm:aspect-[960/989] w-full max-w-[840px]",
    width: 960,
    height: 989,
    parallaxStrength: 10,
  },
  {
    id: "featured-batch-20",
    image: "/assets/optimized/cinematic/featured-batch-20.webp",
    alt: "Salada de rúcula e queijo halloumi grelhado com rabanete, tomate e molho de melaço de romã",
    frameClass: "block aspect-[3/4] sm:aspect-[960/1132] w-full max-w-[840px]",
    width: 960,
    height: 1132,
    parallaxStrength: 10,
  },
  {
    id: "featured-batch-21",
    image: "/assets/optimized/cinematic/featured-batch-21.webp",
    alt: "Halawet el Jibn recheada com creme ashta, pistácio picado e frutas cristalizadas",
    frameClass: "block aspect-[3/4] w-full max-w-[840px]",
    width: 960,
    height: 1280,
    parallaxStrength: 12,
  },
  {
    id: "featured-batch-22",
    image: "/assets/optimized/cinematic/featured-batch-22.webp",
    alt: "Sobremesa libanesa Ghazal el Banat com gelado, calda de chocolate e pistácio picado",
    frameClass: "block aspect-[3/4] w-full max-w-[840px]",
    width: 960,
    height: 1280,
    parallaxStrength: 12,
  },
  {
    id: "featured-expansion-1",
    image: "/assets/optimized/cinematic/featured-expansion-1.webp",
    alt: "Seleção de entradas quentes libanesas em frigideiras de ferro com camarões, lulas, makanek, asas grelhadas, rolinhos crocantes, batata harra e azeitonas",
    frameClass: "block aspect-[3/4] sm:aspect-[4/5] w-full max-w-[840px]",
    width: 960,
    height: 1200,
    parallaxStrength: 12,
  },
  {
    id: "featured-expansion-2",
    image: "/assets/optimized/cinematic/featured-expansion-2.webp",
    alt: "Pequeno-almoço libanês completo na esplanada com homus, labneh, pão árabe fresco, manakish de zaatar, saladas e sumos naturais",
    frameClass: "block aspect-[3/4] sm:aspect-[4/5] w-full max-w-[840px]",
    width: 960,
    height: 1136,
    parallaxStrength: 12,
  },
  {
    id: "featured-expansion-3",
    image: "/assets/optimized/cinematic/featured-expansion-3.webp",
    alt: "Homus tradicional cremoso com grão-de-bico inteiro, azeite virgem extra, páprica e folhas de hortelã fresca",
    frameClass: "block aspect-[5/4] sm:aspect-[16/9] w-full max-w-[960px]",
    width: 1200,
    height: 676,
    parallaxStrength: 7,
  },
  {
    id: "featured-expansion-4",
    image: "/assets/optimized/cinematic/featured-expansion-4.webp",
    alt: "Mesa libanesa com pão pita quente acabado de sair do forno, homus com carne temperada e pinhões e ovos mexidos na frigideira",
    frameClass: "block aspect-[5/4] sm:aspect-[16/9] w-full max-w-[960px]",
    width: 960,
    height: 540,
    parallaxStrength: 7,
  },
  {
    id: "featured-expansion-5",
    image: "/assets/optimized/cinematic/featured-expansion-5.webp",
    alt: "Banquete de mezze libanês com homus, mutabbal de beterraba, baba ghanoush, cesto de pão pita com sésamo, espetos grelhados e saladas frescas",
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
