/**
 * Critical Asset Readiness Manager
 * Preloads and detects when critical image resources have finished downloading & decoding,
 * with graceful error recovery and zero race conditions for cached assets.
 */

export function preloadImage(src: string): Promise<boolean> {
  return new Promise((resolve) => {
    if (typeof window === 'undefined' || !src) {
      resolve(true);
      return;
    }

    const img = new Image();

    let isResolved = false;
    const finish = (success: boolean) => {
      if (!isResolved) {
        isResolved = true;
        img.onload = null;
        img.onerror = null;
        resolve(success);
      }
    };

    img.onload = () => {
      if ('decode' in img && typeof img.decode === 'function') {
        img.decode()
          .then(() => finish(true))
          .catch(() => finish(true));
      } else {
        finish(true);
      }
    };

    img.onerror = () => {
      // Graceful error fallback - do not permanently trap the user
      finish(false);
    };

    img.src = src;

    // Handle cached / already-complete images
    if (img.complete && img.naturalWidth > 0) {
      if ('decode' in img && typeof img.decode === 'function') {
        img.decode()
          .then(() => finish(true))
          .catch(() => finish(true));
      } else {
        finish(true);
      }
    }
  });
}
