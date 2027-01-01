import { createContext, useContext, useEffect, useState, ReactNode } from 'react';

export type Lang = 'en' | 'no';
export type Bi = [string, string];

const en = {
  navWork: 'Work',
  sHello: 'Hi, I’m Brenda Armstrong.',
  sHeroA: 'I build with AI.',
  sHeroB: 'And I make AI better.',
  sHeroSub: 'I ship real products with AI, and I train and evaluate AI models as an expert writer, evaluator, vibe coder and workflow trainer. Behind that: digital and eCommerce projects since 2002 and a full-stack PERN toolkit. Hire me for AI roles, contracts and product builds.',
  sReadStory: 'Read my story',
  proof1: 'Live AI-built products you can try today',
  proof2: 'AI training: evaluation, rubrics, expert writing, vibe coding, workflows',
  proof3: 'Expertise in software, eCommerce, marketing and web analytics',
  proof4: 'Canadian, remote, English and Norwegian',
  ch: 'Chapter',
  c1Kicker: 'Where I started · 2002 to 2019',
  c1Title: 'Leading digital projects since 2002.',
  c1Body: 'I graduated in Electronic Commerce in 2002 and have led digital projects ever since: eCommerce for a major tourism destination, websites and lead generation for a property group, and a large digital brand programme for a mining company. Strategy, budgets, teams and agencies, from the first plan to launch day.',
  c1Turn: 'Every project made me want to build more of it myself.',
  c2Kicker: 'Going deeper · 2023 to 2024',
  c2Title: 'So I went deeper into code.',
  c2Body: 'I went back to school for full-stack software development and finished with the Overall Excellence Award and a Find Your Future in Tech scholarship. My capstone was a Spring Boot, React and AWS analytics platform. My core stack today is PERN: PostgreSQL, Express, React and Node, plus everything else a real product needs.',
  c2Cta: 'See my credentials',
  c3Kicker: 'What I build now · 2025 to today',
  c3Title: 'Now I design, code, launch and market real products.',
  c3Body: 'Apps with real users, client websites and brands, most of them under my company, Livera Labs. Every one of these is live.',
  c4Kicker: 'What that means for you',
  c4Title: 'Two full stacks. One person.',
  c4Body: 'Most teams need a developer and a marketer, and lose time in the gap between them. I work on both sides, so what gets built is built to sell.',
  c5Kicker: 'What I share',
  c6Kicker: 'What people say',
  c6Title: 'In their words',
  c7Kicker: 'The next chapter',
  c7Title: 'Your project could be next.',
  navServices: 'Services',
  navBlog: 'Blog',
  navTools: 'Tools',
  navAbout: 'About',
  navCta: "Let's talk",
  menu: 'Menu',
  langLabel: 'Language',

  status: 'Canadian · Remote · Available for AI roles and contracts',
  h1a: 'Full-stack developer.',
  h1b: 'Full-stack marketer.',
  heroSub:
    'I build web apps, AI tools and online stores, run eCommerce day to day, and market it all end to end: brand, content, SEO, email, ads and analytics. Then I share what works on the blog.',
  ctaWork: 'See my work',
  ctaHire: 'Hire me',
  ctaBlog: 'Read the blog',
  portraitAlt: 'Brenda Armstrong',

  build: 'Build',
  market: 'Market, full stack',
  automate: 'Automate',
  sell: 'Sell online',

  whyKicker: 'Why both',
  whyTitle: 'Two full stacks. One person.',
  devTitle: 'Full-stack developer',
  devBody:
    'My core stack is PERN (PostgreSQL, Express, React and Node), plus TypeScript, Supabase, Java Spring Boot, Python and more, from database design to deployment. Clean code, tested and documented, with AI-assisted speed.',
  mktTitle: 'Full-stack marketer',
  mktBody:
    'The whole funnel, front to back: brand, content, SEO, social, email, paid ads, CRM, analytics and conversion. I know what a product has to do to sell, so I build it in from day one.',

  workKicker: 'My work',
  workTitle: 'Things I have built',
  workSub:
    'Live apps, client websites and brands. Designed, coded, launched and marketed by me, most of them under my company, Livera Labs.',
  workAll: 'See all work',
  filterLabel: 'Filter projects',
  fAll: 'All',
  fApps: 'Apps',
  fAi: 'AI',
  fWeb: 'Websites',
  fEcom: 'eCommerce',
  fBrand: 'Brand & strategy',
  live: 'Live',
  brandStatus: 'Brand & strategy',
  demo: 'Demo',
  led: 'Project I led',
  fLead: 'Leadership',
  viewProject: 'View project',
  visitSite: 'Visit the live site',
  backToWork: 'All work',
  myRole: 'My role',
  stack: 'Built with',
  links: 'Links',
  watchDemo: 'Watch the demo',

  servKicker: 'My services',
  servTitle: 'How I can help',

  aboutKicker: 'About',
  aboutTitle: 'Canadian, remote, always building',
  about1:
    'I graduated in Electronic Commerce in 2002 and have led digital projects ever since: running eCommerce for a major tourism destination, growing leads for a property group and leading a large brand programme for a mining company. I led the projects, the budgets and the agency teams who built them.',
  about2:
    'Then I went back to school for full-stack development, finished with the Overall Excellence Award, and started building myself. I’m Canadian, I work remotely with clients and teams anywhere, and I build and market every day.',
  stat1: 'years in digital, from eCommerce to AI',
  stat2: 'annual brand programme led, mining sector',
  stat3: 'web traffic after a website project I led',
  stat4: 'running eCommerce in tourism',
  yrs: 'yrs',
  moreAbout: 'More about me',
  quotesTitle: 'What people say',

  blogKicker: 'The blog',
  blogTitle: 'Build it. Market it. Share it.',
  blogSub:
    'Honest, hands-on guides to building and marketing online: the tools, the code and the numbers behind my own projects.',
  blogAll: 'All posts',
  readMore: 'Read the post',
  featured: 'Featured',
  inEnglish: 'This post is in English.',
  backToBlog: 'All posts',

  nlTitle: 'Get the Build & Market letter',
  nlSub:
    'One email every two weeks: what I built, what I marketed, what worked and the tools I used. No spam, unsubscribe any time.',
  nlBtn: 'Subscribe',
  nlThanks: 'Thank you! You are on the list.',
  nlError: 'Something went wrong. Please try again.',

  toolsKicker: 'Tools I use',
  toolsTitle: 'My stack, recommended',
  toolsSub: 'The tools I actually use to build and market my own projects, and what each one is best for.',
  toolCta: 'Visit',
  disclosure:
    'Some links on this page may be affiliate links. If you sign up or buy through them, I may earn a commission at no extra cost to you. I only recommend tools I use myself.',

  contactTitle: "Let's build something.",
  contactSub:
    'Hiring for a full-time role, or have a project in mind? Send me a note and I will get back to you within one working day.',
  fName: 'Name',
  fEmail: 'Email',
  fTopic: 'I am getting in touch about',
  o1: 'A full-time role',
  o2: 'A project',
  o3: 'Just saying hello',
  fMsg: 'Message',
  fSend: 'Send message',
  fSending: 'Sending…',
  fNote: 'Your details are only used to reply to you. No spam, ever.',
  fThanks: 'Thank you for your message. I will be in touch soon.',
  fError: 'Your message could not be sent. Please try again, or reach me on LinkedIn.',

  educationTitle: 'Education',
  certsTitle: 'Certifications',
  credKicker: 'Credentials',
  credTitle: 'Credentials that matter',
  careerKicker: 'Experience',
  careerTitle: 'Career history',
  careerSub: 'Twenty years of digital, eCommerce and marketing leadership, and now hands-on development.',
  skillsKicker: 'Skills',
  skillsTitle: 'Technical and marketing toolkit',
  credentialId: 'Credential ID',

  footer: 'Canadian · Working remotely · Built by me',
  rights: 'All rights reserved.',
  notFound: 'Page not found',
  goHome: 'Back to the home page',
};

