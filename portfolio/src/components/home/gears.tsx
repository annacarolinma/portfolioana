import type { CSSProperties } from "react";

/* pitch radius = module * teeth / 2, so neighbours mesh and turn at matching speeds */
const M = 9;

function gearPath(n: number) {
  const r = (M * n) / 2, o = r + M * 0.9, i = r - M * 1.1, a = (2 * Math.PI) / n;
  const p = (R: number, t: number) => `${(R * Math.cos(t)).toFixed(2)} ${(R * Math.sin(t)).toFixed(2)}`;
  let d = "";
  for (let k = 0; k < n; k++) {
    const t = k * a;
    d += `${k ? "L" : "M"}${p(i, t - a * 0.34)}L${p(o, t - a * 0.17)}L${p(o, t + a * 0.17)}L${p(i, t + a * 0.34)}`;
  }
  d += "Z";
  const c = r * 0.62, hub = r * 0.26;
  for (let k = 0; k < 5; k++) {
    const s = (k * 2 * Math.PI) / 5 + 0.16, e = s + (2 * Math.PI) / 5 - 0.32;
    d += `M${p(c, s)}A${c} ${c} 0 0 1 ${p(c, e)}L${p(hub, e - 0.2)}A${hub} ${hub} 0 0 0 ${p(hub, s + 0.2)}Z`;
  }
  return `${d}M${M * 0.7} 0A${M * 0.7} ${M * 0.7} 0 1 0 ${-M * 0.7} 0A${M * 0.7} ${M * 0.7} 0 1 0 ${M * 0.7} 0Z`;
}

type Gear = { x: number; y: number; n: number; fill: string; dir: number; phase: number };

const main: Gear = { x: 215, y: 205, n: 30, fill: "#A97F35", dir: 1, phase: 0 };

/** A gear meshing with the main one, placed at an angle (degrees). */
function meshed(n: number, at: number): Gear {
  const angle = (at * Math.PI) / 180, distance = (M * (main.n + n)) / 2, pitch = 360 / main.n;
  const offset = (((at % pitch) + pitch) % pitch) / pitch;
  return {
    n,
    fill: "none",
    dir: -1,
    x: main.x + distance * Math.cos(angle),
    y: main.y + distance * Math.sin(angle),
    phase: at + 180 + ((0.5 + offset) * 360) / n,
  };
}

const GEARS = [main, meshed(15, -48), meshed(12, 128)].map((g) => ({ ...g, d: gearPath(g.n) }));

export default function Gears() {
  return (
    <svg className="mech" viewBox="20 -20 420 440" aria-hidden="true">
      <path d="M0 205H440M215 0V420" stroke="#6B573B" strokeDasharray="14 4 3 4" fill="none" />
      {GEARS.map((g) => (
        <g key={g.n} transform={`translate(${g.x} ${g.y})`}>
          <circle r={(M * g.n) / 2} fill="none" stroke="#6B573B" strokeDasharray="3 5" />
          <g className="spin" style={{ "--t": `${g.n * 2.6}s`, "--d": g.dir > 0 ? "normal" : "reverse" } as CSSProperties}>
            <path transform={`rotate(${g.phase})`} d={g.d} fill={g.fill} fillRule="evenodd" stroke="#221710" strokeWidth="1.5" />
          </g>
          <path d="M-9 0H9M0-9V9" stroke="#221710" />
        </g>
      ))}
    </svg>
  );
}
