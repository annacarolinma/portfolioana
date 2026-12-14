import { useEffect, useState, type ReactNode } from "react";

// Tiny syntax-highlight helpers
const K = ({ children }: { children: ReactNode }) => <span className="text-[var(--code-keyword)]">{children}</span>;
const P = ({ children }: { children: ReactNode }) => <span className="text-[var(--code-prop)]">{children}</span>;
const S = ({ children }: { children: ReactNode }) => <span className="text-[var(--code-string)]">"{children}"</span>;
const C = ({ children }: { children: ReactNode }) => <span className="text-[var(--code-comment)] italic">{children}</span>;
const D = ({ children }: { children: ReactNode }) => <span className="text-[var(--code-punct)]">{children}</span>;

const list = (items: string[]) => (
  <>
    <D>[</D>
    {items.map((item, i) => (
      <span key={item}>
        <S>{item}</S>
        {i < items.length - 1 && <D>, </D>}
      </span>
    ))}
    <D>]</D>
  </>
);

const LINES: ReactNode[] = [
  <C>// who am i?</C>,
  <><K>const</K> <span className="text-white">ana</span> <D>=</D> <D>{"{"}</D></>,
  <>  <P>role</P><D>:</D> <S>Full-stack developer</S><D>,</D></>,
  <>  <P>superpower</P><D>:</D> <S>design → code</S><D>,</D></>,
  <>  <P>frontend</P><D>:</D> {list(["React", "TypeScript", "Tailwind"])}<D>,</D></>,
  <>  <P>backend</P><D>:</D> {list(["Node.js", "Python", "PostgreSQL"])}<D>,</D></>,
  <>  <P>design</P><D>:</D> {list(["Figma", "UI/UX", "Design systems"])}<D>,</D></>,
  <>  <P>basedIn</P><D>:</D> <S>Brazil</S><D>,</D></>,
  <><D>{"};"}</D></>,
  <span>&nbsp;</span>,
  <><span className="text-white">ana</span><D>.</D><span className="text-[#7FD8FF]">build</span><D>(</D><S>your next product</S><D>);</D></>,
];

/** Fake editor window with the code appearing line by line. */
export default function CodeWindow() {
  const reduceMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const [visible, setVisible] = useState(reduceMotion ? LINES.length : 0);

  useEffect(() => {
    if (visible >= LINES.length) return;
    const t = setTimeout(() => setVisible((v) => v + 1), visible === 0 ? 500 : 140);
    return () => clearTimeout(t);
  }, [visible]);

  return (
    <div className="relative w-full">
      {/* glow */}
      <div className="absolute -inset-px rounded-2xl bg-gradient-to-br from-[#9B6BFF]/50 via-transparent to-[#B794FF]/40 blur-[1px]" />

      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0E0C14]/95 shadow-2xl shadow-[#9B6BFF]/10 backdrop-blur">
        {/* title bar */}
        <div className="flex items-center gap-2 border-b border-white/[0.06] bg-white/[0.02] px-4 py-3">
          <span className="h-3 w-3 rounded-full bg-[#FF5F57]/80" />
          <span className="h-3 w-3 rounded-full bg-[#FEBC2E]/80" />
          <span className="h-3 w-3 rounded-full bg-[#28C840]/80" />
          <div className="ml-3 flex gap-1 font-mono text-xs">
            <span className="rounded-md border border-white/10 bg-white/[0.04] px-3 py-1 text-[#ECE9F3]">
              ana.ts
            </span>
            <span className="px-3 py-1 text-[#6B6580]">projects.tsx</span>
          </div>
        </div>

        {/* code */}
        <pre className="overflow-x-auto px-0 py-5 font-mono text-[12.5px] leading-[1.75] sm:text-[13.5px]">
          <code>
            {LINES.map((line, i) => (
              <div
                key={i}
                className={`flex transition-opacity duration-300 ${i < visible ? "opacity-100" : "opacity-0"}`}
              >
                <span className="w-10 shrink-0 select-none pr-4 text-right text-[#3E3A4D]">{i + 1}</span>
                <span className="whitespace-pre text-[#ECE9F3]">
                  {line}
                  {i === Math.min(visible, LINES.length) - 1 && <span className="caret" />}
                </span>
              </div>
            ))}
          </code>
        </pre>

        {/* status bar */}
        <div className="flex items-center justify-between border-t border-white/[0.06] bg-gradient-to-r from-[#9B6BFF]/15 to-[#B794FF]/10 px-4 py-1.5 font-mono text-[11px] text-[#9C97AD]">
          <span>● main</span>
          <span>TypeScript · UTF-8</span>
        </div>
      </div>
    </div>
  );
}
