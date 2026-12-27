import type { z } from "zod";
import type { projectSchema } from "./schema";

/** Featured first, in display order. */
export const projects = [
  {
    slug: "sek",
    title: {
      pt: "SEK · Gestão Escolar",
      en: "SEK · School Management",
      es: "SEK · Gestión Escolar",
    },
    tier: "featured",
    status: "in-use",
    year: 2026,
    tagline: {
      pt: "Sistema de gestão escolar offline, multiusuário e sem dependências",
      en: "Offline, multi-user school management system with zero dependencies",
      es: "Sistema de gestión escolar offline, multiusuario y sin dependencias",
    },
    summary: {
      pt: "A secretaria de uma escola com cerca de 545 alunos, do Maternal ao Ensino Médio, trabalhava com planilhas e documentos avulsos espalhados por vários sistemas. Por iniciativa própria, construí um app web local: um PC funciona como servidor, os outros acessam pelo navegador, e tudo funciona sem internet.",
      en: "The office of a school with around 545 students, from preschool to high school, ran on loose spreadsheets and documents spread across several systems. On my own initiative, I built a local web app: one PC acts as the server, the others connect through the browser, and everything works offline.",
      es: "La secretaría de una escuela con cerca de 545 alumnos, de preescolar a bachillerato, trabajaba con hojas de cálculo y documentos sueltos repartidos en varios sistemas. Por iniciativa propia, construí una app web local: una PC funciona como servidor, las demás acceden por el navegador y todo funciona sin internet.",
    },
    impact: {
      pt: "De planilhas soltas a um sistema único, em uso por toda a secretaria",
      en: "From scattered spreadsheets to one system the whole school office uses",
      es: "De hojas de cálculo sueltas a un sistema único que usa toda la secretaría",
    },
    role: {
      pt: "Autor único: levantamento, arquitetura, código, instalação e suporte",
      en: "Sole author: requirements, architecture, code, installation and support",
      es: "Autor único: requisitos, arquitectura, código, instalación y soporte",
    },
    metrics: [
      {
        value: "~545",
        label: { pt: "alunos no escopo", en: "students in scope", es: "alumnos en el alcance" },
      },
      {
        value: "0",
        label: {
          pt: "dependências externas",
          en: "external dependencies",
          es: "dependencias externas",
        },
      },
      {
        value: "v5.8",
        label: {
          pt: "em evolução contínua",
          en: "continuously evolving",
          es: "en evolución continua",
        },
      },
      {
        value: "4",
        label: { pt: "etapas de entrega", en: "delivery stages", es: "etapas de entrega" },
      },
    ],
    highlights: [
      {
        pt: "Node.js portátil sem npm, banco node:sqlite embutido e front-end em HTML/CSS/JS puro: roda num ambiente restrito, sem TI dedicada, e o instalador .bat baixa o runtime sozinho.",
        en: "Portable Node.js with no npm, the built-in node:sqlite database and a plain HTML/CSS/JS front end: it runs in a locked-down environment with no IT staff, and a .bat installer fetches the runtime itself.",
        es: "Node.js portátil sin npm, la base de datos node:sqlite integrada y un front-end en HTML/CSS/JS puro: funciona en un entorno restringido, sin TI dedicada, y un instalador .bat descarga el runtime por sí solo.",
      },
      {
        pt: "Matrícula e rematrícula com placar da campanha, contrato gerado a partir do modelo oficial .xlsx, documentos oficiais com 1 clique e registro de cada emissão.",
        en: "Enrollment and re-enrollment with a campaign scoreboard, contracts generated from the official .xlsx template, one-click official documents and a log of every issue.",
        es: "Matrícula y rematrícula con marcador de la campaña, contratos generados a partir de la plantilla oficial .xlsx, documentos oficiales con 1 clic y registro de cada emisión.",
      },
      {
        pt: "Segurança e LGPD: login por pessoa com perfis, auditoria, backups automáticos cifrados, bloqueio de tela, log de consultas e descarte de ex-alunos. Dados reais nunca vão para o Git.",
        en: "Security and privacy: per-person login with roles, audit trail, encrypted automatic backups, screen lock, access log and former-student data disposal. Real data never reaches Git.",
        es: "Seguridad y privacidad (LGPD): inicio de sesión por persona con perfiles, auditoría, copias de seguridad automáticas cifradas, bloqueo de pantalla, registro de consultas y eliminación de datos de exalumnos. Los datos reales nunca llegan a Git.",
      },
      {
        pt: "Atualização com 1 botão: mostra o changelog, faz backup, aplica e reinicia sozinho. Trata queda do servidor e edição simultânea.",
        en: "One-button updates: shows the changelog, backs up, applies and restarts on its own. Handles server outages and concurrent edits.",
        es: "Actualización con 1 botón: muestra el changelog, hace la copia de seguridad, aplica y se reinicia solo. Maneja caídas del servidor y ediciones simultáneas.",
      },
    ],
    stack: ["Node.js", "node:sqlite", "JavaScript", "HTML", "CSS", "PowerShell"],
    presentation: {
      src: "/projects/sek/apresentacao.mp4",
      poster: "/projects/sek/poster.jpg",
      duration: "1:05",
    },
    teaser: { src: "/projects/sek/trailer.mp4", poster: "/projects/sek/trailer-poster.jpg" },
    privateCode: true,
    hasCaseStudy: true,
  },
  {
    slug: "kiri",
    title: "KIRI",
    tier: "featured",
    status: "in-use",
    year: 2026,
    tagline: {
      pt: "Classificação automática de documentos pelo conteúdo",
      en: "Automatic, content-based document classification",
      es: "Clasificación automática de documentos por su contenido",
    },
    summary: {
      pt: "Importa PDFs em lote, classifica cada um pelo conteúdo (OCR + palavras-chave, com integração à API da Anthropic), sugere o nome padronizado e salva direto na pasta do aluno. Está em uso diário na secretaria.",
      en: "Imports PDFs in batches, classifies each one by its content (OCR + keywords, integrated with the Anthropic API), suggests a standardized name and saves it straight into the student's folder. The office uses it every day.",
      es: "Importa PDFs en lote, clasifica cada uno por su contenido (OCR + palabras clave, con integración a la API de Anthropic), sugiere el nombre estandarizado y lo guarda directo en la carpeta del alumno. La secretaría lo usa todos los días.",
    },
    impact: {
      pt: "3× mais documentos por dia",
      en: "3× more documents a day",
      es: "3× más documentos al día",
    },
    role: { pt: "Autor único", en: "Sole author", es: "Autor único" },
    metrics: [
      {
        value: "3×",
        label: {
          pt: "documentos por dia (~100 → ~300)",
          en: "documents a day (~100 → ~300)",
          es: "documentos al día (~100 → ~300)",
        },
      },
      {
        value: "3 → 1",
        label: {
          pt: "dias para processar uma turma",
          en: "days to process a class",
          es: "días para procesar un grupo",
        },
      },
    ],
    highlights: [
      {
        pt: "File System Access API: salva direto na pasta certa, sem baixar e mover arquivo por arquivo.",
        en: "File System Access API: saves straight into the right folder instead of downloading and moving files one by one.",
        es: "File System Access API: guarda directo en la carpeta correcta, sin descargar y mover archivo por archivo.",
      },
      {
        pt: "Detecção de duplicados, fila com progresso, atalhos de teclado, histórico exportável e configurações persistidas.",
        en: "Duplicate detection, a progress queue, keyboard shortcuts, exportable history and persisted settings.",
        es: "Detección de duplicados, cola con progreso, atajos de teclado, historial exportable y configuración persistente.",
      },
    ],
    stack: [
      "JavaScript",
      "HTML",
      "CSS",
      "PDF.js",
      "OCR",
      "File System Access API",
      "Anthropic API",
    ],
    links: {
      repo: "https://github.com/kevinhsdev/kiri",
      demo: "https://kevinhsdev.github.io/kiri/",
    },
    presentation: {
      src: "/projects/kiri/apresentacao.mp4",
      poster: "/projects/kiri/poster.jpg",
      duration: "1:11",
    },
    hasCaseStudy: true,
  },
  {
    slug: "apolo-studio",
    title: "Apolo Studio",
    tier: "featured",
    status: "live",
    year: 2026,
    tagline: {
      pt: "Agência de sites que fundei com um sócio e onde dirijo um time de agentes de IA",
      en: "A web agency I co-founded, where I direct a team of AI agents",
      es: "Agencia de sitios web que fundé con un socio y donde dirijo un equipo de agentes de IA",
    },
    summary: {
      pt: "Agência de sites para empresas, criada com um sócio em novembro de 2026. Eu cuido do código e da IA: planejo o projeto, dirijo os agentes, reviso o que entregam e decido o que vai ao ar. O próprio site da Apolo é o primeiro produto: uma Lua em 3D na abertura, checkout com Mercado Pago, área do cliente e painel de pedidos.",
      en: "A web agency for businesses, started with a partner in November 2026. I own the code and the AI: I plan the project, direct the agents, review what they deliver and decide what goes live. Apolo's own site is the first product: a 3D Moon in the opening, Mercado Pago checkout, a client area and an orders dashboard.",
      es: "Agencia de sitios web para empresas, creada con un socio en noviembre de 2026. Yo me encargo del código y de la IA: planifico el proyecto, dirijo a los agentes, reviso lo que entregan y decido qué se publica. El propio sitio de Apolo es el primer producto: una Luna en 3D en la apertura, checkout con Mercado Pago, área del cliente y panel de pedidos.",
    },
    impact: {
      pt: "Do briefing ao pagamento online num só site",
      en: "From briefing to online payment in a single site",
      es: "Del briefing al pago en línea en un solo sitio",
    },
    role: {
      pt: "Cofundador: planejamento, direção dos agentes, revisão e publicação",
      en: "Co-founder: planning, directing the agents, review and release",
      es: "Cofundador: planificación, dirección de los agentes, revisión y publicación",
    },
    teamSize: 2,
    metrics: [
      {
        value: "4",
        label: {
          pt: "agentes de IA coordenados",
          en: "AI agents coordinated",
          es: "agentes de IA coordinados",
        },
      },
      {
        value: "100",
        label: {
          pt: "no Lighthouse em acessibilidade e SEO (site-teste)",
          en: "on Lighthouse for accessibility and SEO (test site)",
          es: "en Lighthouse en accesibilidad y SEO (sitio de prueba)",
        },
      },
    ],
    highlights: [
      {
        pt: "Time de agentes no Maestri: Claude Code, Codex e Antigravity trabalham em paralelo, cada um com um papel e um critério de pronto.",
        en: "A team of agents in Maestri: Claude Code, Codex and Antigravity work in parallel, each with a role and a definition of done.",
        es: "Equipo de agentes en Maestri: Claude Code, Codex y Antigravity trabajan en paralelo, cada uno con un rol y un criterio de terminado.",
      },
      {
        pt: "Harness próprio em volta deles: skills, hooks, MCPs e memória persistente, para todo projeto seguir o padrão da agência.",
        en: "Our own harness around them: skills, hooks, MCPs and persistent memory, so every project follows the agency's standards.",
        es: "Harness propio alrededor de ellos: skills, hooks, MCPs y memoria persistente, para que todo proyecto siga el estándar de la agencia.",
      },
      {
        pt: "Pagamento de ponta a ponta: checkout do Mercado Pago, webhook em Supabase Edge Functions e pedidos com cada etapa visível para o cliente.",
        en: "End-to-end payments: Mercado Pago checkout, a webhook on Supabase Edge Functions and orders whose every step the client can follow.",
        es: "Pago de punta a punta: checkout de Mercado Pago, webhook en Supabase Edge Functions y pedidos con cada etapa visible para el cliente.",
      },
      {
        pt: "Nada sai sem conferência: build, prints em celular, tablet e desktop, e Lighthouse.",
        en: "Nothing ships unchecked: build, screenshots on phone, tablet and desktop, and Lighthouse.",
        es: "Nada sale sin verificación: build, capturas en móvil, tableta y escritorio, y Lighthouse.",
      },
    ],
    stack: [
      "Claude Code",
      "Maestri",
      "Three.js",
      "Supabase",
      "Mercado Pago",
      "Codex",
      "Antigravity",
      "Higgsfield",
      "Vite",
    ],
    links: {
      repo: "https://github.com/kevinhsdev/apolo",
      demo: "https://apolostudio.com.br",
    },
    presentation: {
      src: "/projects/apolo-studio/apresentacao.mp4",
      poster: "/projects/apolo-studio/poster.jpg",
      duration: "0:44",
    },
    teaser: {
      src: "/projects/apolo-studio/trailer.mp4",
      poster: "/projects/apolo-studio/trailer-poster.jpg",
    },
  },
  {
    slug: "blood-bank",
    title: { pt: "Sistema Hemocentro", en: "Blood Bank System", es: "Sistema de Banco de Sangre" },
    tier: "featured",
    status: "academic",
    year: 2026,
    tagline: {
      pt: "Gestão de banco de sangue com estoque atualizado por trigger",
      en: "Blood bank management with trigger-driven inventory",
      es: "Gestión de banco de sangre con inventario actualizado por trigger",
    },
    summary: {
      pt: "Projeto acadêmico da UMC em equipe de 3 pessoas. Implementei a camada DAO dos módulos de Doador, Doação e Estoque e fiz em dupla as triggers MySQL que atualizam o estoque por tipo sanguíneo automaticamente.",
      en: "A UMC team project (3 people). I implemented the DAO layer for the Donor, Donation and Inventory modules and paired with a teammate on the MySQL triggers that keep inventory per blood type up to date automatically.",
      es: "Proyecto académico de la UMC en equipo de 3 personas. Implementé la capa DAO de los módulos de Donante, Donación e Inventario e hice en pareja los triggers de MySQL que actualizan automáticamente el inventario por tipo de sangre.",
    },
    impact: {
      pt: "Estoque consistente garantido pelo próprio banco",
      en: "Inventory consistency enforced by the database itself",
      es: "Inventario consistente garantizado por la propia base de datos",
    },
    role: {
      pt: "Camada DAO e triggers MySQL (em dupla)",
      en: "DAO layer and MySQL triggers (paired)",
      es: "Capa DAO y triggers de MySQL (en pareja)",
    },
    teamSize: 3,
    highlights: [
      {
        pt: "Arquitetura em camadas: modelos, um DAO por entidade com JDBC e uma ConnectionFactory central.",
        en: "Layered architecture: models, one JDBC DAO per entity and a central ConnectionFactory.",
        es: "Arquitectura en capas: modelos, un DAO con JDBC por entidad y una ConnectionFactory central.",
      },
      {
        pt: "Compatibilidade sanguínea como regra do modelo: um único método em Java diz quem pode doar para quem.",
        en: "Blood compatibility as a model rule: a single Java method decides who can donate to whom.",
        es: "Compatibilidad sanguínea como regla del modelo: un único método en Java dice quién puede donar a quién.",
      },
      {
        pt: "Todas as consultas usam PreparedStatement, com parâmetros tipados e proteção contra SQL injection.",
        en: "Every query uses PreparedStatement, with typed parameters and protection against SQL injection.",
        es: "Todas las consultas usan PreparedStatement, con parámetros tipados y protección contra SQL injection.",
      },
    ],
    stack: ["Java 17", "JDBC", "MySQL 8", "Maven", "DAO"],
    links: { repo: "https://github.com/kevinhsdev/blood-base-management" },
    presentation: {
      src: "/projects/blood-bank/apresentacao.mp4",
      poster: "/projects/blood-bank/poster.webp",
      duration: "0:39",
    },
    hasCaseStudy: true,
  },
  {
    slug: "oase-lar",
    title: "OASE · Lar",
    tier: "other",
    status: "in-development",
    year: 2026,
    tagline: {
      pt: "Sistema para um lar de idosos, offline e sem dependências",
      en: "Offline, zero-dependency system for an elderly care home",
      es: "Sistema para una residencia de ancianos, offline y sin dependencias",
    },
    summary: {
      pt: "A pedido da gestão, um sistema para o lar de idosos mantido pela mesma instituição, onde hoje o registro é feito à mão. Reaproveita o motor do SEK (backups cifrados, atualização por botão, auditoria) e já tem módulos de residentes, diário da equipe por turno, agenda, estoque, prescrições com folha de medicação e vacinas. Os requisitos ainda estão sendo validados, e todos os testes usam dados fictícios.",
      en: "Requested by management: a system for the elderly care home run by the same institution, where records are still kept by hand. It reuses the SEK engine (encrypted backups, one-button updates, audit trail) and already covers residents, a per-shift team log, scheduling, inventory, prescriptions with a medication chart, and vaccines. Requirements are still being validated, and all testing uses fictional data.",
      es: "A pedido de la dirección, un sistema para la residencia de ancianos de la misma institución, donde hoy el registro se hace a mano. Reutiliza el motor de SEK (copias de seguridad cifradas, actualización con un botón, auditoría) y ya tiene módulos de residentes, diario del equipo por turno, agenda, inventario, prescripciones con hoja de medicación y vacunas. Los requisitos aún se están validando, y todas las pruebas usan datos ficticios.",
    },
    impact: {
      pt: "Medicação: cada horário só pode ser marcado uma vez, o que evita dose dupla",
      en: "Medication: each dose slot can only be checked once, preventing double doses",
      es: "Medicación: cada horario solo puede marcarse una vez, lo que evita la dosis doble",
    },
    stack: ["Node.js", "node:sqlite", "JavaScript", "HTML", "CSS"],
    links: { repo: "https://github.com/kevinhsdev/morada" },
    presentation: {
      src: "/projects/oase-lar/demonstracao.mp4",
      poster: "/projects/oase-lar/poster.webp",
      duration: "1:15",
    },
    teaser: { src: "/projects/oase-lar/vitrine.mp4", poster: "/projects/oase-lar/vitrine.webp" },
    hasCaseStudy: true,
  },
  {
    slug: "fold",
    title: "Fold",
    tier: "other",
    status: "live",
    year: 2026,
    tagline: {
      pt: "App em Flutter que diz quanto dá para gastar hoje sem apertar o mês",
      en: "A Flutter app that tells you how much you can spend today without squeezing the month",
      es: "App en Flutter que dice cuánto puedes gastar hoy sin apretar el mes",
    },
    summary: {
      pt: "App feito em equipe de 3 pessoas na faculdade. Ele soma contas, faturas e metas e mostra quanto dá para gastar hoje, avisa quando uma assinatura sobe ou uma cobrança se repete e diz se uma compra cabe antes de você pagar. Funciona sem cadastro, e quem quiser cria uma conta e usa em qualquer aparelho. Fui o desenvolvedor: o código Flutter e os testes são minha parte; o design original e a documentação ficaram com as colegas de equipe. Depois da entrega, refiz o app sozinho, com apoio de agentes de IA.",
      en: "Built by a university team of 3. It adds up bills, card statements and goals to show how much you can spend today, warns you when a subscription goes up or a charge repeats, and tells you whether a purchase fits before you pay. It works without signing up, and anyone who wants to can create an account and use it on any device. I was the developer: the Flutter code and the tests are my part; my teammates handled the original design and the documentation. After delivery, I rebuilt the app on my own, with help from AI agents.",
      es: "App hecha en equipo de 3 personas en la universidad. Suma cuentas, facturas de tarjeta y metas y muestra cuánto puedes gastar hoy, avisa cuando una suscripción sube o un cobro se repite y dice si una compra cabe antes de pagar. Funciona sin registro, y quien quiera crea una cuenta y la usa en cualquier dispositivo. Fui el desarrollador: el código Flutter y las pruebas son mi parte; el diseño original y la documentación quedaron a cargo de mis compañeras de equipo. Después de la entrega, rehíce la app por mi cuenta, con apoyo de agentes de IA.",
    },
    role: {
      pt: "Desenvolvimento em Flutter e testes",
      en: "Flutter development and tests",
      es: "Desarrollo en Flutter y pruebas",
    },
    teamSize: 3,
    highlights: [
      {
        pt: "Regra de negócio separada das telas: o arquivo do modelo não importa nada do Flutter e pode ser testado sozinho.",
        en: "Business rules kept apart from the screens: the model file imports nothing from Flutter and can be tested on its own.",
        es: "Regla de negocio separada de las pantallas: el archivo del modelo no importa nada de Flutter y puede probarse solo.",
      },
      {
        pt: "Dinheiro guardado em centavos inteiros, para a soma nunca errar por arredondamento.",
        en: "Money is stored as whole cents, so totals never drift because of rounding.",
        es: "El dinero se guarda en centavos enteros, para que la suma nunca falle por redondeo.",
      },
      {
        pt: "155 testes automáticos: das contas ao uso do app, como lançar, importar uma planilha, apagar e desfazer.",
        en: "155 automated tests, from the math to real use: adding, importing a spreadsheet, deleting and undoing.",
        es: "155 pruebas automáticas: de las cuentas al uso de la app, como registrar, importar una planilla, borrar y deshacer.",
      },
    ],
    stack: ["Flutter", "Dart", "Java", "Spring Boot", "PostgreSQL", "GitHub Pages"],
    links: {
      repo: "https://github.com/kevinhsdev/fold",
      demo: "https://kevinhsdev.github.io/fold/",
    },
    presentation: {
      src: "/projects/fold/demonstracao.mp4",
      poster: "/projects/fold/poster.webp",
      duration: "1:34",
    },
    teaser: { src: "/projects/fold/vitrine.mp4", poster: "/projects/fold/poster.webp" },
    hasCaseStudy: true,
  },
  {
    slug: "finance-api",
    title: { pt: "API de Finanças", en: "Finance API", es: "API de Finanzas" },
    tier: "other",
    status: "in-development",
    year: 2026,
    tagline: {
      pt: "API REST de finanças pessoais com Spring Boot",
      en: "A personal finance REST API with Spring Boot",
      es: "API REST de finanzas personales con Spring Boot",
    },
    summary: {
      pt: "API para registrar receitas e despesas, que estou construindo por etapas para estudar Spring Boot. A base do projeto está pronta, com PostgreSQL subindo pelo Docker. As próximas etapas são gravar as transações no banco e abrir as rotas para criar, listar, editar e apagar. Um guia de estudo no repositório explica cada parte do código.",
      en: "An API to record income and expenses, which I'm building in stages to study Spring Boot. The project base is ready, with PostgreSQL running through Docker. Next come saving transactions to the database and opening the routes to create, list, edit and delete them. A study guide in the repository explains every part of the code.",
      es: "API para registrar ingresos y gastos, que estoy construyendo por etapas para estudiar Spring Boot. La base del proyecto está lista, con PostgreSQL levantado por Docker. Las próximas etapas son guardar las transacciones en la base de datos y abrir las rutas para crear, listar, editar y borrar. Una guía de estudio en el repositorio explica cada parte del código.",
    },
    stack: ["Java 25", "Spring Boot", "Spring Data JPA", "PostgreSQL", "Docker"],
    links: { repo: "https://github.com/kevinhsdev/studying-spring-boot-api-rest" },
  },
  {
    slug: "rumo",
    title: "RUMO",
    tier: "site",
    status: "live",
    year: 2026,
    tagline: {
      pt: "Landing page 3D feita inteira por agentes de IA, sem eu escrever uma linha de código",
      en: "A 3D landing page built entirely by AI agents, without me writing a line of code",
      es: "Landing page 3D hecha completamente por agentes de IA, sin que yo escribiera una línea de código",
    },
    summary: {
      pt: "Landing page conceitual de uma agência de viagens fictícia. O site é um filme preso à rolagem: a câmera atravessa a janela de um avião em 3D, desce pelas nuvens até o destino, os cards voam para um globo de pontos e o globo desenrola num cartão de embarque. Todo o código foi escrito por agentes de IA; o meu trabalho foi a direção, a revisão e o harness que guia os agentes.",
      en: "A concept landing page for a fictional travel agency. The site is a film tied to the scroll: the camera passes through a 3D airplane window, drops through the clouds to the destination, the cards fly into a dotted globe and the globe unrolls into a boarding pass. AI agents wrote all of the code; my work was the direction, the review and the harness that guides the agents.",
      es: "Landing page conceptual de una agencia de viajes ficticia. El sitio es una película atada al scroll: la cámara atraviesa la ventanilla de un avión en 3D, baja entre las nubes hasta el destino, las tarjetas vuelan hacia un globo de puntos y el globo se despliega en una tarjeta de embarque. Todo el código lo escribieron agentes de IA; mi trabajo fue la dirección, la revisión y el harness que guía a los agentes.",
    },
    impact: {
      pt: "Do zero ao ar com zero linhas de código escritas à mão",
      en: "From zero to live with zero lines of hand-written code",
      es: "De cero a publicado con cero líneas de código escritas a mano",
    },
    role: {
      pt: "Direção, revisão e harness engineering; o código é dos agentes",
      en: "Direction, review and harness engineering; the agents wrote the code",
      es: "Dirección, revisión y harness engineering; el código es de los agentes",
    },
    metrics: [
      {
        value: "0",
        label: {
          pt: "linhas escritas à mão",
          en: "hand-written lines",
          es: "líneas escritas a mano",
        },
      },
      {
        value: "60 fps",
        label: { pt: "cena 3D ao vivo", en: "live 3D scene", es: "escena 3D en vivo" },
      },
    ],
    highlights: [
      {
        pt: "Harness para os agentes: um guia do projeto (CLAUDE.md) com a identidade, as regras que não podem quebrar, onde mexer em cada coisa e um roteiro de verificação em desktop e celular.",
        en: "A harness for the agents: a project guide (CLAUDE.md) with the identity, the rules that must not break, where to change each thing and a check script for desktop and phone.",
        es: "Harness para los agentes: una guía del proyecto (CLAUDE.md) con la identidad, las reglas que no se pueden romper, dónde cambiar cada cosa y un guion de verificación en escritorio y móvil.",
      },
      {
        pt: "Cena 3D ao vivo com Three.js: janelas de avião modeladas em código, persianas com shader e um globo de pontos com rotas que desenrola num mapa plano.",
        en: "A live Three.js scene: airplane windows modeled in code, shader-driven blinds and a dotted globe with routes that unrolls into a flat map.",
        es: "Escena 3D en vivo con Three.js: ventanillas de avión modeladas en código, persianas con shader y un globo de puntos con rutas que se despliega en un mapa plano.",
      },
      {
        pt: "Um único palco preso à rolagem (GSAP ScrollTrigger + Lenis): o scroll dirige a câmera e o tempo dirige o texto.",
        en: "One stage pinned to the scroll (GSAP ScrollTrigger + Lenis): the scroll drives the camera and time drives the text.",
        es: "Un único escenario fijado al scroll (GSAP ScrollTrigger + Lenis): el scroll dirige la cámara y el tiempo dirige el texto.",
      },
      {
        pt: "Hover, foco e toque em todo elemento clicável, suporte a movimento reduzido e layout responsivo, sem framework.",
        en: "Hover, focus and touch states on every clickable element, reduced-motion support and a responsive layout, with no framework.",
        es: "Estados de hover, foco y toque en todo elemento clicable, soporte de movimiento reducido y layout responsivo, sin framework.",
      },
    ],
    stack: ["Claude Code", "Three.js", "GSAP", "Lenis", "Vite", "JavaScript", "GitHub Pages"],
    links: {
      demo: "https://kevinhsdev.github.io/rumo/",
    },
    presentation: {
      src: "/projects/rumo/apresentacao.mp4",
      poster: "/projects/rumo/poster.jpg",
      duration: "0:47",
    },
    teaser: { src: "/projects/rumo/trailer.mp4", poster: "/projects/rumo/trailer-poster.jpg" },
    hasCaseStudy: true,
  },
  {
    slug: "ladrilho-games",
    title: "Ladrilho Games",
    tier: "site",
    status: "live",
    year: 2026,
    tagline: {
      pt: "Site de um estúdio de jogos fictício, com um console 3D feito em código",
      en: "A site for a fictional game studio, with a 3D console built in code",
      es: "Sitio de un estudio de juegos ficticio, con una consola 3D hecha en código",
    },
    summary: {
      pt: "Protótipo da Apolo Studio para um estúdio de jogos que não existe. Um console portátil em 3D é a abertura do site: rolando a página, a câmera entra na tela e cada jogo vira um mundo em pixel art. Não há vídeo: tudo o que se move é geometria e shader ao vivo, e a página inteira pesa menos de 1 MB.",
      en: "An Apolo Studio prototype for a game studio that doesn't exist. A 3D handheld console opens the site: as you scroll, the camera enters the screen and each game becomes a pixel-art world. There is no video: everything that moves is live geometry and shaders, and the whole page weighs less than 1 MB.",
      es: "Prototipo de Apolo Studio para un estudio de juegos que no existe. Una consola portátil en 3D abre el sitio: al hacer scroll, la cámara entra en la pantalla y cada juego se vuelve un mundo en pixel art. No hay video: todo lo que se mueve es geometría y shaders en vivo, y la página entera pesa menos de 1 MB.",
    },
    stack: ["Three.js", "Vite", "JavaScript", "Lenis", "GitHub Pages"],
    links: {
      repo: "https://github.com/kevinhsdev/ladrilho-games",
      demo: "https://kevinhsdev.github.io/ladrilho-games/",
    },
    cover: "/projects/ladrilho-games/cover.webp",
    teaser: {
      src: "/projects/ladrilho-games/trailer.mp4",
      poster: "/projects/ladrilho-games/cover.webp",
    },
  },
  {
    slug: "site-lut",
    cover: "/projects/site-lut/cover.webp",
    teaser: { src: "/projects/site-lut/trailer.mp4", poster: "/projects/site-lut/cover.webp" },
    title: "I. E. Luterano",
    tier: "site",
    status: "in-development",
    year: 2026,
    tagline: {
      pt: "Protótipo do novo site da escola onde trabalhei",
      en: "A prototype for the new website of the school where I worked",
      es: "Prototipo del nuevo sitio de la escuela donde trabajé",
    },
    summary: {
      pt: "Site institucional em HTML, CSS e JavaScript puros, com ensino, estrutura, intercâmbio, matrículas 2027 (editais e listas de materiais), atividades e contato. Ainda não foi adotado pela escola: é um protótipo que vou propor.",
      en: "An institutional website in plain HTML, CSS and JavaScript, covering teaching, facilities, exchange programs, 2027 enrollment (notices and supply lists), activities and contact. Not adopted by the school yet: it's a prototype I'm going to propose.",
      es: "Sitio institucional en HTML, CSS y JavaScript puros, con enseñanza, instalaciones, intercambio, matrículas 2027 (convocatorias y listas de materiales), actividades y contacto. La escuela aún no lo adoptó: es un prototipo que voy a proponer.",
    },
    stack: ["HTML", "CSS", "JavaScript"],
    links: {
      repo: "https://github.com/kevinhsdev/site-lut",
      demo: "https://kevinhsdev.github.io/site-lut/",
    },
  },
] satisfies z.input<typeof projectSchema>[];
