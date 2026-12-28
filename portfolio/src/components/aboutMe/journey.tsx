import { useTr } from "../../i18n/LanguageContext";

const journey = [
  {
    year: { en: "2016", pt: "2016" },
    title: { en: "It started with blogs", pt: "Tudo começou com blogs" },
    text: {
      en: "On Tumblr and Amino I joined design communities and touched HTML for the first time, customizing my blogs. I shared Photoshop tutorials, started a YouTube channel about design and made book covers for writers on Wattpad, my first real clients and briefs.",
      pt: "No Tumblr e no Amino entrei em comunidades de design e tive meu primeiro contato com HTML, customizando meus blogs. Compartilhei tutoriais de Photoshop, criei um canal no YouTube sobre design e fiz capas de livro para escritores no Wattpad, meus primeiros clientes e briefings de verdade.",
    },
  },
  {
    year: { en: "Design → UI/UX", pt: "Design → UI/UX" },
    title: { en: "From pretty to useful", pt: "Do bonito ao útil" },
    text: {
      en: "Over time I got more interested in how people use things than in how they look: usability, interaction, accessibility and how it feels to navigate a product.",
      pt: "Com o tempo, fiquei mais interessada em como as pessoas usam as coisas do que em como elas parecem: usabilidade, interação, acessibilidade e a sensação de navegar por um produto.",
    },
  },
  {
    year: { en: "Software Engineering", pt: "Engenharia de Software" },
    title: { en: "Learning to build it", pt: "Aprendendo a construir" },
    text: {
      en: "At PUC-Campinas I learned to turn ideas into working systems: logic, data structures, architecture and how front-end and back-end fit together. Every semester project became a chance to design and code at the same time.",
      pt: "Na PUC-Campinas aprendi a transformar ideias em sistemas funcionando: lógica, estruturas de dados, arquitetura e como front-end e back-end se conectam. Cada projeto de semestre virou uma chance de desenhar e programar ao mesmo tempo.",
    },
  },
  {
    year: { en: "Today", pt: "Hoje" },
    title: { en: "Full-stack, with a designer's eye", pt: "Full stack, com olhar de designer" },
    text: {
      en: "I work across the whole product, from interface design to React front-ends and the APIs and databases behind them. Right now I'm going deeper into back-end and AI through new projects.",
      pt: "Trabalho no produto inteiro, do design de interface ao front em React e às APIs e bancos de dados por trás dele. Agora estou me aprofundando em back-end e IA com projetos novos.",
    },
  },
];

export default function Journey() {
  const tr = useTr();

  return (
    <section>
      <h2 className="plate-h2">{tr({ en: "My journey", pt: "Minha trajetória" })}</h2>
      <ol className="mt-8 border-t-2 border-[var(--ink)]">
        {journey.map((item) => (
          <li key={item.title.en} className="grid gap-2 border-b border-[var(--rule)] py-6 md:grid-cols-[5fr_6fr] md:gap-12">
            <div>
              <p className="font-mono text-sm text-[var(--ink-2)]">{tr(item.year)}</p>
              <h3 className="mt-1 text-[22px] leading-snug font-bold">{tr(item.title)}</h3>
            </div>
            <p className="text-[var(--ink-2)]">{tr(item.text)}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
