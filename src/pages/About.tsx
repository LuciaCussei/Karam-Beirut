import { ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Footer } from "../components/Footer";
import { Header } from "../components/Header";
import {
  MaskedTextReveal,
  ParallaxFrame,
  StaggerItem,
  useRevealInView,
} from "../components/Motion";
import { SafeImage } from "../components/SafeImage";
import { LQIP_HOME } from "../data/lqipHome";
import { useI18n } from "../i18n/I18nContext";

interface AboutPageProps {
  menuOpen: boolean;
  onOpenMenu: () => void;
  selectedLanguage: string;
  onSelectLanguage: (code: string) => void;
  onUnconfiguredAction: (title: string, message: string) => void;
}

export function AboutPage({
  menuOpen,
  onOpenMenu,
  selectedLanguage,
  onSelectLanguage,
  onUnconfiguredAction,
}: AboutPageProps) {
  const navigate = useNavigate();
  const { t } = useI18n();
  const { ref: photoRef, isVisible: photoVisible } = useRevealInView<HTMLDivElement>({
    immediate: true,
    threshold: 0.01,
  });

  const localizedAboutSections = [
    { id: "intro", heading: t.about.introHeading, content: t.about.introBody },
    { id: "view", heading: t.about.viewHeading, content: t.about.viewBody },
    { id: "hours", heading: t.about.hoursHeading, content: t.about.hoursBody },
  ];

  const handleBook = () => {
    navigate("/booking");
  };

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

        <main className="relative z-10 mx-auto max-w-4xl px-4 pt-2 pb-10 sm:px-6 sm:pt-4">
          <div className="flex flex-col items-center text-center">
            <img
              src="/assets/optimized/brand/karam-emblem.webp"
              width={320}
              height={286}
              alt={t.about.emblemAlt}
              decoding="async"
              className="karam-hero-emblem-enter h-auto w-20 sm:w-24"
            />
            <div className="mt-2 flex items-center justify-center gap-3 sm:gap-5">
              <span className="karam-gold-line karam-hero-divider-left w-10 sm:w-20" aria-hidden="true" />
              <h1 className="font-display-serif flex flex-wrap justify-center gap-x-[0.26em] text-2xl font-bold tracking-wider sm:text-4xl">
                <MaskedTextReveal text={t.about.aboutLead} mode="words" immediate className="text-[#fcf0c6]" />
                <MaskedTextReveal
                  text={t.about.restaurantAccent}
                  mode="words"
                  immediate
                  delayMs={150}
                  className="text-[#e7c673]"
                />
              </h1>
              <span className="karam-gold-line-right karam-hero-divider-right w-10 sm:w-20" aria-hidden="true" />
            </div>
          </div>

          {/* Authentic Restaurant Exterior Showcase */}
          <div
            ref={photoRef}
            className={`karam-fx karam-fx--tilt ${
              photoVisible ? "karam-fx--visible" : ""
            } mt-6 overflow-hidden rounded-2xl border-2 border-[#e7c673]/75 karam-adaptive-slot shadow-2xl`}
          >
            <ParallaxFrame strength={14}>
              <SafeImage
                src="/assets/optimized/brand/hero-exterior-12k.webp"
                lqip={LQIP_HOME["/assets/optimized/brand/hero-exterior-12k.webp"]}
                width={896}
                height={1200}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                alt={t.about.exteriorAlt}
                className="karam-fx-img aspect-[4/3] w-full object-cover object-[50%_40%]"
              />
            </ParallaxFrame>
          </div>

          {/* Structured Translated Sections */}
          <div className="mt-6 grid grid-cols-1 gap-4 sm:gap-5">
            {localizedAboutSections.map((section, idx) => (
              <StaggerItem key={section.id} delayMs={idx * 110}>
                <section className="karam-liquid-glass rounded-[24px] p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="karam-typo-rise font-display-serif text-xl font-bold text-[#fbf0c4] sm:text-2xl">
                      {section.heading}
                    </h2>
                  </div>
                  <p className="karam-typo-fade mt-2.5 text-[15px] leading-relaxed text-[#f3dc93] sm:text-[17px]">
                    {section.content}
                  </p>
                </section>
              </StaggerItem>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => navigate("/menu")}
              className="karam-gold-btn inline-flex items-center gap-1.5 rounded-full px-6 py-2.5 text-[14px] font-bold text-[#1a1204] sm:text-[15px]"
            >
              <span>{t.about.exploreMenu}</span>
              <ChevronRight className="h-4.5 w-4.5 stroke-[2.6] text-[#1a1204] rtl:rotate-180" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleBook}
              className="karam-nav-pill px-6 py-2.5 font-body-serif text-[14px] font-bold text-[#1a1204] sm:text-[15px]"
            >
              {t.about.bookViaWhatsApp}
            </button>
          </div>
        </main>
      </div>

      <Footer onUnconfiguredAction={onUnconfiguredAction} showSubNav />
    </div>
  );
}
