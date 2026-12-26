/**
 * Strips query parameters (e.g. ?v=2) so asset keys match static LQIP lookup maps.
 */
export function stripAssetQuery(imagePath: string): string {
  const q = imagePath.indexOf("?");
  return q === -1 ? imagePath : imagePath.slice(0, q);
}

/**
 * Returns the single optimized universal WebP URL for menu dishes
 * (no duplicate AVIF or thumbnail copies stored in the repository).
 */
export function getMenuImageSources(
  imagePath?: string,
  sizes = "(max-width: 767px) 92vw, 480px",
  _preferHighRes = false,
): {
  src?: string;
  avifSrc?: string;
  avifMobile?: string;
  avifSrcSet?: string;
  webpMobile?: string;
  webpSrcSet?: string;
  sizes: string;
} {
  if (!imagePath) {
    return { sizes };
  }
  return {
    src: imagePath,
    webpMobile: imagePath,
    sizes,
  };
}

/**
 * Returns the single optimized universal WebP URL for Gallery photographs.
 */
export function getGalleryImageSources(imagePath: string): {
  src: string;
  fallbackSrc: string;
  avifSrc?: string;
  avifSrcSet?: string;
  avifMedia?: string;
  webpSrcSet?: string;
  sizes: string;
} {
  if (imagePath.startsWith("/assets/dishes/") && imagePath.endsWith(".jpg")) {
    const webp = imagePath.slice(0, -4) + ".webp";
    return {
      src: webp,
      fallbackSrc: webp,
      sizes: "(max-width: 639px) 46vw, 320px",
    };
  }
  if (imagePath === "/assets/optimized/brand/hero-exterior.webp") {
    const master = "/assets/optimized/brand/hero-exterior-12k.webp";
    return {
      src: master,
      fallbackSrc: master,
      sizes: "(max-width: 639px) 94vw, 960px",
    };
  }
  return {
    src: imagePath,
    fallbackSrc: imagePath,
    sizes: "(max-width: 639px) 46vw, 320px",
  };
}

/**
 * Returns the single optimized universal WebP URL for homepage featured dishes.
 */
export function getCinematicSources(_id: string, fullSrc: string): {
  avifMobile?: string;
  avifDesktop?: string;
  avifSrcSet?: string;
  webpMobile: string;
  webpSrcSet?: string;
} {
  return {
    webpMobile: fullSrc,
  };
}
