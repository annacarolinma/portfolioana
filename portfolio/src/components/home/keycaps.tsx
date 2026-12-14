import { useEffect, useState } from "react";
import { HiArrowTurnDownLeft } from "react-icons/hi2";
import { useTr } from "../../i18n/LanguageContext";

type Key = {
  id: string;
  label?: string;
  icon?: boolean;
  accent?: boolean;
  trigger: string; // keyboard key that presses it
};

const ROWS: Key[][] = [
  [
    { id: "design", label: "design", accent: true, trigger: "d" },
    { id: "meets", label: "meets", trigger: "m" },
    { id: "code", label: "code", trigger: "c" },
  ],
  [
    { id: "enter", icon: true, accent: true, trigger: "Enter" },
    { id: "ship", label: "ship", trigger: "s" },
    { id: "it", label: "it", trigger: "i" },
  ],
];

const ALL = ROWS.flat();

/** 3D keycaps that press down on click, hover or when the matching key is typed. */
export default function Keycaps() {
  const [pressed, setPressed] = useState<string | null>(null);
  const tr = useTr();

  useEffect(() => {
    const isTyping = (el: EventTarget | null) =>
      el instanceof HTMLElement && (el.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(el.tagName));

    const down = (e: KeyboardEvent) => {
      if (isTyping(e.target) || e.metaKey || e.ctrlKey || e.altKey) return;
      const key = ALL.find((k) => k.trigger.toLowerCase() === e.key.toLowerCase());
      if (key) setPressed(key.id);
    };
    const up = () => setPressed(null);

    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
    };
  }, []);

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="keycaps" role="group" aria-label="Design meets code. Ship it.">
        {ROWS.map((row, r) => (
          <div key={r} className="keycaps-row">
            {row.map((key) => (
              <button
                key={key.id}
                type="button"
                className={`keycap ${key.accent ? "keycap--accent" : ""} ${pressed === key.id ? "is-pressed" : ""}`}
                onPointerDown={() => setPressed(key.id)}
                onPointerUp={() => setPressed(null)}
                onPointerLeave={() => setPressed((p) => (p === key.id ? null : p))}
                aria-label={key.label ?? "enter"}
              >
                <span className="keycap-top">
                  {key.icon ? (
                    <span className="keycap-icon">
                      <HiArrowTurnDownLeft />
                    </span>
                  ) : (
                    key.label
                  )}
                </span>
              </button>
            ))}
          </div>
        ))}
      </div>

      <p className="hidden text-xs text-[#9C97AD] md:block">
        {tr({ en: "try typing", pt: "experimente digitar" })} <kbd className="kbd">d</kbd> <kbd className="kbd">m</kbd>{" "}
        <kbd className="kbd">c</kbd> {tr({ en: "or", pt: "ou" })} <kbd className="kbd">enter</kbd>
      </p>
      <p className="text-xs text-[#9C97AD] md:hidden">{tr({ en: "tap the keys", pt: "toque nas teclas" })}</p>
    </div>
  );
}
