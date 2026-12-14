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

      {/* soft glows: radial gradients instead of filter: blur(), which is very expensive on phones */}
      <div className="absolute inset-x-0 top-0 h-[700px] bg-[radial-gradient(ellipse_45%_55%_at_35%_0%,rgba(155,107,255,0.16),transparent_70%),radial-gradient(ellipse_40%_50%_at_65%_5%,rgba(109,75,255,0.12),transparent_70%)]" />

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
