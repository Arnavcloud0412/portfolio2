"use client";

import Particles from "@/components/effects/Particles";

/** Sticky React Bits particle field for everything below Work. */
export function PostWorkParticles() {
  // No overflow-hidden on the wrapper — it breaks sticky pinning and clips on fast scroll.
  return (
    <div className="pointer-events-none absolute inset-0 z-0" aria-hidden>
      <div className="sticky top-0 h-[100svh] w-full">
        <Particles
          className="h-full w-full"
          particleColors={["#cfff00", "#e8ff66", "#f3f3ef", "#a3b84a"]}
          particleCount={200}
          particleSpread={10}
          speed={0.08}
          particleBaseSize={72}
          sizeRandomness={0.85}
          cameraDistance={22}
          alphaParticles
          glow={0.55}
          twinkle={0.35}
          depthOfField={0.25}
          connections={false}
          moveParticlesOnHover={false}
          clickBurst={false}
          disableRotation={false}
          drift="none"
          intro={false}
          opacity={0.85}
          pixelRatio={1}
        />
      </div>
    </div>
  );
}
