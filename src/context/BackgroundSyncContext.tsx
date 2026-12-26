import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

export interface SyncSlide {
  id: string;
  src: string;
  desktopAvifSrc?: string;
  mobileSrc?: string;
  mobileAvifSrc?: string;
  avifSrcSet?: string;
  srcSet?: string;
  sizes?: string;
  position: string;
}

/**
 * Signature Hero photographs (strictly for the Hero section).
 */
export const HERO_SLIDES: SyncSlide[] = [
  {
    id: "hero-exterior",
    src: "/assets/optimized/brand/hero-exterior-v2.webp",
    position: "50% 20%",
  },
  {
    id: "hero-fountain",
    src: "/assets/optimized/brand/hero-dubai-fountain-v2.webp",
    position: "50% 48%",
  },
];

/**
 * Exclusively the 12 new user-supplied botanical/floral background photographs.
 * Zero legacy slideshow images remain anywhere in the app.
 */
export const BACKGROUND_SLIDESHOW_SLIDES: SyncSlide[] = [
  { id: "slide-01", src: "/assets/optimized/backgrounds/slide-01.webp", position: "50% 50%" },
  { id: "slide-02", src: "/assets/optimized/backgrounds/slide-02.webp", position: "50% 50%" },
  { id: "slide-03", src: "/assets/optimized/backgrounds/slide-03.webp", position: "50% 50%" },
  { id: "slide-04", src: "/assets/optimized/backgrounds/slide-04.webp", position: "50% 50%" },
  { id: "slide-05", src: "/assets/optimized/backgrounds/slide-05.webp", position: "50% 50%" },
  { id: "slide-06", src: "/assets/optimized/backgrounds/slide-06.webp", position: "50% 50%" },
  { id: "slide-07", src: "/assets/optimized/backgrounds/slide-07.webp", position: "50% 50%" },
  { id: "slide-08", src: "/assets/optimized/backgrounds/slide-08.webp", position: "50% 50%" },
  { id: "slide-09", src: "/assets/optimized/backgrounds/slide-09.webp", position: "50% 50%" },
  { id: "slide-10", src: "/assets/optimized/backgrounds/slide-10.webp", position: "50% 50%" },
  { id: "slide-11", src: "/assets/optimized/backgrounds/slide-11.webp", position: "50% 50%" },
  { id: "slide-12", src: "/assets/optimized/backgrounds/slide-12.webp", position: "50% 50%" },
];

export const HERO_HOLD_MS = 10000;
export const SYNC_CROSSFADE_MS = 2000;

/** Exact 5-second repeating cadence (3.8s hold + 1.2s dissolve = 5.0s total) */
export const SLIDESHOW_HOLD_MS = 3800;
export const SLIDESHOW_CROSSFADE_MS = 1200;

interface BackgroundSyncContextValue {
  /** Active Hero slide index (0 = exterior, 1 = Dubai fountain) */
  heroSlideIndex: 0 | 1;
}

const BackgroundSyncContext = createContext<BackgroundSyncContextValue>({
  heroSlideIndex: 0,
});

export function BackgroundSyncProvider({ children }: { children: ReactNode }) {
  const [heroSlideIndex, setHeroSlideIndex] = useState<0 | 1>(0);
  const timerRef = useRef<number | null>(null);
  const isMountedRef = useRef(true);

  useEffect(() => {
    isMountedRef.current = true;
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const scheduleToggle = () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => {
        if (!isMountedRef.current) return;
        if (document.hidden) {
          scheduleToggle();
          return;
        }
        setHeroSlideIndex((prev) => (prev === 0 ? 1 : 0));
        scheduleToggle();
      }, HERO_HOLD_MS + SYNC_CROSSFADE_MS);
    };

    scheduleToggle();

    const handleVisibility = () => {
      if (!document.hidden) {
        scheduleToggle();
      } else if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      isMountedRef.current = false;
      document.removeEventListener("visibilitychange", handleVisibility);
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const value = useMemo(() => ({ heroSlideIndex }), [heroSlideIndex]);

  return (
    <BackgroundSyncContext.Provider value={value}>
      {children}
    </BackgroundSyncContext.Provider>
  );
}

export function useBackgroundSync(): BackgroundSyncContextValue {
  return useContext(BackgroundSyncContext);
}
