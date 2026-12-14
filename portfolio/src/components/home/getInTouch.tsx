import { useState } from "react";
import toast from "react-hot-toast";
import { FaGithub, FaLinkedinIn, FaBehance, FaInstagram } from "react-icons/fa";
import { HiOutlineEnvelope, HiArrowRight } from "react-icons/hi2";
import SectionHeader from "./sectionHeader";
import { SITE } from "../../data/site";
import { useTr } from "../../i18n/LanguageContext";

const EMPTY = { name: "", email: "", message: "", company: "" };

const inputClass =
  "w-full rounded-lg border border-white/10 bg-[#0B0A10]/80 px-4 py-3 text-[#ECE9F3] placeholder:text-[#6B6580] outline-none transition focus:border-[#9B6BFF] focus:ring-2 focus:ring-[#9B6BFF]/25";

const SOCIALS = [
  { href: SITE.linkedin, label: "LinkedIn", icon: FaLinkedinIn },
  { href: SITE.github, label: "GitHub", icon: FaGithub },
  { href: SITE.behance, label: "Behance", icon: FaBehance },
  { href: SITE.instagram, label: "Instagram", icon: FaInstagram },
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
        <div className="flex flex-col gap-6 rounded-2xl border border-white/[0.08] bg-[#110F18]/95 md:bg-[#110F18]/80 p-7 md:backdrop-blur">
          <div>
            <p className="text-sm text-[#9C97AD]">E-mail</p>
            <a
              href={`mailto:${SITE.email}`}
              className="mt-2 inline-flex items-center gap-2 break-all text-lg font-medium text-white transition hover:text-[#B794FF]"
            >
              <HiOutlineEnvelope className="shrink-0 text-[#9B6BFF]" />
              {SITE.email}
            </a>
          </div>

          <div>
            <p className="text-sm text-[#9C97AD]">{tr({ en: "Elsewhere", pt: "Redes" })}</p>
            <div className="mt-3 flex gap-3">
              {SOCIALS.map(({ href, label, icon: Icon }) => (
                <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} className="Btn">
                  <span className="BG" />
                  <span className="svgContainer">
                    <Icon size={18} className="text-white" />
                  </span>
                </a>
              ))}
            </div>
          </div>

        </div>

        {/* Right: form */}
        <form
          onSubmit={handleSubmit}
          className="relative grid gap-4 rounded-2xl border border-white/[0.08] bg-[#110F18]/95 md:bg-[#110F18]/80 p-7 md:backdrop-blur sm:grid-cols-2"
        >
          {/* Honeypot: hidden from people, bots tend to fill it in */}
          <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
            <label>
              Company
              <input name="company" value={form.company} onChange={handleChange} tabIndex={-1} autoComplete="off" />
            </label>
          </div>
          <label className="flex flex-col gap-2 text-sm text-[#9C97AD]">
            {tr({ en: "Name", pt: "Nome" })}
            <input name="name" value={form.name} onChange={handleChange} required maxLength={100} placeholder={tr({ en: "Your name", pt: "Seu nome" })} className={inputClass} />
          </label>

          <label className="flex flex-col gap-2 text-sm text-[#9C97AD]">
            E-mail
            <input type="email" name="email" value={form.email} onChange={handleChange} required maxLength={200} placeholder={tr({ en: "you@company.com", pt: "voce@empresa.com" })} className={inputClass} />
          </label>

          <label className="flex flex-col gap-2 text-sm text-[#9C97AD] sm:col-span-2">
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
