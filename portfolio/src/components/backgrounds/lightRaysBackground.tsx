import Particles from "./Particles";

// The WebGL particle field only runs on larger screens without reduced motion (saves battery and CPU on phones).
const showParticles =
  typeof window !== "undefined" &&
  window.matchMedia("(min-width: 768px) and (prefers-reduced-motion: no-preference)").matches;

/** Fixed background: dotted grid, two soft glows and a slow particle field. */
export default function LightRaysBackground() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none" aria-hidden="true">
      <div className="absolute inset-0 bg-grid" />

      <div className="absolute -top-40 left-1/2 -translate-x-[70%] h-[520px] w-[520px] rounded-full bg-[#9B6BFF]/20 blur-[140px]" />
      <div className="absolute -top-20 left-1/2 translate-x-[10%] h-[420px] w-[420px] rounded-full bg-[#6D4BFF]/15 blur-[140px]" />

      {showParticles && (
      <div className="absolute inset-0 opacity-60">
        <Particles
          particleCount={140}
          particleSpread={12}
          speed={0.08}
          particleColors={["#ffffff", "#C9B6FF", "#B794FF"]}
          alphaParticles
          particleBaseSize={90}
          sizeRandomness={1}
          cameraDistance={25}
          pixelRatio={Math.min(window.devicePixelRatio, 2)}
        />
      </div>
      )}
    </div>
  );
}
