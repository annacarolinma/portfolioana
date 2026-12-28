import { useState } from "react";
import toast from "react-hot-toast";
import { FaGithub, FaLinkedinIn, FaBehance } from "react-icons/fa";
import { HiOutlineEnvelope, HiArrowRight } from "react-icons/hi2";
import SectionHeader from "./sectionHeader";
import { SITE } from "../../data/site";
import { useTr } from "../../i18n/LanguageContext";

const EMPTY = { name: "", email: "", message: "", company: "" };

const inputClass =
  "w-full rounded-lg border border-[#DEDBE6] bg-white px-4 py-3 text-base text-[#0E0B14] placeholder:text-[#6B6580] outline-none transition focus:border-[#7C4DFF] focus:ring-2 focus:ring-[#7C4DFF]/25";

const SOCIALS = [
  { href: SITE.linkedin, label: "LinkedIn", icon: FaLinkedinIn },
  { href: SITE.github, label: "GitHub", icon: FaGithub },
  { href: SITE.behance, label: "Behance", icon: FaBehance },
];

export default function GetInTouch() {
  const [form, setForm] = useState(EMPTY);
  const [loading, setLoading] = useState(false);
  const tr = useTr();

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    const toastId = toast.loading(tr({ en: "Sending message...", pt: "Enviando mensagem..." }));

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(data.error || "Request failed");
      }

      toast.success(tr({ en: "Message sent, thank you!", pt: "Mensagem enviada, obrigada!" }), { id: toastId });
      setForm(EMPTY);
    } catch (err) {
      console.error(err);
      toast.error(tr({ en: "Couldn't send it. Please email me directly.", pt: "Não consegui enviar. Me mande um e-mail direto, por favor." }), { id: toastId });
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="mx-auto w-full max-w-6xl px-6">
      <SectionHeader
        label={tr({ en: "Contact", pt: "Contato" })}
        title={tr({ en: "Let's talk", pt: "Vamos conversar" })}
        description={tr({
          en: "Want to talk about a project, an idea or just say hi? Send me a message or find me on the links below.",
          pt: "Quer conversar sobre um projeto, uma ideia ou só dar um oi? Me mande uma mensagem ou me encontre nos links abaixo.",
        })}
      />

      <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr]">
        {/* Left */}
        <div className="flex flex-col gap-6 rounded-2xl border border-[#DEDBE6] bg-white p-7">
          <div>
            <p className="text-sm text-[#55505F]">E-mail</p>
            <a
              href={`mailto:${SITE.email}`}
              className="tap mt-2 inline-flex items-center gap-2 break-all text-lg font-medium text-[#0E0B14] transition hover:text-[#6A3FF0]"
            >
              <HiOutlineEnvelope className="shrink-0 text-[#6A3FF0]" />
              {SITE.email}
            </a>
          </div>

          <div>
            <p className="text-sm text-[#55505F]">{tr({ en: "Elsewhere", pt: "Redes" })}</p>
            {/* same buttons as the dock's external links */}
            <div className="mt-3 flex gap-2 md:mt-11">
              {SOCIALS.map(({ href, label, icon: Icon }) => (
                <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} className="dock-item">
                  <span className="dock-icon bg-[#0E0B14] text-white">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <span className="dock-label" aria-hidden="true">{label}</span>
                </a>
              ))}
            </div>
          </div>

        </div>

        {/* Right: form */}
        <form
          onSubmit={handleSubmit}
          className="relative grid gap-4 rounded-2xl border border-[#DEDBE6] bg-white p-7 sm:grid-cols-2"
        >
          {/* Honeypot: hidden from people, bots tend to fill it in */}
          <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
            <label>
              Company
              <input name="company" value={form.company} onChange={handleChange} tabIndex={-1} autoComplete="off" />
            </label>
          </div>
          <label className="flex flex-col gap-2 text-sm text-[#55505F]">
            {tr({ en: "Name", pt: "Nome" })}
            <input name="name" value={form.name} onChange={handleChange} required maxLength={100} placeholder={tr({ en: "Your name", pt: "Seu nome" })} className={inputClass} />
          </label>

          <label className="flex flex-col gap-2 text-sm text-[#55505F]">
            E-mail
            <input type="email" name="email" value={form.email} onChange={handleChange} required maxLength={200} placeholder={tr({ en: "you@company.com", pt: "voce@empresa.com" })} className={inputClass} />
          </label>

          <label className="flex flex-col gap-2 text-sm text-[#55505F] sm:col-span-2">
            {tr({ en: "Message", pt: "Mensagem" })}
            <textarea
              name="message"
              rows={5}
              value={form.message}
              onChange={handleChange}
              required
              maxLength={5000}
              placeholder={tr({ en: "Write your message...", pt: "Escreva sua mensagem..." })}
              className={`${inputClass} resize-none`}
            />
          </label>

          <div className="sm:col-span-2">
            <button type="submit" disabled={loading} className="btn-primary w-full justify-center disabled:opacity-50">
              {loading ? tr({ en: "Sending...", pt: "Enviando..." }) : tr({ en: "Send message", pt: "Enviar mensagem" })} <HiArrowRight />
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
