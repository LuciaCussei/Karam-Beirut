import { useCallback, useEffect, useRef, useState } from "react";
import {
  BACKGROUND_SLIDESHOW_SLIDES,
  SLIDESHOW_CROSSFADE_MS,
  SLIDESHOW_HOLD_MS,
} from "../context/BackgroundSyncContext";
import { detectAvifSupport, getCachedAvifSupport } from "../utils/imagePreloader";

interface CinematicBackgroundProps {
  /**
   * "section" anchors the slideshow flush at the bottom edge of the Hero
   * inside the homepage content flow with a sticky full-viewport stage.
   * "page" spans the full viewport behind inner routes.
   */
  mode?: "section" | "page";
}

// Measured dominant RGB + calibrated readability veil for each of the 12 floral slides
const SLIDE_TINT_PALETTE: ReadonlyArray<{ r: number; g: number; b: number; veil: string }> = [
  { r: 100, g: 102, b: 108, veil: "0.38" }, // slide-01 cool slate mist
  { r: 118, g: 20, b: 11, veil: "0.36" },   // slide-02 crimson rose
  { r: 196, g: 162, b: 108, veil: "0.46" }, // slide-03 warm champagne ivory (stronger veil for crisp gold text)
  { r: 80, g: 131, b: 200, veil: "0.40" },  // slide-04 cobalt sky blue
  { r: 48, g: 33, b: 35, veil: "0.34" },    // slide-05 velvet plum charcoal
  { r: 55, g: 33, b: 43, veil: "0.34" },    // slide-06 burgundy orchid
  { r: 112, g: 12, b: 23, veil: "0.36" },   // slide-07 ruby petal
  { r: 100, g: 18, b: 21, veil: "0.36" },   // slide-08 garnet blossom
  { r: 34, g: 67, b: 38, veil: "0.34" },    // slide-09 emerald leaf
  { r: 133, g: 14, b: 18, veil: "0.36" },   // slide-10 crimson velvet
  { r: 135, g: 115, b: 28, veil: "0.40" },  // slide-11 golden botanical
  { r: 36, g: 107, b: 37, veil: "0.36" },   // slide-12 botanical green
];

function applyAdaptiveGlassTint(index: number): void {
  if (typeof document === "undefined") return;
  const palette = SLIDE_TINT_PALETTE[index % SLIDE_TINT_PALETTE.length];
  const root = document.documentElement.style;
  root.setProperty("--karam-glass-r", String(palette.r));
  root.setProperty("--karam-glass-g", String(palette.g));
  root.setProperty("--karam-glass-b", String(palette.b));
  root.setProperty("--karam-glass-rgb", `${palette.r}, ${palette.g}, ${palette.b}`);
  root.setProperty("--karam-glass-veil", palette.veil);
}

// Keep current index across route navigations so transitions remain continuous
let persistedSlideIndex = 0;

function getSlideSrc(index: number, avifOk?: boolean | null): string {
  const slide = BACKGROUND_SLIDESHOW_SLIDES[index];
  if (typeof window !== "undefined" && window.innerWidth <= 768) {
    if (avifOk && slide.mobileAvifSrc) return slide.mobileAvifSrc;
    if (slide.mobileSrc) return slide.mobileSrc;
  }
  if (avifOk && slide.desktopAvifSrc) return slide.desktopAvifSrc;
  return slide.src;
}

