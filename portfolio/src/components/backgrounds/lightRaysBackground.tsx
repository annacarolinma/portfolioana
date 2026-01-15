import Particles from "./Particles";

export default function LightRaysBackground() {
  return (
    <div className="fixed inset-0 z-[0] pointer-events-none">
      <Particles
        particleCount={250}
        particleSpread={12}
        speed={0.15}
        particleColors={["#ffffff", "#cfd9ff", "#9aa7ff"]}
        alphaParticles
        particleBaseSize={120}
        sizeRandomness={1}
        cameraDistance={25}
        pixelRatio={Math.min(window.devicePixelRatio, 2)}
      />
    </div>
  );
}