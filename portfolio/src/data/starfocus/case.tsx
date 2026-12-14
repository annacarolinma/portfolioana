import type { CaseStudyData } from "../../components/caseStudy/types";
import type { Lang } from "../../i18n/LanguageContext";
import coverstarfocus from "../../assets/images/coverstarfocus.webp";
import loginFlow from "../../assets/images/loginandhomestar.webp";
import taskFlow from "../../assets/images/taskflowmanagement.webp";
import { prototypesData } from "./prototypes";

// Facts below were checked against the StarFocus repository (app + Java server).

const repo = "https://github.com/annacarolinma/StarFocus";
const stack = ["Kotlin", "XML layouts", "Firebase Auth", "Cloud Firestore", "Java (sockets)", "MPAndroidChart", "Figma", "Illustrator"];
const statSource = {
  label: "gov.br, 2022",
  href: "https://www.gov.br/saude/pt-br/assuntos/noticias/2022/setembro/entre-5-e-8-da-populacao-mundial-apresenta-transtorno-de-deficit-de-atencao-com-hiperatividade",
};

const en: CaseStudyData = {
  title: "Starfocus",
  tagline: "An Android app that turns daily routines into a story, to help children with ADHD stay organized.",
  cover: coverstarfocus,
  tags: ["Android app", "Team project", "UI/UX", "Gamification", "Kotlin"],

  snapshot: {
    role: "UI/UX design, illustration and Android front-end",
    team: "5 people",
    timeline: "1 semester (6 months), 2024",
    platform: "Android",
    stack,
    links: [{ label: "GitHub repository", href: repo }],
  },

  summary: {
    problem: "Children with ADHD struggle to keep a routine, and regular to-do apps lose their attention within days.",
    solution: "A routine app where finishing the day's tasks moves a story forward and unlocks outfits for a monster friend and a mini-game, with a progress report for parents.",
    outcome: "A working Android app with accounts, tasks, progress, rewards and reports, presented at PUC-Campinas.",
  },

  problem: (
    <>
      <p>
        Long tasks, forgotten instructions and broken routines are part of everyday life for many children with ADHD.
        There are plenty of organizer apps, but they're made for adults: lists and checkboxes that can't hold a child's
        attention.
      </p>
      <p>Our question was how to make a routine app a child actually wants to open every day, and that parents can follow.</p>
    </>
  ),
  stat: { value: "5–8%", label: "of the world's population has ADHD, according to Brazil's Ministry of Health.", source: statSource },

  research: {
    method: (
      <p>
        The idea came from our own experiences and from people close to the team. We combined those stories with reading
        about ADHD, gamification and existing routine apps, to understand what keeps children interested.
      </p>
    ),
    insights: [
      { title: "Small steps, not long lists", text: "Focus breaks on long tasks. Short, concrete tasks for a single day are easier to start and finish." },
      { title: "Quick, visual rewards", text: "Children respond much more to visual cues and instant feedback than to a ticked box." },
      { title: "Parents want to follow along", text: "Families want to see progress without standing over the child's shoulder." },
    ],
  },

  decisions: [
    {
      title: "A story instead of a checklist",
      why: "Finishing 100% of the day's tasks unlocks the next chapter of a story with a monster friend, so the routine has a reason to continue tomorrow.",
      instead: "points and streaks, which feel abstract to young kids.",
    },
    {
      title: "A friend the child owns",
      why: "The child names the monster and dresses it with outfits earned through progress, which creates a bond with the app.",
      instead: "a generic mascot that only shows up on empty screens.",
    },
    {
      title: "A report for parents",
      why: "A chart of completed tasks lets parents follow the routine without turning the app into a way to watch the child.",
      instead: "a separate parent app, which would have doubled the work.",
    },
    {
      title: "Care with a health topic",
      why: "We're not health professionals, so the app never diagnoses or promises treatment. It's a routine helper, with language that encourages and never shames.",
      instead: "claims about improving symptoms that we couldn't back up.",
    },
  ],

  design: {
    intro: (
      <p>
        I created the visual identity and designed the screens in Figma and Illustrator: playful colors with strong contrast,
        rounded shapes and big buttons for small hands. Every reward gets its own moment on screen: a new chapter on the
        story map, a "new" badge on the closet, an animation when the monster gets its name.
      </p>
    ),
    flows: [
      { title: "Login", image: loginFlow },
      { title: "Tasks", image: taskFlow },
    ],
    screens: prototypesData.images,
    demoVideo: prototypesData.demoVideo,
    solutions: [
      { title: "Tasks and progress", description: "The home screen shows the day's tasks, the progress bar and the next reward, with clear visual cues to keep the child going." },
      { title: "Story map", description: "Chapters and the mini-game unlock here. The child helps the monster face the villain as the routine moves forward." },
    ],
  },

  engineering: {
    intro: (
      <p>
        The app is native Android in Kotlin with XML layouts. Firebase handles accounts and stores each child's data in Cloud
        Firestore (tasks, chapters and outfits). A small Java server, connected through sockets, calculates the day's
        progress and the data for the parents' report. I built most of the interface.
      </p>
    ),
    architecture: [
      [
        { label: "Android app (Kotlin)", detail: "Screens, navigation, story map, closet, dialogs", mine: true },
        { label: "Firebase", detail: "Auth for accounts + Firestore for tasks, chapters and outfits" },
      ],
      [
        { label: "Socket client (app)", detail: "Sends tasks done and total for the day" },
        { label: "Java server", detail: "Calculates progress % and report data" },
        { label: "Reward check (app)", detail: "At 100%, unlocks new content in Firestore" },
      ],
    ],
    myPart: [
      "Visual identity, theme, colors and styles for the whole app.",
      "Sign-up and login screens, and the screen where the child names the monster, with animation.",
      "Bottom navigation with animation, and the panel to add a task.",
      "Profile screen: rename the monster and log out.",
      "The intro story and the progress chapters.",
      "Story map with locked and unlocked chapters, read from Firestore.",
      "Closet with an outfit carousel and \"new\" badges.",
      "Error dialogs, the report button and the project documentation.",
    ],
    spotlight: {
      title: "The hardest part: designing around ADHD",
      body: (
        <>
          <p>
            The code was manageable. The hard part was the subject: designing for children and for a health condition without
            being specialists. Every choice went through one question: does this encourage, or could it make a child feel bad?
          </p>
          <p>
            That's why the app rewards progress instead of tracking failures, keeps tasks to a single day, and gives parents a
            report instead of alerts. If I kept working on it, the next step would be testing it with occupational therapists
            and families.
          </p>
        </>
      ),
    },
  },

  outcome: {
    items: [
      "Working Android app: accounts, daily tasks, progress bar, story chapters, outfits, mini-game and parents' report.",
      "Full visual identity and illustrations, made by me in Figma and Illustrator.",
      "Presented at PUC-Campinas at the end of the semester.",
    ],
  },

  learnings: [
    { title: "Test with real users early", text: "We designed from personal experience and reading. Testing a prototype with a few families and specialists would have caught problems much earlier." },
    { title: "Content as data", text: "Each outfit and chapter is its own field and screen. Next time I'd store rewards as a list in the database, so adding content wouldn't need new code." },
    { title: "Accessibility helps everyone", text: "Big buttons, strong contrast and short text helped every user, not just the children we designed for." },
  ],
};