export function CinematicBackground({ mode = "page" }: CinematicBackgroundProps) {
  const [avifSupported, setAvifSupported] = useState<boolean | null>(() =>
    getCachedAvifSupport(),
  );
  const [isActive, setIsActive] = useState<boolean>(() => mode === "page");
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isActive) return;
    const node = rootRef.current;
    let timer: number | null = window.setTimeout(() => {
      setIsActive(true);
    }, 4500);
    let observer: IntersectionObserver | null = null;
    if (node && typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            setIsActive(true);
            observer?.disconnect();
            if (timer !== null) {
              window.clearTimeout(timer);
              timer = null;
            }
          }
        },
        { rootMargin: "0px 0px 550px 0px", threshold: 0.01 },
      );
      observer.observe(node);
    }
    return () => {
      observer?.disconnect();
      if (timer !== null) window.clearTimeout(timer);
    };
  }, [isActive]);

  useEffect(() => {
    if (avifSupported !== null) return;
    let active = true;
    void detectAvifSupport().then((ok) => {
      if (active) setAvifSupported(ok);
    });
    return () => {
      active = false;
    };
  }, [avifSupported]);
  const [baseIndex, setBaseIndex] = useState<number>(() => persistedSlideIndex);
  const [incomingIndex, setIncomingIndex] = useState<number | null>(null);
  const [incomingVisible, setIncomingVisible] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const motionRef = useRef<HTMLDivElement>(null);
  const cacheRef = useRef<Map<number, HTMLImageElement>>(new Map());
  const isMountedRef = useRef(true);
  const holdTimerRef = useRef<number | null>(null);
  const promoteTimerRef = useRef<number | null>(null);
  const fadeRaf1Ref = useRef<number | null>(null);
  const fadeRaf2Ref = useRef<number | null>(null);
  const scrollRafRef = useRef<number | null>(null);
  const baseIndexRef = useRef(baseIndex);

  useEffect(() => {
    baseIndexRef.current = baseIndex;
    persistedSlideIndex = baseIndex;
    applyAdaptiveGlassTint(baseIndex);
  }, [baseIndex]);

  const preloadSlide = useCallback((index: number): Promise<void> => {
    const total = BACKGROUND_SLIDESHOW_SLIDES.length;
    const normalized = (index + total) % total;
    const cached = cacheRef.current.get(normalized);
    if (cached && cached.complete && cached.naturalWidth > 0) {
      return Promise.resolve();
    }

    // Bound preload cache tightly (keep at most 3 decoded images in memory)
    if (cacheRef.current.size >= 3) {
      const oldestKey = cacheRef.current.keys().next().value;
      if (oldestKey !== undefined && oldestKey !== normalized && oldestKey !== baseIndexRef.current) {
        const evicted = cacheRef.current.get(oldestKey);
        if (evicted) {
          evicted.onload = null;
          evicted.onerror = null;
        }
        cacheRef.current.delete(oldestKey);
      }
    }

    const slideSrc = getSlideSrc(normalized, avifSupported);
    return new Promise((resolve) => {
      const img = cached ?? new Image();
      img.decoding = "async";
      img.src = slideSrc;
      cacheRef.current.set(normalized, img);

      const finish = () => {
        img.onload = null;
        img.onerror = null;
        resolve();
      };
      if (img.complete && img.naturalWidth > 0) {
        if (typeof img.decode === "function") {
          img.decode().then(finish).catch(finish);
        } else {
          finish();
        }
        return;
      }

      img.onload = () => {
        if (typeof img.decode === "function") {
          img.decode().then(finish).catch(finish);
        } else {
          finish();
        }
      };
      img.onerror = finish;
    });
  }, [avifSupported]);

  // Preload the next background slide smoothly ahead of the 5-second transition
  useEffect(() => {
    if (!isActive) return;
    const timer = window.setTimeout(() => {
      void preloadSlide(baseIndex + 1);
    }, 900);
    return () => window.clearTimeout(timer);
  }, [baseIndex, preloadSlide, isActive]);

  // Strict drift-free 5-second repeating slideshow loop with live adaptive glass color sync
  useEffect(() => {
    if (!isActive) return;
    isMountedRef.current = true;
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cancelled = false;
    const cycleMs = SLIDESHOW_HOLD_MS + SLIDESHOW_CROSSFADE_MS;
    let nextTickAt = performance.now() + SLIDESHOW_HOLD_MS;

    const scheduleNext = (delayOverride?: number) => {
      if (holdTimerRef.current !== null) window.clearTimeout(holdTimerRef.current);
      const waitMs =
        delayOverride !== undefined
          ? delayOverride
          : Math.max(400, Math.round(nextTickAt - performance.now()));
      holdTimerRef.current = window.setTimeout(() => {
        if (cancelled || !isMountedRef.current) return;
        if (document.hidden) {
          nextTickAt = performance.now() + SLIDESHOW_HOLD_MS;
          scheduleNext(SLIDESHOW_HOLD_MS);
          return;
        }
        const nextIdx = (baseIndexRef.current + 1) % BACKGROUND_SLIDESHOW_SLIDES.length;
        nextTickAt = performance.now() + cycleMs;
        void preloadSlide(nextIdx).then(() => {
          if (cancelled || !isMountedRef.current) return;
          setIncomingVisible(false);
          setIncomingIndex(nextIdx);
          scheduleNext();
        });
      }, waitMs);
    };

    scheduleNext(SLIDESHOW_HOLD_MS);

    const handleVisibility = () => {
      if (document.hidden) {
        if (holdTimerRef.current !== null) window.clearTimeout(holdTimerRef.current);
      } else {
        nextTickAt = performance.now() + SLIDESHOW_HOLD_MS;
        scheduleNext(SLIDESHOW_HOLD_MS);
      }
    };
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      cancelled = true;
      isMountedRef.current = false;
      document.removeEventListener("visibilitychange", handleVisibility);
      if (holdTimerRef.current !== null) window.clearTimeout(holdTimerRef.current);
      if (promoteTimerRef.current !== null) window.clearTimeout(promoteTimerRef.current);
      if (fadeRaf1Ref.current !== null) window.cancelAnimationFrame(fadeRaf1Ref.current);
      if (fadeRaf2Ref.current !== null) window.cancelAnimationFrame(fadeRaf2Ref.current);
    };
  }, [preloadSlide, isActive]);

  // Clear decoded image cache only on component unmount
  useEffect(() => {
    const cache = cacheRef.current;
    return () => {
      for (const img of cache.values()) {
        img.onload = null;
        img.onerror = null;
      }
      cache.clear();
    };
  }, []);

  // Drive silky double-buffered crossfade dissolve once incoming image is ready
  useEffect(() => {
    if (incomingIndex === null) return;

    fadeRaf1Ref.current = window.requestAnimationFrame(() => {
      fadeRaf2Ref.current = window.requestAnimationFrame(() => {
        if (!isMountedRef.current) return;
        setIncomingVisible(true);
        applyAdaptiveGlassTint(incomingIndex);
      });
    });

    promoteTimerRef.current = window.setTimeout(() => {
      if (!isMountedRef.current) return;
      setBaseIndex(incomingIndex);
      setIncomingIndex(null);
      setIncomingVisible(false);
    }, SLIDESHOW_CROSSFADE_MS + 60);

    return () => {
      if (fadeRaf1Ref.current !== null) window.cancelAnimationFrame(fadeRaf1Ref.current);
      if (fadeRaf2Ref.current !== null) window.cancelAnimationFrame(fadeRaf2Ref.current);
      if (promoteTimerRef.current !== null) window.clearTimeout(promoteTimerRef.current);
    };
  }, [incomingIndex]);

  // Subtle GPU-composited scroll parallax on desktop only (keeps mobile touch scrolling & backdrop-filter blur compositor-cached)
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const isDesktop = () => window.innerWidth >= 768;

    let cachedVh = Math.max(window.innerHeight || 1, 1);
    let cachedMaxScroll = Math.max(document.documentElement.scrollHeight - cachedVh, 1);
    let lastShift = Number.NaN;

    const measureBounds = () => {
      cachedVh = Math.max(window.innerHeight || 1, 1);
      cachedMaxScroll = Math.max(document.documentElement.scrollHeight - cachedVh, 1);
    };

    const updateParallax = () => {
      const motionNode = motionRef.current;
      if (!motionNode) return;
      if (!isDesktop()) {
        if (lastShift !== 0) {
          lastShift = 0;
          motionNode.style.setProperty("--karam-bg-shift", "0px");
        }
        return;
      }
      const scrollY = window.scrollY || 0;
      const progress = Math.min(1, Math.max(0, scrollY / cachedMaxScroll));
      const rawShift = progress * -18;
      const shift = Math.round(Math.max(-24, Math.min(24, rawShift)));
      if (shift !== lastShift) {
        lastShift = shift;
        motionNode.style.setProperty("--karam-bg-shift", `${shift}px`);
      }
    };

    measureBounds();
    updateParallax();

    const handleScroll = () => {
      if (!isDesktop() || scrollRafRef.current !== null) return;
      scrollRafRef.current = window.requestAnimationFrame(() => {
        scrollRafRef.current = null;
        updateParallax();
      });
    };

    const handleResize = () => {
      measureBounds();
      updateParallax();
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      if (scrollRafRef.current !== null) {
        window.cancelAnimationFrame(scrollRafRef.current);
        scrollRafRef.current = null;
      }
    };
  }, []);

  const baseSlide = BACKGROUND_SLIDESHOW_SLIDES[baseIndex];
  const incomingSlide =
    incomingIndex !== null ? BACKGROUND_SLIDESHOW_SLIDES[incomingIndex] : null;
  const incomingSrc =
    incomingIndex !== null ? getSlideSrc(incomingIndex, avifSupported) : null;

  const viewportContent = (
    <div ref={stageRef} className="karam-cinema-bg__stage">
      <div ref={motionRef} className="karam-cinema-bg__motion">
        {isActive && (
          <picture className="block h-full w-full">
            {baseSlide.mobileAvifSrc && (
              <source
                type="image/avif"
                media="(max-width: 768px)"
                srcSet={baseSlide.mobileAvifSrc}
              />
            )}
            {baseSlide.desktopAvifSrc && (
              <source
                type="image/avif"
                media="(min-width: 769px)"
                srcSet={baseSlide.desktopAvifSrc}
              />
            )}
            <img
              src={baseSlide.mobileSrc && typeof window !== "undefined" && window.innerWidth <= 768 ? baseSlide.mobileSrc : baseSlide.src}
              alt=""
              loading={mode === "section" ? "lazy" : "eager"}
              decoding="async"
              onError={(e) => {
                const img = e.currentTarget;
                if (!img.dataset.retried) {
                  img.dataset.retried = "1";
                  img.src = baseSlide.src;
                } else {
                  img.style.opacity = "0";
                }
              }}
              style={{ objectPosition: baseSlide.position }}
              className="karam-cinema-bg__layer karam-cinema-bg__layer--base"
            />
          </picture>
        )}

        {incomingSlide && incomingSrc && (
          <img
            key={`slide-incoming-${incomingSlide.id}`}
            src={incomingSrc}
            alt=""
            loading="eager"
            decoding="async"
            onError={(e) => {
              const img = e.currentTarget;
              if (!img.dataset.retried) {
                img.dataset.retried = "1";
                img.src = incomingSlide.src;
              } else {
                img.style.opacity = "0";
              }
            }}
            style={{
              objectPosition: incomingSlide.position,
              transitionDuration: `${SLIDESHOW_CROSSFADE_MS}ms`,
            }}
            className={`karam-cinema-bg__layer karam-cinema-bg__layer--incoming ${
              incomingVisible ? "karam-cinema-bg__layer--visible" : ""
            }`}
          />
        )}
      </div>

      {/* Subtle atmospheric veil preserving foreground contrast & smooth edge blend */}
      <div className={mode === "section" ? "karam-cinema-bg__veil karam-cinema-bg__veil--section" : "karam-cinema-bg__veil"} />
    </div>
  );

  if (mode === "section") {
    return (
      <div ref={rootRef} aria-hidden="true" className="karam-cinema-bg karam-cinema-bg--section">
        {viewportContent}
      </div>
    );
  }

  return (
    <div ref={rootRef} aria-hidden="true" className="karam-cinema-bg karam-cinema-bg--page">
      {viewportContent}
    </div>
  );
}
