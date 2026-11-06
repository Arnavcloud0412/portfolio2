"use client";

import Particles from "@/components/effects/Particles";
import { useIsMobile } from "@/hooks/useMediaQuery";

/** Sticky React Bits particle field for everything below Work — single shared context. */
export function PostWorkParticles() {
  const mobile = useIsMobile();

  // No overflow-hidden on the wrapper — it breaks sticky pinning and clips on fast scroll.
  return (
    <div className="pointer-events-none absolute inset-0 z-0" aria-hidden>
      <div className="sticky top-0 h-[100svh] w-full">
        {mobile ? (
          <div className="h-full w-full bg-[radial-gradient(ellipse_55%_45%_at_50%_35%,rgba(207,255,0,0.07),transparent_60%),radial-gradient(ellipse_40%_35%_at_80%_70%,rgba(207,255,0,0.04),transparent_55%)]" />
        ) : (
          <Particles
            className="h-full w-full"
            particleColors={["#cfff00", "#e8ff66", "#f3f3ef", "#a3b84a"]}
            particleCount={100}
            particleSpread={12}
            speed={0.06}
            particleBaseSize={64}
            sizeRandomness={0.75}
            cameraDistance={24}
            alphaParticles
            glow={0.35}
            twinkle={0.25}
            depthOfField={0.12}
            connections={false}
            moveParticlesOnHover={false}
            clickBurst={false}
            disableRotation={false}
            drift="none"
            intro={false}
            opacity={0.75}
            pixelRatio={1}
          />
        )}
      </div>
    </div>
  );
}
