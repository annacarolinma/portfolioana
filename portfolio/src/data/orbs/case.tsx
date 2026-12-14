import type { CaseStudyData } from "../../components/caseStudy/types";
import type { Lang } from "../../i18n/LanguageContext";
import coverorbs from "../../assets/images/coverorbs.webp";
import singuporbsflow from "../../assets/images/singuporbsflow.webp";
import expensestrackingorbs from "../../assets/images/expensestrackingorbs.webp";
import { prototypesData } from "./prototypes";

// Facts below were checked against the Orbs-FrontEnd and Orbs-BackEnd repositories.

const links = {
  front: "https://github.com/Luyzao/Orbs-FrontEnd",
  back: "https://github.com/Luyzao/Orbs-BackEnd",
};

const stack = ["Next.js", "React", "TypeScript", "Tailwind", "Prisma", "PostgreSQL", "Supabase", "OpenAI API", "Figma"];

const en: CaseStudyData = {
  title: "Orbs",
  tagline: "A personal-finance web app for young adults who want to understand where their money goes.",
  cover: coverorbs,
  tags: ["Web app", "Team project", "UI/UX", "Full-stack", "AI"],

  snapshot: {
    role: "UI/UX design and full-stack development of the calculator module",
    team: "5 people",
    timeline: "1 semester (6 months), 2025",
    platform: "Web (responsive)",
    stack,
    links: [
      { label: "Front-end repository", href: links.front },
      { label: "Back-end repository", href: links.back },
    ],
  },

  summary: {
    problem: "People starting their first job often don't know where their money goes, and most finance apps feel complicated or judgmental, so they give up.",
    solution: "A simple web app to log income and expenses, see each month in charts with an income-tax estimate, set goals and get tips from AI.",
    outcome: "A working product with login, tracking, a monthly calculator, goals and AI analysis, presented at PUC-Campinas.",
  },

  problem: (
    <>
      <p>
        The first salary is also the first time many people manage money on their own, usually without much financial
        education. What we kept hearing was the same: no idea where the money went at the end of the month, notes
        scattered everywhere, and finance apps abandoned after a few weeks.
      </p>
      <p>
        Our challenge was to make financial control feel simple and free of judgment, and to use AI for something that
        actually helps.
      </p>
    </>
  ),

  research: {
    method: (
      <p>
        We kept the research small and qualitative: our own experiences plus informal conversations with friends who had
        just started working. We weren't after statistics, but after the habits and frustrations that kept coming up.
      </p>
    ),
    insights: [
      {
        title: "\"Where did my money go?\"",
        text: "People couldn't tell where their salary went, or how much they could spend without feeling guilty.",
      },
      {
        title: "Anxiety makes people quit",
        text: "Money brought guilt and anxiety. Apps that felt like an audit were dropped within weeks.",
      },
      {
        title: "Simple, practical help",
        text: "They wanted to learn, but not with jargon. Short, concrete tips worked better than long explanations.",
      },
    ],
  },

  decisions: [
    {
      title: "A calm interface",
      why: "Anxiety was the main reason people quit, so we used soft colors, neutral language and clear summaries.",
      instead: "a dense dashboard that flags every overspend in red.",
    },
    {
      title: "Rules first, AI second",
      why: "The recommended budget per category comes from a fixed formula (salary, age, kids, savings goal). The AI only explains the difference and suggests what to do, so the numbers stay predictable.",
      instead: "letting the AI make up the budget numbers.",
    },
    {
      title: "Everything organized by month",
      why: "Income and expenses are saved with a date and always loaded one month at a time, so users can compare months and the charts make sense.",
      instead: "one running total mixing every month together.",
    },
    {
      title: "AI in a separate service",
      why: "The calls to OpenAI run in a small Express service, keeping the API key and the prompt away from the main API.",
      instead: "calling the model straight from the main back-end.",
    },
  ],

  design: {
    intro: (
      <p>
        I designed the flows and screens in Figma with one rule in mind: the most important number on each screen is the
        first thing you see. The calculator, which I also coded, splits the month into three blocks (income, expenses and
        an income-tax estimate) plus a chart of where the money goes.
      </p>
    ),
    flows: [
      { title: "Sign up and login", image: singuporbsflow },
      { title: "Expenses and insights", image: expensestrackingorbs },
    ],
    screens: prototypesData.images,
    demoVideo: prototypesData.demoVideo,
    solutions: [
      {
        title: "Home dashboard",
        description: "Brings income, expenses and goals together, so in a few seconds you know how the month is going.",
      },
      {
        title: "Calculator and AI tips",
        description: "Totals the month, estimates income tax and shows which categories take most of the money. Then the AI points out where it's possible to cut back.",
      },
    ],
    variant: "orbs",
  },

  engineering: {
    intro: (
      <p>
        Orbs has a Next.js front-end, a Next.js API using Prisma with a PostgreSQL database on Supabase (which also handles
        login), and a small Express service that talks to the OpenAI API. I was responsible for the calculator module, from
        the screen to the database.
      </p>
    ),
    architecture: [
      [
        { label: "Next.js front-end", detail: "Dashboard, calculator, goals, education", mine: true },
        { label: "Next.js API routes", detail: "Income, expenses, goals, charts", mine: true },
        { label: "Supabase", detail: "PostgreSQL with Prisma + login" },
      ],
      [
        { label: "Analysis request", detail: "The API asks for the month's analysis" },
        { label: "AI service", detail: "Express: budget formula + prompt" },
        { label: "OpenAI API", detail: "gpt-3.5-turbo writes the alerts and tips" },
      ],
    ],
    myPart: [
      "Designed and coded the calculator page, responsive down to small phones.",
      "Saving income by date, plus monthly totals for salary, extra income and other income.",
      "Income-tax estimate using Brazil's monthly tax brackets.",
      "API routes that load a month of income and expenses and prepare the chart data.",
      "Prisma schema changes and migrations for income.",
      "Visual polish on the login and education pages.",
    ],
    spotlight: {
      title: "How the AI tips work",
      body: (
        <>
          <p>
            This part was built by a teammate, but it's central to the product, so here's how it works. First, a regular
            function splits the salary into a recommended budget per category (housing, food, transport, health, leisure…),
            adjusted for age, number of kids and the savings goal.
          </p>
          <p>
            Then the AI receives both lists, recommended and actual spending, with clear instructions: only point out the
            categories over budget, suggest one practical way to cut each, always add a few general saving tips and avoid
            financial jargon.
          </p>
        </>
      ),
    },
  },

  outcome: {
    items: [
      "Working web app: sign up and login, income and expense tracking, monthly calculator, goals, charts and AI analysis.",
      "Education section with short, visual explanations of money topics.",
      "Presented at PUC-Campinas at the end of the semester.",
    ],
  },

  learnings: [
    {
      title: "Money math needs tests",
      text: "Looking at my code again for this page, I found a bug in the income-tax function: it applied the bracket deduction on top of a progressive calculation, so salaries above R$ 2,826 came out too low (R$ 0 instead of R$ 479 for R$ 5,000). The fix is the official formula (income × rate − deduction for that bracket), and the real lesson is to always cover calculations like this with unit tests.",
    },
    {
      title: "Talk to people outside your circle",
      text: "Our research was honest, but small and close to us. Next time I'd run a few quick usability tests with people outside the team before building.",
    },
    {
      title: "AI for words, not for numbers",
      text: "Keeping the math in regular code and letting the AI explain it made the feature predictable and easier to trust.",
    },
  ],
};

