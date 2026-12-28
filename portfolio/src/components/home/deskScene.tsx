import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { useTr } from "../../i18n/LanguageContext";
import "./deskScene.css";

/* Isometric desk drawn in SVG. World axes: x goes down-right, y down-left, z up. */

type Pt = [number, number];
type Tone = { top: string; left: string; right: string; edge?: string };

const WHITE: Tone = { top: "#ffffff", left: "#eae7f2", right: "#d3cfe0", edge: "#c6c1d6" };
const BLACK: Tone = { top: "#342d44", left: "#1f1a2b", right: "#0e0b14" };
const PURPLE: Tone = { top: "#9a75ff", left: "#7c4dff", right: "#5a30de" };
const LILAC: Tone = { top: "#e2d8ff", left: "#c9b6ff", right: "#a991f5" };

const iso = (x: number, y: number, z: number): Pt => [(x - y) * 0.866, (x + y) * 0.5 - z];
const pts = (list: Pt[]) => list.map(([a, b]) => `${a.toFixed(1)},${b.toFixed(1)}`).join(" ");

function mix(a: string, b: string, t: number) {
  const ch = (c: string, i: number) => parseInt(c.slice(1 + i * 2, 3 + i * 2), 16);
  return `rgb(${[0, 1, 2].map((i) => Math.round(ch(a, i) + (ch(b, i) - ch(a, i)) * t)).join(",")})`;
}

/** Rounded rectangle on the floor plane, optionally rotated around a pivot. */
function rounded(x: number, y: number, w: number, d: number, r: number, angle = 0, pivot: Pt = [0, 0]): Pt[] {
  const corners: [number, number, number][] = [
    [x + w - r, y + d - r, 0],
    [x + r, y + d - r, 90],
    [x + r, y + r, 180],
    [x + w - r, y + r, 270],
  ];
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  return corners.flatMap(([cx, cy, start]) =>
    [0, 1, 2, 3, 4].map((i): Pt => {
      const a = ((start + i * 22.5) * Math.PI) / 180;
      const dx = cx + r * Math.cos(a) - pivot[0];
      const dy = cy + r * Math.sin(a) - pivot[1];
      return [pivot[0] + dx * cos - dy * sin, pivot[1] + dx * sin + dy * cos];
    })
  );
}
const circle = (cx: number, cy: number, r: number) => rounded(cx - r, cy - r, r * 2, r * 2, r);

/** Extruded shape: only the sides facing the viewer are drawn, shaded by their direction. */
function Solid({ base, z0, z1, tone }: { base: Pt[]; z0: number; z1: number; tone: Tone }) {
  const mx = base.reduce((s, p) => s + p[0], 0) / base.length;
  const my = base.reduce((s, p) => s + p[1], 0) / base.length;
  const sides = base.map((a, i) => {
    const b = base[(i + 1) % base.length];
    let nx = b[1] - a[1];
    let ny = a[0] - b[0];
    if (nx * ((a[0] + b[0]) / 2 - mx) + ny * ((a[1] + b[1]) / 2 - my) < 0) {
      nx = -nx;
      ny = -ny;
    }
    if (nx + ny <= 0.001) return null;
    const t = Math.min(1, Math.max(0, Math.atan2(ny, nx) / (Math.PI / 2)));
    const fill = mix(tone.right, tone.left, t);
    return (
      <polygon key={i} points={pts([iso(...a, z1), iso(...b, z1), iso(...b, z0), iso(...a, z0)])} fill={fill} stroke={fill} strokeWidth={0.5} strokeLinejoin="round" />
    );
  });
  return (
    <g>
      {sides}
      <polygon points={pts(base.map((p) => iso(...p, z1)))} fill={tone.top} stroke={tone.edge ?? tone.top} strokeWidth={0.6} strokeLinejoin="round" />
    </g>
  );
}

const VIEW = { x: -145, y: -190, w: 385, h: 450 };
const area = (x0: number, y0: number, x1: number, y1: number): CSSProperties => ({
  left: `${((x0 - VIEW.x) / VIEW.w) * 100}%`,
  top: `${((y0 - VIEW.y) / VIEW.h) * 100}%`,
  width: `${((x1 - x0) / VIEW.w) * 100}%`,
  height: `${((y1 - y0) / VIEW.h) * 100}%`,
});

