# Ana Carolina — Portfolio

Personal portfolio of **Ana Carolina**, a full-stack developer with a designer's eye.
Live at **[portfolioana.vercel.app](https://portfolioana.vercel.app/)**.

It presents my case studies (research → design → code), the stack I work with, and a contact form.

## Stack

- **React 19 + TypeScript**, bundled with **Vite**
- **Tailwind CSS v4** for styling, with design tokens in `src/App.css`
- **React Router** with lazy-loaded routes (each case study is its own chunk)
- **Framer Motion** and **GSAP** for animations; **OGL** (WebGL) for the particle background
- **Vercel Function + Resend** for the contact form (`api/contact.ts`), with server-side validation and a honeypot field
- Deployed on **Vercel**

## Design

- Dark theme: near-black base with violet (`#9B6BFF`) and pink (`#F062C0`) accents
- Code/IDE visual language: editor window in the hero, file tabs on project cards, `// 01.` section labels
- Type: **Inter** for text, **JetBrains Mono** for code-flavored details
- Respects `prefers-reduced-motion`

## Project structure

```
src/
  components/
    home/         hero (apresentation + codeWindow), project cards, contact
    aboutMe/      stack groups, journey timeline
    projects/     reusable case-study sections (cover, research, ideation, prototypes...)
    backgrounds/  particle field + grid background
  data/
    site.ts       links and contact info
    orbs/, starfocus/   content for each case study
  pages/          Home, About, Orbs, Starfocus, NotFound
api/
  contact.ts      serverless function that sends the contact form via Resend
```

## Running locally

```bash
cd portfolio
npm install
npm run dev
```

The contact form posts to `/api/contact`, a Vercel serverless function. It needs these
environment variables in Vercel (Settings → Environment Variables), **without** a `VITE_` prefix
so they never reach the browser:

```
RESEND_API_KEY=re_...           # from resend.com
CONTACT_TO_EMAIL=you@email.com  # inbox that receives the messages
CONTACT_FROM=                   # optional, needs a verified domain in Resend
```

`npm run dev` serves the site only. To test the form locally, run `vercel dev`
with the same variables in a `.env` file.

## Contact

[LinkedIn](https://www.linkedin.com/in/ana-carolina-morelli-chaves-8959a0228/) · [GitHub](https://github.com/annacarolinma) · carolinamorellichaves@gmail.com
# portfolioana

https://portfolioana.vercel.app/
