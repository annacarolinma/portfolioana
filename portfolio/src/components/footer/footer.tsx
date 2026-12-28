import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent, type MouseEvent, type ReactNode } from "react";
import { Link } from "react-router-dom";
import SectionLink from "../../utils/sectionLink";
import { NAV_LINKS, SITE } from "../../data/site";
import { PROJECTS } from "../../data/projects";
import { SKILL_GROUPS } from "../../data/skills";
import { useTr } from "../../i18n/LanguageContext";

type Command = "whoami" | "projects" | "stack" | "contact" | "about" | "help";
type Entry = { id: number; input: string };

const INTRO: Command[] = ["whoami", "projects", "stack", "contact"];
const MAX_ENTRIES = 6;
const CHIPS = ["whoami", "projects", "stack", "contact", "about", "clear"] as const;
// both languages work when typed; Tab completes the current one first
const OTHER_WORDS = ["help", "projetos", "projects", "contato", "contact", "sobre", "about"];

const ALIASES: Record<string, Command> = {
  help: "help",
  whoami: "whoami",
  projetos: "projects",
  projects: "projects",
  "ls ~/projetos": "projects",
  "ls ~/projects": "projects",
  stack: "stack",
  "ls ~/stack": "stack",
  contato: "contact",
  contact: "contact",
  sobre: "about",
  about: "about",
};

const linkClass = "tap";

function Prompt({ children }: { children?: ReactNode }) {
  return (
    <p className="flex gap-2 text-[#ffe0aa]">
      <span aria-hidden="true">$</span>
      <span className="min-w-0 break-all">{children}</span>
    </p>
  );
}