/* ---------- keyboard ---------- */
type KeyShape = { x: number; y: number; w: number; d: number; accent?: boolean };
const KEYS: KeyShape[] = [0, 1, 2].flatMap((row) => {
  const y = 96 + row * 11;
  const col = (c: number, span = 1): KeyShape => ({ x: 67 + c * 11.4, y, w: span * 11.4 - 1.8, d: 9 });
  if (row === 2) return [col(0), col(1), col(2, 4), col(6), col(7)];
  const letters = [0, 1, 2, 3, 4, 5, 6, 7].map((c) => col(c));
  return letters;
});
// Enter: the tall purple key on the right
KEYS.push({ x: 67 + 8 * 11.4, y: 96, w: 10, d: 31, accent: true });
const ENTER = KEYS.length - 1;

/* ---------- monitor screen (flat 100 x 58 space mapped onto the monitor face) ---------- */
const [SX, SY] = iso(70, 48.4, 204);
const SCREEN_MATRIX = `matrix(0.866 0.5 0 1 ${SX} ${SY})`;
const SCREENS = 3;

function Screen({ index }: { index: number }) {
  if (index === 0)
    return (
      <g>
        <rect x={10} y={9} width={58} height={40} rx={3} fill="#1d1830" />
        <rect x={16} y={15} width={30} height={5} rx={1.5} fill="#ffffff" />
        <rect x={16} y={24} width={44} height={3} rx={1.5} fill="#8f86a8" />
        <rect x={16} y={30} width={36} height={3} rx={1.5} fill="#8f86a8" />
        <rect x={16} y={38} width={18} height={6} rx={2} fill="#7c4dff" />
        <g className="desk-select">
          <rect x={13} y={12} width={36} height={11} fill="none" stroke="#9a75ff" strokeWidth={1} />
          {[[13, 12], [49, 12], [13, 23], [49, 23]].map(([x, y]) => (
            <rect key={`${x}-${y}`} x={x - 1.6} y={y - 1.6} width={3.2} height={3.2} fill="#ffffff" stroke="#7c4dff" strokeWidth={0.8} />
          ))}
          <path d="M51 25 l0 11 3 -3 2.4 5 2.6 -1.2 -2.4 -4.8 4.4 -0.3 Z" fill="#ffffff" stroke="#0e0b14" strokeWidth={0.7} />
        </g>
        {[14, 22, 30].map((y, i) => (
          <rect key={y} x={76} y={y} width={16} height={4} rx={1} fill={i ? "#2e2840" : "#c9b6ff"} />
        ))}
      </g>
    );
  if (index === 1)
    return (
      <g fontFamily="'JetBrains Mono', monospace" fontSize={6.2} fill="#c9b6ff" xmlSpace="preserve">
        {[
          { x: 7, t: "export function", c: "#9a75ff" },
          { x: 7, t: "Card({ title }) {", c: "#ffffff" },
          { x: 13, t: "return (", c: "#9a75ff" },
          { x: 19, t: "<Folder>", c: "#c9b6ff" },
          { x: 25, t: "{title}", c: "#ffffff" },
          { x: 19, t: "</Folder>", c: "#c9b6ff" },
        ].map((line, i) => (
          <text key={i} x={line.x} y={11 + i * 8} fill={line.c} className="desk-type" style={{ animationDelay: `${i * 0.35}s` }}>
            {line.t}
          </text>
        ))}
      </g>
    );
  return (
    <g>
      <rect x={10} y={8} width={28} height={8} rx={2} fill="#7c4dff" />
      <rect x={10} y={13} width={80} height={38} rx={3} fill="#7c4dff" />
      <text x={16} y={28} fontSize={10} fontWeight={700} fill="#ffffff" fontFamily="Inter, sans-serif">Orbs</text>
      <rect x={16} y={33} width={28} height={2.6} rx={1.3} fill="#e2d8ff" />
      <rect x={16} y={38} width={22} height={2.6} rx={1.3} fill="#e2d8ff" />
      <rect x={52} y={19} width={32} height={26} rx={2} fill="#ffffff" />
      <circle cx={61} cy={29} r={5} fill="none" stroke="#c9b6ff" strokeWidth={3} />
      <path d="M61 24 a5 5 0 0 1 4.6 7" fill="none" stroke="#6a3ff0" strokeWidth={3} />
      {[0, 1, 2].map((i) => (
        <rect key={i} x={70 + i * 4} y={36 - i * 5} width={2.6} height={5 + i * 5} fill="#6a3ff0" />
      ))}
    </g>
  );
}