const pt: CaseStudyData = {
  ...en,
  tagline: "Um app Android que transforma a rotina do dia em uma história, para ajudar crianças com TDAH a se organizarem.",
  tags: ["App Android", "Projeto em equipe", "UI/UX", "Gamificação", "Kotlin"],

  snapshot: {
    role: "Design de UI/UX, ilustração e front-end Android",
    team: "5 pessoas",
    timeline: "1 semestre (6 meses), 2024",
    platform: "Android",
    stack,
    links: [{ label: "Repositório no GitHub", href: repo }],
  },

  summary: {
    problem: "Crianças com TDAH têm dificuldade de manter uma rotina, e os apps de tarefas comuns perdem a atenção delas em poucos dias.",
    solution: "Um app de rotina em que concluir as tarefas do dia avança uma história e desbloqueia roupas para um amigo monstrinho e um minijogo, com um relatório de progresso para os pais.",
    outcome: "Um app Android funcionando, com contas, tarefas, progresso, recompensas e relatórios, apresentado na PUC-Campinas.",
  },

  problem: (
    <>
      <p>
        Tarefas longas, instruções esquecidas e rotinas quebradas fazem parte do dia a dia de muitas crianças com TDAH.
        Existem vários apps de organização, mas eles são feitos para adultos: listas e caixinhas de marcar que não seguram a
        atenção de uma criança.
      </p>
      <p>Nossa pergunta foi: como fazer um app de rotina que a criança queira abrir todo dia, e que os pais consigam acompanhar?</p>
    </>
  ),
  stat: { value: "5–8%", label: "da população mundial tem TDAH, segundo o Ministério da Saúde.", source: statSource },

  research: {
    method: (
      <p>
        A ideia surgiu de experiências nossas e de pessoas próximas ao time. Juntamos esses relatos com leituras sobre TDAH,
        gamificação e apps de rotina que já existem, para entender o que mantém uma criança interessada.
      </p>
    ),
    insights: [
      { title: "Passos pequenos, não listas longas", text: "O foco se perde nas tarefas longas. Tarefas curtas e concretas, de um dia só, são mais fáceis de começar e terminar." },
      { title: "Recompensas rápidas e visuais", text: "Crianças respondem muito mais a estímulos visuais e retorno imediato do que a uma caixinha marcada." },
      { title: "Os pais querem acompanhar", text: "As famílias querem ver o progresso sem ficar em cima da criança." },
    ],
  },

  decisions: [
    {
      title: "Uma história no lugar de uma lista",
      why: "Concluir 100% das tarefas do dia desbloqueia o próximo capítulo de uma história com um amigo monstrinho, então a rotina tem um motivo para continuar no dia seguinte.",
      instead: "pontos e sequências, que são abstratos demais para crianças pequenas.",
    },
    {
      title: "Um amigo que é da criança",
      why: "A criança dá nome ao monstrinho e veste ele com roupas conquistadas pelo progresso, o que cria um vínculo com o app.",
      instead: "um mascote genérico que só aparece em telas vazias.",
    },
    {
      title: "Um relatório para os pais",
      why: "Um gráfico das tarefas concluídas permite que os pais acompanhem a rotina sem transformar o app numa forma de vigiar a criança.",
      instead: "um app separado para os pais, que dobraria o trabalho.",
    },
    {
      title: "Cuidado com um tema de saúde",
      why: "Não somos profissionais de saúde, então o app nunca faz diagnóstico nem promete tratamento. Ele é um apoio para a rotina, com uma linguagem que incentiva e nunca envergonha.",
      instead: "promessas de melhora de sintomas que não teríamos como sustentar.",
    },
  ],

  design: {
    ...en.design,
    intro: (
      <p>
        Criei a identidade visual e desenhei as telas no Figma e no Illustrator: cores divertidas com bom contraste, formas
        arredondadas e botões grandes para mãos pequenas. Cada recompensa ganha seu momento na tela: um capítulo novo no mapa
        da história, um selo de "novo" no armário, uma animação quando o monstrinho ganha nome.
      </p>
    ),
    flows: [
      { title: "Login", image: loginFlow },
      { title: "Tarefas", image: taskFlow },
    ],
    solutions: [
      { title: "Tarefas e progresso", description: "A tela inicial mostra as tarefas do dia, a barra de progresso e a próxima recompensa, com sinais visuais claros para a criança seguir em frente." },
      { title: "Mapa da história", description: "Os capítulos e o minijogo são desbloqueados aqui. A criança ajuda o monstrinho a enfrentar o vilão conforme a rotina avança." },
    ],
  },

  engineering: {
    ...en.engineering,
    intro: (
      <p>
        O app é Android nativo em Kotlin, com layouts em XML. O Firebase cuida das contas e guarda os dados de cada criança no
        Cloud Firestore (tarefas, capítulos e roupas). Um pequeno servidor em Java, conectado por sockets, calcula o progresso
        do dia e os dados do relatório dos pais. Eu construí a maior parte da interface.
      </p>
    ),
    architecture: [
      [
        { label: "App Android (Kotlin)", detail: "Telas, navegação, mapa da história, armário, diálogos", mine: true },
        { label: "Firebase", detail: "Auth para as contas + Firestore para tarefas, capítulos e roupas" },
      ],
      [
        { label: "Cliente socket (app)", detail: "Envia tarefas feitas e total do dia" },
        { label: "Servidor Java", detail: "Calcula o % de progresso e os dados do relatório" },
        { label: "Verificação de recompensa (app)", detail: "Com 100%, desbloqueia conteúdo novo no Firestore" },
      ],
    ],
    myPart: [
      "Identidade visual, tema, cores e estilos do app inteiro.",
      "Telas de cadastro e login, e a tela em que a criança dá nome ao monstrinho, com animação.",
      "Navegação inferior com animação e o painel para adicionar uma tarefa.",
      "Tela de perfil: renomear o monstrinho e sair da conta.",
      "A história de introdução e os capítulos de progresso.",
      "Mapa da história com capítulos bloqueados e desbloqueados, lidos do Firestore.",
      "Armário com carrossel de roupas e selos de \"novo\".",
      "Diálogos de erro, o botão de relatório e a documentação do projeto.",
    ],
    spotlight: {
      title: "A parte mais difícil: desenhar pensando no TDAH",
      body: (
        <>
          <p>
            O código foi tranquilo. O difícil foi o tema: desenhar para crianças e para uma condição de saúde sem sermos
            especialistas. Toda escolha passava por uma pergunta: isso incentiva, ou pode fazer uma criança se sentir mal?
          </p>
          <p>
            Por isso o app recompensa o progresso em vez de registrar falhas, mantém as tarefas em um dia só e dá aos pais um
            relatório em vez de alertas. Se eu continuasse o projeto, o próximo passo seria testar com terapeutas ocupacionais e
            famílias.
          </p>
        </>
      ),
    },
  },

  outcome: {
    items: [
      "App Android funcionando: contas, tarefas do dia, barra de progresso, capítulos da história, roupas, minijogo e relatório para os pais.",
      "Identidade visual e ilustrações completas, feitas por mim no Figma e no Illustrator.",
      "Apresentado na PUC-Campinas no fim do semestre.",
    ],
  },

  learnings: [
    { title: "Testar cedo com usuários reais", text: "Desenhamos a partir de experiências pessoais e leituras. Testar um protótipo com algumas famílias e especialistas teria revelado problemas bem antes." },
    { title: "Conteúdo como dado", text: "Cada roupa e capítulo é um campo e uma tela separados. Da próxima vez eu guardaria as recompensas como uma lista no banco, para que adicionar conteúdo não exigisse código novo." },
    { title: "Acessibilidade ajuda todo mundo", text: "Botões grandes, bom contraste e textos curtos ajudaram qualquer pessoa, não só as crianças para quem desenhamos." },
  ],
};

export const starfocusCase: Record<Lang, CaseStudyData> = { en, pt };
