/**
 * Photos used by the zine layout. Swap these paths to use your own images.
 * Files live in /public. If a file is missing, a coloured placeholder is shown.
 */
export const zinePhotos = {
  /** Grainy black-and-white photo along the bottom of the hero. */
  hero: {
    src: "/project-images/004.png",
    alt: "Aerial beach photograph",
    objectPosition: "center 40%",
  },
  /** Grainy black-and-white photo taped beside the trajectory timeline. */
  trajectory: {
    src: "/project-images/004.png",
    alt: "Aerial beach photograph",
    objectPosition: "center 70%",
  },
  /** Pre-composited sticker (white edge baked in) — contact section. */
  portrait: {
    src: "/arnav_sticker_transparent.png" as string | null,
    alt: "Arnav Deka, portrait sticker",
    objectPosition: "center 20%",
  },
  heroSticker: {
    src: "/arnav_sticker_transparent.png",
    /** Increment when you replace the file in /public (cache bust). */
    version: 2,
    width: 1333,
    height: 1180,
    alt: "Arnav Deka, black and white portrait sticker",
  },
} as const;
