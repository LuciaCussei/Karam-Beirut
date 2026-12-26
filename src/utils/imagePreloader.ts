/**
 * Bounded-concurrency image preloader with one-time AVIF capability detection.
 * Prevents saturating mobile 3G/4G connections while warming upcoming photos
 * well ahead of the user's scroll position.
 */

const MAX_CONCURRENT_PRELOADS = 3;
const preloadedUrls = new Set<string>();
const queue: Array<{ url: string; high: boolean }> = [];
let activeCount = 0;

export function detectAvifSupport(): Promise<boolean> {
  return Promise.resolve(false);
}

export function getCachedAvifSupport(): boolean | null {
  return false;
}

function drainQueue() {
  while (activeCount < MAX_CONCURRENT_PRELOADS && queue.length > 0) {
    const item = queue.shift();
    if (!item) break;
    activeCount++;

    const img = new Image();
    img.decoding = "async";
    if (item.high && "fetchPriority" in img) {
      (img as HTMLImageElement & { fetchPriority: string }).fetchPriority = "high";
    }
    const finish = () => {
      img.onload = null;
      img.onerror = null;
      activeCount = Math.max(0, activeCount - 1);
      drainQueue();
    };
    img.onload = () => {
      if (item.high && typeof img.decode === "function") {
        img.decode().then(finish).catch(finish);
      } else {
        finish();
      }
    };
    img.onerror = finish;
    img.src = item.url;
  }
}

export function preloadImage(url: string | undefined, high = false): void {
  if (!url || typeof window === "undefined") return;
  if (preloadedUrls.has(url)) return;
  preloadedUrls.add(url);

  if (high) {
    queue.unshift({ url, high: true });
  } else {
    queue.push({ url, high: false });
  }
  drainQueue();
}

/**
 * Preloads the single universal WebP image URL for upcoming cards.
 */
export function preloadResponsiveImage(opts: {
  avifMobile?: string;
  avifDesktop?: string;
  webpMobile?: string;
  webpDesktop?: string;
  mobileBreakpointW?: number;
  renderedDesktopW?: number;
  mobileVw?: number;
  high?: boolean;
}): Promise<void> {
  if (typeof window === "undefined") return Promise.resolve();
  const target = opts.webpDesktop ?? opts.webpMobile;
  preloadImage(target, opts.high);
  return Promise.resolve();
}
