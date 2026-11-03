import { zinePhotos } from "@/data/zine-photos";

/**
 * Bump `heroSticker.version` in zine-photos.ts whenever you replace the PNG in /public.
 * Query + unoptimized avoids stale `/_next/image` cache during local iteration.
 */
export function stickerAssetSrc(
  path: string = zinePhotos.heroSticker.src,
  version: number = zinePhotos.heroSticker.version,
) {
  return `${path}?v=${version}`;
}
