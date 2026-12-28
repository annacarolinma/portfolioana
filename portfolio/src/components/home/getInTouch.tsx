import { useState } from "react";
import toast from "react-hot-toast";
import { SITE } from "../../data/site";
import { useTr } from "../../i18n/LanguageContext";

const EMPTY = { name: "", email: "", message: "", company: "" };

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
    <section className="band">
      <div className="wrap contact">
        <div>
          <h2 className="plate-h2">{tr({ en: "Let's talk", pt: "Vamos conversar" })}</h2>
          <p>
            {tr({
              en: "Want to talk about a project, an idea or just say hi? Send me a message or find me on the links below.",
              pt: "Quer conversar sobre um projeto, uma ideia ou só dar um oi? Me mande uma mensagem ou me encontre nos links abaixo.",
            })}
          </p>
          <div className="links">
            <a href={SITE.github} target="_blank" rel="noreferrer">GitHub</a>
            <a href={SITE.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a href={SITE.behance} target="_blank" rel="noreferrer">Behance</a>
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="form-sheet relative">
          {/* Honeypot: hidden from people, bots tend to fill it in */}
          <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
            <label>
              Company
              <input name="company" value={form.company} onChange={handleChange} tabIndex={-1} autoComplete="off" />
            </label>
          </div>
          <label>
            {tr({ en: "Name", pt: "Nome" })}
            <input name="name" value={form.name} onChange={handleChange} required maxLength={100} placeholder={tr({ en: "Your name", pt: "Seu nome" })} />
          </label>

          <label>
            E-mail
            <input type="email" name="email" value={form.email} onChange={handleChange} required maxLength={200} placeholder={tr({ en: "you@company.com", pt: "voce@empresa.com" })} />
          </label>

          <label className="full">
            {tr({ en: "Message", pt: "Mensagem" })}
            <textarea name="message" rows={5} value={form.message} onChange={handleChange} required maxLength={5000} placeholder={tr({ en: "Write your message...", pt: "Escreva sua mensagem..." })} />
          </label>

          <button type="submit" disabled={loading} className="btn-primary send disabled:opacity-50">
            {loading ? tr({ en: "Sending...", pt: "Enviando..." }) : tr({ en: "Send message", pt: "Enviar mensagem" })}
          </button>
        </form>
      </div>
    </section>
  );
}