/** Terminal that types a short presentation when it scrolls into view, then accepts commands. */
function Terminal() {
  const tr = useTr();
  const boxRef = useRef<HTMLDivElement>(null);
  const screenRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const nextId = useRef(0);

  const [reduceMotion] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [visible, setVisible] = useState(false);
  const [step, setStep] = useState(reduceMotion ? INTRO.length : 0);
  const [chars, setChars] = useState(0);
  const [cleared, setCleared] = useState(false);
  const [entries, setEntries] = useState<Entry[]>([]);
  const [value, setValue] = useState("");
  // a command picked from a chip, being typed into the input
  const [auto, setAuto] = useState<string | null>(null);
  const history = useRef<string[]>([]);
  const historyAt = useRef(0);

  const done = step >= INTRO.length;

  const commandText: Record<Command, string> = {
    whoami: "whoami",
    projects: tr({ en: "ls ~/projects", pt: "ls ~/projetos" }),
    stack: "ls ~/stack",
    contact: tr({ en: "contact", pt: "contato" }),
    about: tr({ en: "about", pt: "sobre" }),
    help: "help",
  };
  const current = done ? "" : commandText[INTRO[step]];

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.4 });
    observer.observe(box);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible || done) return;
    const typing = chars < current.length;
    const timer = window.setTimeout(
      () => {
        if (typing) setChars(chars + 1);
        else {
          setStep(step + 1);
          setChars(0);
        }
      },
      typing ? 60 : 420
    );
    return () => window.clearTimeout(timer);
  }, [visible, done, chars, current, step]);

  // keep the newest line in view without moving the page
  useEffect(() => {
    const screen = screenRef.current;
    if (screen) screen.scrollTop = screen.scrollHeight;
  }, [step, chars, entries]);

  const chipLabel = (chip: (typeof CHIPS)[number]) =>
    chip === "clear" ? "clear" : chip === "projects" ? tr({ en: "projects", pt: "projetos" }) : commandText[chip].replace("ls ~/", "");

  function chips(list: readonly (typeof CHIPS)[number][]) {
    return (
      <div className="chips">
        {list.map((chip) => (
          <button key={chip} type="button" onClick={() => pick(chipLabel(chip))}>
            {chipLabel(chip)}
          </button>
        ))}
      </div>
    );
  }

  function output(command: Command) {
    switch (command) {
      case "whoami":
        return <p>ana carolina · full-stack developer &amp; designer</p>;
      case "projects":
        return (
          <ul>
            {PROJECTS.map((p) => (
              <li key={p.slug} className="flex flex-wrap items-center gap-x-3">
                <Link to={p.link} className={linkClass}>
                  {p.title.toLowerCase()}/
                </Link>
                <span>
                  {tr(p.type)} · {p.year}
                </span>
              </li>
            ))}
          </ul>
        );
      case "stack":
        return (
          <dl>
            {SKILL_GROUPS.map((group) => (
              <div key={group.title.en} className="mb-1">
                <dt className="text-[#ffe0aa]">{tr(group.title).toLowerCase()}</dt>
                <dd>{group.skills.map((skill) => skill.name.toLowerCase()).join(", ")}</dd>
              </div>
            ))}
          </dl>
        );
      case "contact":
        return (
          <dl>
            {[
              { name: "email", text: SITE.email, href: `mailto:${SITE.email}` },
              { name: "github", text: "annacarolinma", href: SITE.github },
              { name: "linkedin", text: "Ana Carolina", href: SITE.linkedin },
              { name: "behance", text: "anaCarolinak", href: SITE.behance },
            ].map((item) => (
              // the value drops to its own line when it doesn't fit beside the label
              <div key={item.name} className="flex flex-wrap items-center gap-x-4">
                <dt className="w-[8ch]">{item.name}</dt>
                <dd className="max-w-full break-all">
                  <a
                    href={item.href}
                    className={linkClass}
                    {...(item.name === "email" ? {} : { target: "_blank", rel: "noreferrer" })}
                  >
                    {item.text}
                  </a>
                </dd>
              </div>
            ))}
          </dl>
        );
      case "about":
        return (
          <div>
            {/* same words as the About page */}
            <p>
              {tr({
                en: "I'm a full-stack developer from Brazil, and I recently graduated in Software Engineering at PUC-Campinas.",
                pt: "Sou desenvolvedora full stack e me formei recentemente em Engenharia de Software na PUC-Campinas.",
              })}
            </p>
            <Link to="/about" className={linkClass}>
              {tr({ en: "read more", pt: "ler mais" })}
            </Link>
          </div>
        );
      case "help":
        return chips(CHIPS);
    }
  }

  function finishIntro() {
    setStep(INTRO.length);
    setChars(0);
  }

  function run(raw: string) {
    const input = raw.trim();
    setValue("");
    setAuto(null);
    if (!input) return;
    finishIntro();
    history.current.push(input);
    historyAt.current = history.current.length;
    if (input.toLowerCase() === "clear") {
      setCleared(true);
      setEntries([]);
      return;
    }
    const id = nextId.current++;
    // running the same command again replaces it instead of stacking copies
    setEntries((prev) =>
      [...prev.filter((e) => e.input.toLowerCase() !== input.toLowerCase()), { id, input }].slice(-MAX_ENTRIES)
    );
  }

  function pick(command: string) {
    finishIntro();
    if (reduceMotion) return run(command);
    setValue("");
    setAuto(command);
  }

  // type the picked command into the input, then run it
  const runRef = useRef(run);
  useEffect(() => {
    runRef.current = run;
  });
  useEffect(() => {
    if (auto === null) return;
    const typing = value.length < auto.length;
    const timer = window.setTimeout(
      () => (typing ? setValue(auto.slice(0, value.length + 1)) : runRef.current(auto)),
      typing ? 30 : 180
    );
    return () => window.clearTimeout(timer);
  }, [auto, value]);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    run(value);
  }

  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "ArrowUp" || e.key === "ArrowDown") {
      e.preventDefault();
      const list = history.current;
      historyAt.current = Math.min(list.length, Math.max(0, historyAt.current + (e.key === "ArrowUp" ? -1 : 1)));
      setValue(list[historyAt.current] ?? "");
    } else if (e.key === "Tab" && !e.shiftKey && value) {
      // only take over Tab when there is something to complete, so keyboard users can still leave
      const match = [...CHIPS.map(chipLabel), ...OTHER_WORDS].find((word) => word.startsWith(value.toLowerCase()));
      if (match && match !== value) {
        e.preventDefault();
        setValue(match);
      }
    }
  }

  // clicking anywhere in the window focuses the input, unless the click is on a link or selects text
  function handleClick(e: MouseEvent) {
    if ((e.target as HTMLElement).closest("a, input, button") || window.getSelection()?.toString()) return;
    inputRef.current?.focus({ preventScroll: true });
  }

  return (
    <div ref={boxRef} onClick={handleClick} className="crt cursor-text">
      <div
        ref={screenRef}
        className="screen"
      >
        {!cleared &&
          INTRO.map((command, i) =>
            i < step ? (
              <div key={command} className="mb-1">
                <Prompt>{commandText[command]}</Prompt>
                {output(command)}
              </div>
            ) : null
          )}

        {!done && (
          <Prompt>
            {current.slice(0, chars)}
            <span className="caret" aria-hidden="true" />
          </Prompt>
        )}

        <div role="log" aria-live="polite">
          {entries.map(({ id, input }) => {
            const command = ALIASES[input.toLowerCase().replace(/\s+/g, " ")];
            return (
              <div key={id} className="mb-1">
                <Prompt>{input}</Prompt>
                {command ? (
                  output(command)
                ) : (
                  <p className="break-all">
                    {tr({
                      en: `command not found: ${input} (type help)`,
                      pt: `comando não encontrado: ${input} (digite help)`,
                    })}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        {/* stays focusable while the intro is typing; focusing it skips to the end */}
        <form onSubmit={handleSubmit} className={`flex items-center gap-2 ${done ? "" : "h-0 overflow-hidden opacity-0"}`}>
          <span aria-hidden="true">$</span>
          <input
            ref={inputRef}
            value={value}
            onChange={(e) => {
              setAuto(null);
              setValue(e.target.value);
            }}
            onKeyDown={handleKeyDown}
            onFocus={finishIntro}
            aria-label={tr({ en: "Terminal command", pt: "Comando do terminal" })}
            placeholder={tr({ en: "type a command or tap below", pt: "digite um comando ou toque abaixo" })}
            maxLength={60}
            autoComplete="off"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            enterKeyHint="send"
            className="tap min-w-0 flex-1 border-b border-transparent bg-transparent text-base text-[#ffe0aa] caret-[#f2b257] outline-none placeholder:text-xs placeholder:text-[#b58b52] sm:placeholder:text-sm focus:border-[#f2b257]"
          />
        </form>
      </div>

      {chips(CHIPS)}
    </div>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();
  const tr = useTr();

  return (
    <footer className="foot">
      <div className="wrap flex flex-col gap-8">
        <Terminal />

        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="space-y-2">
            <p className="font-silkscreen text-base">Ana Carolina</p>
            <p className="text-sm">
              {tr({ en: "Designed and built by me", pt: "Projetado e construído por mim" })} · {year}
            </p>
          </div>

          <ul className="flex flex-wrap gap-5 text-sm">
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <SectionLink to={link.to} className="tap">
                  {tr(link.label)}
                </SectionLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