/* ---------- office chair (swivels around its pole) ---------- */
function Chair({ angle }: { angle: number }) {
  const c: Pt = [246, 188];
  const spokes = [0, 1, 2, 3, 4].map((i) => {
    const a = angle + (i * Math.PI * 2) / 5 + 0.5;
    return [c[0] + Math.cos(a) * 30, c[1] + Math.sin(a) * 30] as Pt;
  });
  const hub = iso(...c, 12);
  return (
    <g>
      {spokes.map((s, i) => {
        const [x, y] = iso(...s, 7);
        return (
          <g key={i}>
            <line x1={hub[0]} y1={hub[1]} x2={x} y2={y} stroke="#1f1a2b" strokeWidth={5} strokeLinecap="round" />
            <ellipse cx={x} cy={y + 4} rx={4.5} ry={3.6} fill="#0e0b14" />
          </g>
        );
      })}
      <Solid base={circle(...c, 4.5)} z0={12} z1={52} tone={BLACK} />
      <Solid base={rounded(c[0] - 30, c[1] - 30, 60, 58, 14, angle, c)} z0={50} z1={63} tone={BLACK} />
      <Solid base={rounded(c[0] - 6, c[1] + 24, 12, 7, 2, angle, c)} z0={56} z1={84} tone={BLACK} />
      <Solid base={rounded(c[0] - 27, c[1] + 29, 54, 11, 5, angle, c)} z0={78} z1={134} tone={BLACK} />
      <polyline
        points={pts(rounded(c[0] - 20, c[1] + 40.3, 40, 0.1, 0.05, angle, c).slice(0, 10).map((p) => iso(...p, 122)))}
        fill="none"
        stroke="#7c4dff"
        strokeWidth={3}
        strokeLinecap="round"
      />
    </g>
  );
}