const pt: CaseStudyData = {
  ...en,
  tagline: "Uma aplicação web de finanças pessoais para jovens adultos que querem entender para onde vai o dinheiro.",
  tags: ["Aplicação web", "Projeto em equipe", "UI/UX", "Full stack", "IA"],

  snapshot: {
    role: "Design de UI/UX e desenvolvimento full stack do módulo de calculadora",
    team: "5 pessoas",
    timeline: "1 semestre (6 meses), 2025",
    platform: "Web (responsivo)",
    stack,
    links: [
      { label: "Repositório do front-end", href: links.front },
      { label: "Repositório do back-end", href: links.back },
    ],
  },

  summary: {
    problem: "Quem está no primeiro emprego muitas vezes não sabe para onde vai o dinheiro, e a maioria dos apps de finanças parece complicada ou cheia de julgamento. Aí a pessoa desiste.",
    solution: "Uma aplicação web simples para registrar receitas e gastos, ver cada mês em gráficos com estimativa de imposto de renda, definir metas e receber dicas da IA.",
    outcome: "Um produto funcionando, com login, controle de gastos, calculadora mensal, metas e análise com IA, apresentado na PUC-Campinas.",
  },

  problem: (
    <>
      <p>
        O primeiro salário também é a primeira vez que muita gente cuida do próprio dinheiro, quase sempre sem educação
        financeira. O que mais ouvimos foi sempre a mesma coisa: não saber para onde o dinheiro foi no fim do mês,
        anotações espalhadas e apps de finanças abandonados depois de poucas semanas.
      </p>
      <p>
        Nosso desafio foi deixar o controle financeiro simples e sem julgamento, e usar IA para algo que ajude de verdade.
      </p>
    </>
  ),

  research: {
    method: (
      <p>
        A pesquisa foi pequena e qualitativa: nossas próprias experiências e conversas informais com amigos que tinham
        acabado de começar a trabalhar. Não buscávamos estatística, e sim os hábitos e frustrações que se repetiam.
      </p>
    ),
    insights: [
      {
        title: "\"Para onde foi meu dinheiro?\"",
        text: "As pessoas não sabiam para onde ia o salário, nem quanto podiam gastar sem culpa.",
      },
      {
        title: "A ansiedade faz desistir",
        text: "Dinheiro trazia culpa e ansiedade. Apps que pareciam uma auditoria eram abandonados em semanas.",
      },
      {
        title: "Ajuda simples e prática",
        text: "Elas queriam aprender, mas sem termos técnicos. Dicas curtas e concretas funcionavam melhor que explicações longas.",
      },
    ],
  },

  decisions: [
    {
      title: "Uma interface calma",
      why: "A ansiedade era o principal motivo de desistência, então usamos cores suaves, linguagem neutra e resumos claros.",
      instead: "um painel cheio de informação que marca cada gasto a mais em vermelho.",
    },
    {
      title: "Primeiro as regras, depois a IA",
      why: "O orçamento recomendado por categoria vem de uma fórmula fixa (salário, idade, filhos, meta de economia). A IA só explica a diferença e sugere o que fazer, então os números são previsíveis.",
      instead: "deixar a IA inventar os valores do orçamento.",
    },
    {
      title: "Tudo organizado por mês",
      why: "Receitas e gastos são salvos com data e sempre carregados um mês por vez, então dá para comparar meses e os gráficos fazem sentido.",
      instead: "um total único misturando todos os meses.",
    },
    {
      title: "IA em um serviço separado",
      why: "As chamadas para a OpenAI rodam num pequeno serviço em Express, deixando a chave da API e o prompt longe da API principal.",
      instead: "chamar o modelo direto do back-end principal.",
    },
  ],

  design: {
    ...en.design,
    intro: (
      <p>
        Desenhei os fluxos e as telas no Figma com uma regra em mente: o número mais importante de cada tela é a primeira
        coisa que você vê. A calculadora, que eu também programei, divide o mês em três blocos (receitas, gastos e
        estimativa de imposto de renda) e um gráfico mostrando para onde vai o dinheiro.
      </p>
    ),
    flows: [
      { title: "Cadastro e login", image: singuporbsflow },
      { title: "Gastos e análises", image: expensestrackingorbs },
    ],
    solutions: [
      {
        title: "Painel inicial",
        description: "Reúne receitas, gastos e metas, para você saber em poucos segundos como está o mês.",
      },
      {
        title: "Calculadora e dicas da IA",
        description: "Soma o mês, estima o imposto de renda e mostra quais categorias levam mais dinheiro. Depois, a IA aponta onde dá para economizar.",
      },
    ],
  },

  engineering: {
    ...en.engineering,
    intro: (
      <p>
        O Orbs tem um front-end em Next.js, uma API em Next.js usando Prisma com banco PostgreSQL no Supabase (que também
        cuida do login) e um pequeno serviço em Express que conversa com a API da OpenAI. Fiquei responsável pelo módulo de
        calculadora, da tela até o banco de dados.
      </p>
    ),
    architecture: [
      [
        { label: "Front-end Next.js", detail: "Painel, calculadora, metas, educação", mine: true },
        { label: "API Next.js", detail: "Receitas, gastos, metas, gráficos", mine: true },
        { label: "Supabase", detail: "PostgreSQL com Prisma + login" },
      ],
      [
        { label: "Pedido de análise", detail: "A API pede a análise do mês" },
        { label: "Serviço de IA", detail: "Express: fórmula de orçamento + prompt" },
        { label: "API da OpenAI", detail: "O gpt-3.5-turbo escreve os alertas e dicas" },
      ],
    ],
    myPart: [
      "Desenhei e programei a página da calculadora, responsiva até celulares pequenos.",
      "Salvamento das receitas por data e totais mensais de salário, renda extra e outras rendas.",
      "Estimativa de imposto de renda com as faixas mensais do Brasil.",
      "Rotas da API que carregam um mês de receitas e gastos e preparam os dados do gráfico.",
      "Alterações no schema do Prisma e migrações para as receitas.",
      "Ajustes visuais nas páginas de login e de educação.",
    ],
    spotlight: {
      title: "Como funcionam as dicas da IA",
      body: (
        <>
          <p>
            Essa parte foi feita por uma colega do time, mas ela é central no produto, então explico como funciona. Primeiro,
            uma função comum divide o salário num orçamento recomendado por categoria (moradia, alimentação, transporte, saúde,
            lazer…), ajustado pela idade, número de filhos e meta de economia.
          </p>
          <p>
            Depois, a IA recebe as duas listas, o recomendado e o gasto real, com instruções claras: só apontar as categorias
            acima do orçamento, sugerir uma forma prática de reduzir cada uma, sempre incluir algumas dicas gerais de economia e
            evitar termos financeiros complicados.
          </p>
        </>
      ),
    },
  },

  outcome: {
    items: [
      "Aplicação web funcionando: cadastro e login, controle de receitas e gastos, calculadora mensal, metas, gráficos e análise com IA.",
      "Seção de educação com explicações curtas e visuais sobre finanças.",
      "Apresentado na PUC-Campinas no fim do semestre.",
    ],
  },

  learnings: [
    {
      title: "Conta de dinheiro precisa de teste",
      text: "Revendo meu código para esta página, encontrei um bug na função de imposto de renda: ela aplicava a dedução da faixa em cima de um cálculo progressivo, então salários acima de R$ 2.826 ficavam com imposto baixo demais (R$ 0 em vez de R$ 479 para R$ 5.000). A correção é usar a fórmula oficial (renda × alíquota − dedução da faixa), e a lição de verdade é sempre cobrir cálculos assim com testes unitários.",
    },
    {
      title: "Conversar com gente de fora",
      text: "Nossa pesquisa foi honesta, mas pequena e próxima demais de nós. Da próxima vez eu faria alguns testes rápidos de usabilidade com pessoas de fora do time antes de construir.",
    },
    {
      title: "IA para palavras, não para números",
      text: "Deixar a conta no código comum e a IA só explicando deixou a funcionalidade previsível e mais confiável.",
    },
  ],
};

export const orbsCase: Record<Lang, CaseStudyData> = { en, pt };
