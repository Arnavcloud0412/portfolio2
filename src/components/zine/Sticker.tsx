import type { ReactNode } from "react";

type StickerProps = {
  children: ReactNode;
  rotate?: number;
  className?: string;
};

/** A sticker fixed in place at a set angle. */
export function Sticker({ children, rotate = 0, className = "" }: StickerProps) {
  return (
    <div className={className} style={{ rotate: `${rotate}deg` }}>
      {children}
    </div>
  );
}