export default function DeskScene() {
  const tr = useTr();
  const rootRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const [reduceMotion] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [screen, setScreen] = useState(0);
  const [visible, setVisible] = useState(true);
  const [down, setDown] = useState<number[]>([]);
  const [lampOn, setLampOn] = useState(false);
  const [lampHover, setLampHover] = useState(false);
  const [turned, setTurned] = useState(false);
  const [angle, setAngle] = useState(-0.3);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (reduceMotion || !visible) return;
    const timer = window.setTimeout(() => setScreen((s) => (s + 1) % SCREENS), 4000);
    return () => window.clearTimeout(timer);
  }, [screen, visible, reduceMotion]);

  // chair swivel, eased frame by frame and stopped once it arrives
  useEffect(() => {
    const target = turned ? 0.35 : -0.3;
    if (reduceMotion) {
      setAngle(target);
      return;
    }
    let current: number | null = null;
    let frame = 0;
    const step = () => {
      setAngle((a) => {
        current = Math.abs(target - a) < 0.005 ? target : a + (target - a) * 0.09;
        return current;
      });
      if (current !== target) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [turned, reduceMotion]);

  // typing anywhere on the page presses a key on the desk (form fields are ignored)
  useEffect(() => {
    const isTyping = (el: EventTarget | null) =>
      el instanceof HTMLElement && (el.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(el.tagName));
    const keyFor = (key: string) => {
      if (key === "Enter") return ENTER;
      if (key === " ") return KEYS.findIndex((k) => k.w > 30);
      return key.length === 1 ? key.toLowerCase().charCodeAt(0) % ENTER : -1;
    };
    const press = (e: KeyboardEvent) => {
      if (isTyping(e.target) || e.metaKey || e.ctrlKey || e.altKey) return;
      const i = keyFor(e.key);
      if (i >= 0) setDown((d) => (d.includes(i) ? d : [...d, i]));
    };
    const release = () => setDown([]);
    window.addEventListener("keydown", press);
    window.addEventListener("keyup", release);
    window.addEventListener("blur", release);
    return () => {
      window.removeEventListener("keydown", press);
      window.removeEventListener("keyup", release);
      window.removeEventListener("blur", release);
    };
  }, []);

  const tap = (i: number) => {
    setDown([i]);
    window.setTimeout(() => setDown([]), 160);
  };

  // press the key closest to where the keyboard was touched
  const tapKeyboard = (e: PointerEvent) => {
    const matrix = svgRef.current?.getScreenCTM();
    if (!matrix) return;
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(matrix.inverse());
    const distance = (k: KeyShape) => {
      const [x, y] = iso(k.x + k.w / 2, k.y + k.d / 2, 120);
      return Math.hypot(x - p.x, y - p.y);
    };
    tap(KEYS.reduce((best, k, i) => (distance(k) < distance(KEYS[best]) ? i : best), 0));
  };

  const light = lampOn || lampHover;
  const [leafX, leafY] = iso(30, 112, 134);
  const [steamX, steamY] = iso(216, 84, 136);
  const head = iso(244, 50, 180);
  const pool = iso(214, 86, 110);

  return (
    <div ref={rootRef} className="relative mx-auto w-full max-w-[360px] sm:max-w-[420px] lg:max-w-[500px]">
      <svg
        ref={svgRef}
        viewBox={`${VIEW.x} ${VIEW.y} ${VIEW.w} ${VIEW.h}`}
        className="block h-auto w-full select-none"
        role="img"
        aria-label={tr({
          en: "Isometric illustration of a desk with a computer, keyboard, lamp, mug, plant and office chair",
          pt: "Ilustração isométrica de uma mesa com computador, teclado, luminária, caneca, planta e cadeira",
        })}
      >
        <defs>
          <radialGradient id="deskShadow">
            <stop offset="0" stopColor="#3b3355" stopOpacity="0.2" />
            <stop offset="0.65" stopColor="#3b3355" stopOpacity="0.09" />
            <stop offset="1" stopColor="#3b3355" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="deskBeam" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#a98bff" stopOpacity="0.55" />
            <stop offset="1" stopColor="#c9b6ff" stopOpacity="0.1" />
          </linearGradient>
        </defs>

        {/* floor */}
        <ellipse cx={45} cy={122} rx={190} ry={108} fill="url(#deskShadow)" />
        <ellipse cx={iso(246, 188, 0)[0]} cy={iso(246, 188, 0)[1]} rx={52} ry={30} fill="url(#deskShadow)" />
        {[
          { at: [96, 196], a: 0.5 },
          { at: [126, 222], a: -0.2 },
        ].map(({ at, a }) => {
          const c: Pt = [at[0] + 14, at[1] + 18];
          return (
            <g key={a}>
              <Solid base={rounded(at[0], at[1], 28, 36, 2, a, c)} z0={0} z1={1.5} tone={WHITE} />
              {[9, 15, 21].map((o) => (
                <polyline
                  key={o}
                  points={pts(rounded(at[0] + 5, at[1] + o, 18, 0.1, 0.05, a, c).slice(0, 10).map((p) => iso(...p, 2)))}
                  fill="none"
                  stroke="#b9a5f7"
                  strokeWidth={1.4}
                />
              ))}
            </g>
          );
        })}

        {/* back legs, computer tower, front legs */}
        {[[6, 6], [246, 6]].map(([x, y]) => (
          <Solid key={`${x}-${y}`} base={rounded(x, y, 8, 8, 2)} z0={0} z1={100} tone={WHITE} />
        ))}
        <Solid base={rounded(18, 34, 40, 84, 5)} z0={2} z1={76} tone={WHITE} />
        {[62, 55, 48].map((z) => (
          <line key={z} x1={iso(58, 100, z)[0]} y1={iso(58, 100, z)[1]} x2={iso(58, 56, z)[0]} y2={iso(58, 56, z)[1]} stroke="#9e98b3" strokeWidth={2} strokeLinecap="round" />
        ))}
        <polygon points={pts([iso(24, 118.4, 66), iso(52, 118.4, 66), iso(52, 118.4, 59), iso(24, 118.4, 59)])} fill="#1f1a2b" />
        <circle cx={iso(38, 118.6, 45)[0]} cy={iso(38, 118.6, 45)[1]} r={3} fill="#7c4dff" />
        {[[6, 136], [246, 136]].map(([x, y]) => (
          <Solid key={`${x}-${y}`} base={rounded(x, y, 8, 8, 2)} z0={0} z1={100} tone={WHITE} />
        ))}

        {/* desk top */}
        <Solid base={rounded(0, 0, 260, 150, 8)} z0={98} z1={104} tone={PURPLE} />
        <Solid base={rounded(0, 0, 260, 150, 8)} z0={104} z1={110} tone={WHITE} />

        {/* lamp light on the desk */}
        <ellipse className="desk-light" cx={pool[0]} cy={pool[1]} rx={46} ry={26} fill="#c9b6ff" opacity={light ? 0.6 : 0} />

        {/* monitor */}
        <Solid base={circle(120, 34, 24)} z0={110} z1={115} tone={WHITE} />
        <Solid base={rounded(108, 26, 24, 14, 4)} z0={115} z1={130} tone={WHITE} />
        <Solid base={rounded(78, 0, 84, 18, 6)} z0={140} z1={200} tone={WHITE} />
        <Solid base={rounded(60, 14, 120, 34, 7)} z0={128} z1={214} tone={WHITE} />
        <g transform={SCREEN_MATRIX}>
          <rect x={-3} y={-3} width={106} height={64} rx={5} fill="#342d44" />
          <rect width={100} height={58} rx={2.5} fill="#0e0b14" />
          <Screen key={screen} index={screen} />
          {[0, 1, 2].map((i) => (
            <circle key={i} cx={42 + i * 8} cy={68} r={2.2} fill={i === screen ? "#6a3ff0" : "#c6c1d6"} />
          ))}
        </g>
        {/* sticky notes on the side of the monitor */}
        <polygon points={pts([iso(180.4, 42, 200), iso(180.4, 22, 199), iso(180.4, 23, 180), iso(180.4, 43, 181)])} fill="#c9b6ff" />
        <polygon points={pts([iso(180.6, 36, 176), iso(180.6, 17, 178), iso(180.6, 18, 160), iso(180.6, 37, 158)])} fill="#7c4dff" />

        {/* plant */}
        <Solid base={circle(30, 112, 13)} z0={110} z1={134} tone={PURPLE} />
        <ellipse cx={leafX} cy={leafY} rx={12} ry={7} fill="#342d44" />
        <g transform={`translate(${leafX} ${leafY})`}>
          {[
            [-58, 40, "#5a30de"], [52, 38, "#5a30de"], [-24, 60, "#7c4dff"],
            [30, 56, "#a991f5"], [2, 68, "#6a3ff0"], [-78, 28, "#c9b6ff"], [74, 26, "#c9b6ff"],
          ].map(([turn, len, fill], i) => (
            <g key={i} transform={`rotate(${turn})`}>
              <g className="desk-leaf" style={{ animationDelay: `${-i * 0.7}s` }}>
                <path d={`M0 0 C -13 ${-Number(len) * 0.35} -9 ${-Number(len) * 0.85} 0 ${-len} C 9 ${-Number(len) * 0.85} 13 ${-Number(len) * 0.35} 0 0 Z`} fill={String(fill)} />
                <path d={`M0 -2 L0 ${-Number(len) * 0.8}`} stroke="#ffffff" strokeOpacity={0.45} strokeWidth={0.9} />
              </g>
            </g>
          ))}
        </g>

        {/* keyboard */}
        <Solid base={rounded(62, 91, 115, 40, 5)} z0={110} z1={116} tone={WHITE} />
        {KEYS.map((k, i) => (
          <g key={i} className={`desk-key ${down.includes(i) ? "is-down" : ""}`} data-down={down.includes(i)}>
            <Solid base={rounded(k.x, k.y, k.w, k.d, 2)} z0={116} z1={121} tone={k.accent ? PURPLE : i % 9 === 0 ? LILAC : WHITE} />
          </g>
        ))}

        {/* mouse */}
        <Solid base={rounded(190, 108, 15, 25, 7)} z0={110} z1={117} tone={WHITE} />
        <line x1={iso(197.5, 110, 117.5)[0]} y1={iso(197.5, 110, 117.5)[1]} x2={iso(197.5, 118, 117.5)[0]} y2={iso(197.5, 118, 117.5)[1]} stroke="#7c4dff" strokeWidth={2.4} strokeLinecap="round" />

        {/* mug */}
        <ellipse cx={iso(227, 77, 122)[0]} cy={iso(227, 77, 122)[1]} rx={7} ry={8} fill="none" stroke="#a991f5" strokeWidth={3.6} />
        <Solid base={circle(216, 84, 12)} z0={110} z1={136} tone={LILAC} />
        <ellipse cx={steamX} cy={steamY} rx={11.5} ry={6.6} fill="#342d44" />
        {[-5, 4].map((dx, i) => (
          <path
            key={dx}
            className="desk-steam"
            style={{ animationDelay: `${i * 1.4}s` }}
            d={`M${steamX + dx} ${steamY - 8} c -6 -7 6 -11 0 -19`}
            fill="none"
            stroke="#a9a3bd"
            strokeWidth={2}
            strokeLinecap="round"
            opacity={0.6}
          />
        ))}

        {/* lamp */}
        <polygon
          className="desk-light"
          points={pts([[head[0] - 10, head[1] + 6], [head[0] + 12, head[1] + 2], [pool[0] + 45, pool[1]], [pool[0] - 45, pool[1]]])}
          fill="url(#deskBeam)"
          opacity={light ? 1 : 0}
        />
        <Solid base={circle(244, 68, 13)} z0={110} z1={115} tone={BLACK} />
        <polyline points={pts([iso(244, 68, 115), iso(258, 50, 160), head])} fill="none" stroke="#1f1a2b" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
        <circle cx={iso(258, 50, 160)[0]} cy={iso(258, 50, 160)[1]} r={4} fill="#7c4dff" />
        <g transform={`translate(${head[0]} ${head[1]}) rotate(20)`}>
          <ellipse cy={9} rx={17} ry={6.5} fill={light ? "#ffffff" : "#0e0b14"} stroke="#342d44" strokeWidth={1} />
          <path d="M-17 9 C -15 -8 -6 -10 0 -10 C 6 -10 15 -8 17 9 C 8 15 -8 15 -17 9 Z" fill="#7c4dff" />
          <path d="M-12 4 C -10 -5 -6 -7 -2 -7" fill="none" stroke="#c9b6ff" strokeWidth={2} strokeLinecap="round" />
        </g>

        <Chair angle={angle} />
      </svg>

      <button
        type="button"
        className="desk-hit"
        style={area(14, -150, 112, -34)}
        aria-label={tr({ en: "Next image on the monitor", pt: "Próxima imagem no monitor" })}
        onClick={() => setScreen((s) => (s + 1) % SCREENS)}
      />
      <button
        type="button"
        className="desk-hit"
        style={area(148, -52, 196, 52)}
        aria-label={tr({ en: "Desk lamp", pt: "Luminária" })}
        aria-pressed={lampOn}
        onClick={() => {
          setLampOn(!light);
          setLampHover(false);
        }}
        onPointerEnter={(e) => e.pointerType === "mouse" && setLampHover(true)}
        onPointerLeave={() => setLampHover(false)}
      />
      <button
        type="button"
        className="desk-hit"
        style={area(-62, -34, 72, 36)}
        aria-label={tr({ en: "Keyboard", pt: "Teclado" })}
        onPointerDown={tapKeyboard}
        onClick={(e) => e.detail === 0 && tap(ENTER)}
      />
      <button
        type="button"
        className="desk-hit"
        style={area(14, 84, 100, 246)}
        aria-label={tr({ en: "Turn the chair", pt: "Girar a cadeira" })}
        onPointerEnter={(e) => e.pointerType === "mouse" && setTurned(true)}
        onPointerLeave={(e) => e.pointerType === "mouse" && setTurned(false)}
        onClick={(e) => (e.nativeEvent as globalThis.PointerEvent).pointerType !== "mouse" && setTurned((t) => !t)}
      />
    </div>
  );
}