type Dict = typeof en;

const no: Dict = {
  navWork: 'Arbeid',
  sHello: 'Hei, jeg er Brenda Armstrong.',
  sHeroA: 'Jeg bygger med KI.',
  sHeroB: 'Og jeg gjør KI bedre.',
  sHeroSub: 'Jeg lager ekte produkter med KI, og jeg trener og evaluerer KI-modeller som ekspertskribent, evaluator, vibe-koder og arbeidsflyttrener. I bunnen: digitale prosjekter og netthandel siden 2002 og en fullstack PERN-verktøykasse. Ansett meg til KI-stillinger, oppdrag og produktutvikling.',
  sReadStory: 'Les historien min',
  proof1: 'KI-bygde produkter i drift du kan prøve i dag',
  proof2: 'KI-trening: evaluering, rubrikker, ekspertskriving, vibe-koding, arbeidsflyter',
  proof3: 'Ekspertise innen programvare, netthandel, markedsføring og webanalyse',
  proof4: 'Kanadisk, fjernarbeid, engelsk og norsk',
  ch: 'Kapittel',
  c1Kicker: 'Der det startet · 2002 til 2019',
  c1Title: 'Leder av digitale prosjekter siden 2002.',
  c1Body: 'Jeg ble uteksaminert i elektronisk handel i 2002 og har ledet digitale prosjekter siden: netthandel for et stort reisemål, nettsider og leadgenerering for et eiendomsselskap, og et stort digitalt merkevareprogram for et gruveselskap. Strategi, budsjetter, team og byråer, fra første plan til lanseringsdagen.',
  c1Turn: 'Hvert prosjekt fikk meg til å ville bygge mer av det selv.',
  c2Kicker: 'Dypere inn · 2023 til 2024',
  c2Title: 'Så jeg gikk dypere inn i koden.',
  c2Body: 'Jeg tok utdanning i fullstack-utvikling og fikk prisen for beste helhetlige prestasjon og stipendet Find Your Future in Tech. Avsluttende prosjekt var en analyseplattform med Spring Boot, React og AWS. Kjernestacken min i dag er PERN: PostgreSQL, Express, React og Node, pluss alt annet et ekte produkt trenger.',
  c2Cta: 'Se kvalifikasjonene mine',
  c3Kicker: 'Hva jeg bygger nå · 2025 til i dag',
  c3Title: 'Nå designer, koder, lanserer og markedsfører jeg ekte produkter.',
  c3Body: 'Apper med ekte brukere, nettsider for kunder og merkevarer, de fleste gjennom selskapet mitt, Livera Labs. Alt dette er live.',
  c4Kicker: 'Hva det betyr for deg',
  c4Title: 'To fulle stacker. Én person.',
  c4Body: 'De fleste team trenger en utvikler og en markedsfører, og mister tid i gapet mellom dem. Jeg jobber på begge sider, så det som bygges, er bygget for å selge.',
  c5Kicker: 'Hva jeg deler',
  c6Kicker: 'Dette sier andre',
  c6Title: 'Med deres ord',
  c7Kicker: 'Neste kapittel',
  c7Title: 'Ditt prosjekt kan bli det neste.',
  navServices: 'Tjenester',
  navBlog: 'Blogg',
  navTools: 'Verktøy',
  navAbout: 'Om meg',
  navCta: 'Ta kontakt',
  menu: 'Meny',
  langLabel: 'Språk',

  status: 'Kanadisk · Fjernarbeid · Tilgjengelig for KI-stillinger og oppdrag',
  h1a: 'Fullstack-utvikler.',
  h1b: 'Fullstack-markedsfører.',
  heroSub:
    'Jeg bygger nettapper, KI-verktøy og nettbutikker, driver netthandel i hverdagen og markedsfører alt fra start til slutt: merkevare, innhold, SEO, e-post, annonser og analyse. Det som fungerer, deler jeg på bloggen.',
  ctaWork: 'Se arbeidet mitt',
  ctaHire: 'Ansett meg',
  ctaBlog: 'Les bloggen',
  portraitAlt: 'Brenda Armstrong',

  build: 'Bygge',
  market: 'Markedsføre, hele veien',
  automate: 'Automatisere',
  sell: 'Selge på nett',

  whyKicker: 'Hvorfor begge',
  whyTitle: 'To fulle stacker. Én person.',
  devTitle: 'Fullstack-utvikler',
  devBody:
    'Kjernestacken min er PERN (PostgreSQL, Express, React og Node), pluss TypeScript, Supabase, Java Spring Boot, Python og mer, fra databasedesign til lansering. Ren, testet og dokumentert kode, i KI-assistert tempo.',
  mktTitle: 'Fullstack-markedsfører',
  mktBody:
    'Hele trakten, fra start til slutt: merkevare, innhold, SEO, sosiale medier, e-post, betalte annonser, CRM, analyse og konvertering. Jeg vet hva et produkt må gjøre for å selge, så jeg bygger det inn fra første dag.',

  workKicker: 'Mitt arbeid',
  workTitle: 'Ting jeg har bygget',
  workSub:
    'Apper i drift, nettsider for kunder og merkevarer. Designet, kodet, lansert og markedsført av meg, de fleste gjennom selskapet mitt, Livera Labs.',
  workAll: 'Se alt arbeidet',
  filterLabel: 'Filtrer prosjekter',
  fAll: 'Alle',
  fApps: 'Apper',
  fAi: 'KI',
  fWeb: 'Nettsider',
  fEcom: 'Netthandel',
  fBrand: 'Merkevare og strategi',
  live: 'Live',
  brandStatus: 'Merkevare og strategi',
  demo: 'Demo',
  led: 'Prosjekt jeg ledet',
  fLead: 'Ledelse',
  viewProject: 'Se prosjektet',
  visitSite: 'Besøk nettstedet',
  backToWork: 'Alt arbeid',
  myRole: 'Min rolle',
  stack: 'Bygget med',
  links: 'Lenker',
  watchDemo: 'Se demoen',

  servKicker: 'Mine tjenester',
  servTitle: 'Slik kan jeg hjelpe',

  aboutKicker: 'Om meg',
  aboutTitle: 'Kanadisk, på fjernarbeid, bygger alltid',
  about1:
    'Jeg ble uteksaminert i elektronisk handel i 2002 og har ledet digitale prosjekter siden: drev netthandel for et stort reisemål, økte antall leads for et eiendomsselskap og ledet et stort merkevareprogram for et gruveselskap. Jeg ledet prosjektene, budsjettene og byråene som bygget dem.',
  about2:
    'Så tok jeg utdanning i fullstack-utvikling, fikk prisen for beste helhetlige prestasjon, og begynte å bygge selv. Jeg er kanadisk, jobber på fjernarbeid med kunder og team hvor som helst, og jeg bygger og markedsfører hver dag.',
  stat1: 'år med digitalt, fra netthandel til KI',
  stat2: 'årlig merkevareprogram ledet, gruvesektoren',
  stat3: 'mer nettrafikk etter et nettstedsprosjekt jeg ledet',
  stat4: 'med netthandel i reiselivet',
  yrs: 'år',
  moreAbout: 'Mer om meg',
  quotesTitle: 'Dette sier andre',

  blogKicker: 'Bloggen',
  blogTitle: 'Bygg det. Markedsfør det. Del det.',
  blogSub:
    'Ærlige, praktiske guider til å bygge og markedsføre på nett: verktøyene, koden og tallene bak mine egne prosjekter.',
  blogAll: 'Alle innlegg',
  readMore: 'Les innlegget',
  featured: 'Fremhevet',
  inEnglish: 'Dette innlegget er på engelsk.',
  backToBlog: 'Alle innlegg',

  nlTitle: 'Få nyhetsbrevet Bygg & Markedsfør',
  nlSub:
    'Én e-post annenhver uke: hva jeg bygget, hva jeg markedsførte, hva som fungerte og verktøyene jeg brukte. Ingen spam, meld deg av når du vil.',
  nlBtn: 'Abonner',
  nlThanks: 'Takk! Du står på listen.',
  nlError: 'Noe gikk galt. Prøv igjen.',

  toolsKicker: 'Verktøy jeg bruker',
  toolsTitle: 'Min verktøykasse, anbefalt',
  toolsSub: 'Verktøyene jeg faktisk bruker til å bygge og markedsføre egne prosjekter, og hva hvert av dem er best til.',
  toolCta: 'Besøk',
  disclosure:
    'Noen lenker på denne siden kan være reklamelenker (affiliate). Hvis du registrerer deg eller kjøper via dem, kan jeg få provisjon uten ekstra kostnad for deg. Jeg anbefaler bare verktøy jeg bruker selv.',

  contactTitle: 'La oss bygge noe.',
  contactSub:
    'Ansetter du til en fast stilling, eller har du et prosjekt? Send meg en melding, så svarer jeg innen én arbeidsdag.',
  fName: 'Navn',
  fEmail: 'E-post',
  fTopic: 'Jeg tar kontakt om',
  o1: 'En fast stilling',
  o2: 'Et prosjekt',
  o3: 'Bare for å si hei',
  fMsg: 'Melding',
  fSend: 'Send melding',
  fSending: 'Sender…',
  fNote: 'Opplysningene dine brukes bare til å svare deg. Aldri spam.',
  fThanks: 'Takk for meldingen. Jeg tar kontakt snart.',
  fError: 'Meldingen kunne ikke sendes. Prøv igjen, eller nå meg på LinkedIn.',

  educationTitle: 'Utdanning',
  certsTitle: 'Sertifiseringer',
  credKicker: 'Kvalifikasjoner',
  credTitle: 'Kvalifikasjoner som teller',
  careerKicker: 'Erfaring',
  careerTitle: 'Karriere',
  careerSub: 'Tjue år med ledelse innen digitalt, netthandel og markedsføring, og nå praktisk utvikling.',
  skillsKicker: 'Ferdigheter',
  skillsTitle: 'Verktøykasse for teknologi og markedsføring',
  credentialId: 'Sertifikat-ID',

  footer: 'Kanadisk · Jobber på fjernarbeid · Bygget av meg',
  rights: 'Alle rettigheter forbeholdt.',
  notFound: 'Fant ikke siden',
  goHome: 'Tilbake til forsiden',
};

const dicts: Record<Lang, Dict> = { en, no };

interface LangContextValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: Dict;
  pick: (b: Bi) => string;
}

const LangContext = createContext<LangContextValue | null>(null);

function initialLang(): Lang {
  try {
    const saved = window.localStorage.getItem('lang');
    if (saved === 'en' || saved === 'no') return saved;
  } catch {
    /* storage unavailable */
  }
  return 'en';
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang);

  useEffect(() => {
    document.documentElement.lang = lang === 'no' ? 'nb' : 'en';
  }, [lang]);

  const setLang = (l: Lang) => {
    setLangState(l);
    try {
      window.localStorage.setItem('lang', l);
    } catch {
      /* storage unavailable */
    }
  };

  const value: LangContextValue = {
    lang,
    setLang,
    t: dicts[lang],
    pick: (b) => (lang === 'no' ? b[1] : b[0]),
  };

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error('useLang must be used inside LangProvider');
  return ctx;
}
