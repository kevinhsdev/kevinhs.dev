import type { Locale } from "@/i18n/routing";

type Section = { title: string; body: string[] };
type Policy = {
  title: string;
  description: string;
  updated: string;
  intro: string;
  sections: Section[];
};

/** The privacy policy (LGPD). `{email}` is replaced by profile.email when rendered. */
export const privacy: Record<Locale, Policy> = {
  pt: {
    title: "Política de privacidade",
    description: "Que dados este site coleta, para quê e como pedir acesso ou exclusão.",
    updated: "Atualizada em 14 de dezembro de 2026",
    intro:
      "Este é o meu portfólio pessoal. Ele coleta o mínimo possível, e só para eu poder responder quem me escreve.",
    sections: [
      {
        title: "Quem é o responsável",
        body: [
          "Kevin Henrique da Silva, pessoa física, dono deste site. Para qualquer assunto sobre os seus dados: {email}.",
        ],
      },
      {
        title: "Que dados o site coleta",
        body: [
          "Formulário de contato: o nome, o e-mail e a mensagem que você digitar.",
          "Estatísticas de visita: páginas vistas, país, tipo de aparelho e navegador, sem cookies e sem identificar você (Vercel Web Analytics).",
          "Preferências: o tema (claro ou escuro) e o idioma ficam guardados no seu próprio navegador.",
          "Registros técnicos da hospedagem, como o endereço IP, que a Vercel guarda por pouco tempo para manter o site seguro.",
        ],
      },
      {
        title: "Para que eu uso",
        body: [
          "A mensagem do formulário serve só para eu ler e responder você. As estatísticas servem para eu saber quais páginas são vistas e melhorar o site. Nada é vendido nem usado para propaganda.",
        ],
      },
      {
        title: "Com quem os dados são compartilhados",
        body: [
          "Resend, que entrega a mensagem do formulário no meu e-mail, e Vercel, que hospeda o site e conta as visitas. As duas ficam nos Estados Unidos, então os dados podem ser tratados fora do Brasil, com as proteções que essas empresas oferecem.",
        ],
      },
      {
        title: "Por quanto tempo guardo",
        body: [
          "As mensagens ficam no meu e-mail enquanto a conversa fizer sentido; se você pedir, eu apago. As estatísticas são anônimas e agregadas.",
        ],
      },
      {
        title: "Seus direitos",
        body: [
          "Pela LGPD, você pode pedir para saber que dados eu tenho sobre você, corrigir, apagar ou revogar o consentimento. Mande um e-mail para {email} e eu respondo em até 15 dias.",
        ],
      },
    ],
  },
  en: {
    title: "Privacy policy",
    description: "What data this site collects, why, and how to ask for access or deletion.",
    updated: "Updated on December 14, 2026",
    intro:
      "This is my personal portfolio. It collects as little as possible, only so I can reply to people who write to me.",
    sections: [
      {
        title: "Who is responsible",
        body: [
          "Kevin Henrique da Silva, an individual and the owner of this site. For anything about your data: {email}.",
        ],
      },
      {
        title: "What data the site collects",
        body: [
          "Contact form: the name, email and message you type.",
          "Visit statistics: pages viewed, country, device type and browser, with no cookies and without identifying you (Vercel Web Analytics).",
          "Preferences: the theme (light or dark) and the language are stored in your own browser.",
          "Hosting logs, such as your IP address, kept briefly by Vercel to keep the site secure.",
        ],
      },
      {
        title: "What I use it for",
        body: [
          "Form messages are only for me to read and reply. Statistics tell me which pages people see so I can improve the site. Nothing is sold or used for advertising.",
        ],
      },
      {
        title: "Who the data is shared with",
        body: [
          "Resend, which delivers form messages to my inbox, and Vercel, which hosts the site and counts visits. Both are in the United States, so data may be processed outside Brazil under the safeguards these companies provide.",
        ],
      },
      {
        title: "How long I keep it",
        body: [
          "Messages stay in my inbox while the conversation is relevant; if you ask, I delete them. Statistics are anonymous and aggregated.",
        ],
      },
      {
        title: "Your rights",
        body: [
          "Under Brazil's LGPD you can ask which data I hold about you, correct it, delete it or withdraw consent. Email {email} and I will reply within 15 days.",
        ],
      },
    ],
  },
  es: {
    title: "Política de privacidad",
    description: "Qué datos recoge este sitio, para qué y cómo pedir acceso o eliminación.",
    updated: "Actualizada el 14 de diciembre de 2026",
    intro:
      "Este es mi portafolio personal. Recoge lo mínimo posible, solo para poder responder a quien me escribe.",
    sections: [
      {
        title: "Quién es el responsable",
        body: [
          "Kevin Henrique da Silva, persona física y dueño de este sitio. Para cualquier tema sobre tus datos: {email}.",
        ],
      },
      {
        title: "Qué datos recoge el sitio",
        body: [
          "Formulario de contacto: el nombre, el correo y el mensaje que escribas.",
          "Estadísticas de visitas: páginas vistas, país, tipo de dispositivo y navegador, sin cookies y sin identificarte (Vercel Web Analytics).",
          "Preferencias: el tema (claro u oscuro) y el idioma se guardan en tu propio navegador.",
          "Registros técnicos del alojamiento, como la dirección IP, que Vercel guarda poco tiempo para mantener el sitio seguro.",
        ],
      },
      {
        title: "Para qué los uso",
        body: [
          "Los mensajes del formulario son solo para leerlos y responderte. Las estadísticas me dicen qué páginas se ven para mejorar el sitio. Nada se vende ni se usa para publicidad.",
        ],
      },
      {
        title: "Con quién se comparten",
        body: [
          "Resend, que entrega los mensajes del formulario en mi correo, y Vercel, que aloja el sitio y cuenta las visitas. Las dos están en Estados Unidos, así que los datos pueden tratarse fuera de Brasil con las garantías que ofrecen estas empresas.",
        ],
      },
      {
        title: "Cuánto tiempo los guardo",
        body: [
          "Los mensajes quedan en mi correo mientras la conversación tenga sentido; si lo pides, los borro. Las estadísticas son anónimas y agregadas.",
        ],
      },
      {
        title: "Tus derechos",
        body: [
          "Según la LGPD de Brasil, puedes pedir saber qué datos tengo sobre ti, corregirlos, borrarlos o retirar el consentimiento. Escribe a {email} y respondo en un máximo de 15 días.",
        ],
      },
    ],
  },
};
