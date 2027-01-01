import type { Bi } from '../i18n';

export type WorkCat = 'apps' | 'ai' | 'websites' | 'ecommerce' | 'brand' | 'leadership';
export type WorkStatus = 'live' | 'brand' | 'demo' | 'led';

export interface WorkLink {
  label: Bi;
  url: string;
}

export interface Work {
  id: string;
  name: string;
  type: Bi;
  status: WorkStatus;
  cats: WorkCat[];
  year: string;
  image?: string;
  tile?: Bi;
  summary: Bi;
  body: Bi;
  role: Bi;
  stack: string[];
  links: WorkLink[];
  videoUrl?: string;
}

const visit = (url: string): WorkLink => ({ label: ['Visit the live site', 'Besøk nettstedet'], url });

export const work: Work[] = [
  {
    id: 'foodchemy',
    name: 'Foodchemy',
    type: ['Web app · AI', 'Nettapp · KI'],
    status: 'live',
    cats: ['apps', 'ai'],
    year: '2026',
    image: '/work/foodchemy.jpg',
    summary: [
      'A kitchen laboratory: cook any of nearly 3,000 dishes, rescue leftovers, invent recipes from a flavour brief and match the wine.',
      'Et kjøkkenlaboratorium: lag nesten 3 000 retter, bruk opp rester, finn opp oppskrifter ut fra ønsket smak og finn riktig vin.',
    ],
    body: [
      'Foodchemy takes dishes apart and builds new ones. Scale any recipe to your table in your own measures, tell it what is left over and get the next meal, describe how a dish should taste and let the lab work out the recipe, then pair it with something to drink. It holds 2,975 dishes, 1,781 pantry ingredients and 53 drink styles, with a notebook that saves as you type. I lead the product and built it end to end, from the data model to the brand, launch and analytics.',
      'Foodchemy tar retter fra hverandre og bygger nye. Skaler oppskrifter til bordet ditt i dine egne mål, fortell hva som er til overs og få neste måltid, beskriv hvordan en rett skal smake og la laboratoriet finne oppskriften, og velg noe å drikke til. Appen har 2 975 retter, 1 781 ingredienser og 53 drikkestiler, og en notatbok som lagrer mens du skriver. Jeg leder produktet og har bygget det fra datamodell til merkevare, lansering og analyse.',
    ],
    role: [
      'Product lead, UX and brand, full-stack build, launch and analytics',
      'Produktleder, UX og merkevare, fullstack-utvikling, lansering og analyse',
    ],
    stack: ['React', 'Node', 'Express', 'PostgreSQL', 'Supabase', 'Netlify', 'Google Analytics'],
    links: [visit('https://foodchemy.com')],
  },
  {
    id: 'foodchemy-kids',
    name: 'Foodchemy Kids',
    type: ['Web app · Education', 'Nettapp · Læring'],
    status: 'live',
    cats: ['apps', 'ai'],
    year: '2026',
    image: '/work/foodchemy-kids.jpg',
    summary: [
      'A real cooking school for young chefs aged 8 to 14: take world dishes apart, learn the skills, then invent recipes to cook at home. In English and Norwegian.',
      'En ekte kokkeskole for unge kokker fra 8 til 14 år: ta verdensretter fra hverandre, lær teknikkene og finn opp egne oppskrifter. På engelsk og norsk.',
    ],
    body: [
      'The kids’ edition of Foodchemy, designed for tweens without being childish. Eight kitchens of the world and nearly 950 dishes to learn from, a “what is in my fridge?” tool, step-by-step cooking skills, an invent-a-dish lab and a notebook that tracks progress. Fully bilingual with an English/Norwegian toggle, with safety and allergen notes written for grown-ups.',
      'Barneutgaven av Foodchemy, laget for tweens uten å være barnslig. Åtte av verdens kjøkken og nesten 950 retter å lære av, et «hva har jeg i kjøleskapet?»-verktøy, matlagingsteknikker steg for steg, et laboratorium for å finne opp retter og en notatbok som viser fremgang. Helt tospråklig med bytte mellom engelsk og norsk, og med sikkerhets- og allergenmerknader skrevet for voksne.',
    ],
    role: ['Product lead, UX and illustration direction, full-stack build, EN/NO', 'Produktleder, UX og illustrasjonsretning, fullstack-utvikling, EN/NO'],
    stack: ['React', 'Node', 'PostgreSQL', 'Supabase', 'Netlify', 'EN/NO'],
    links: [visit('https://kids.foodchemy.com')],
  },
  {
    id: 'alexander-bendiksen',
    name: 'Alexander Bendiksen · Bendiksen Airways',
    type: ['Client website', 'Kundenettside'],
    status: 'live',
    cats: ['websites'],
    year: '2026',
    image: '/work/alexander-bendiksen.jpg',
    summary: [
      'A bilingual website for podcast host and performance coach Alexander Bendiksen: every episode, his coaching services, media and blog in one place.',
      'En tospråklig nettside for podkastvert og prestasjonscoach Alexander Bendiksen: alle episodene, coachingtjenestene, medieomtale og blogg samlet.',
    ],
    body: [
      'I redesigned and rebuilt alexanderbendiksen.com around the Bendiksen Airways podcast brand. The site brings together every podcast episode, his coaching services, press coverage, a blog and a member area, with a Norwegian/English toggle throughout and full analytics so he can see what his audience listens to and reads.',
      'Jeg redesignet og bygget alexanderbendiksen.com rundt podkastmerket Bendiksen Airways. Nettsiden samler alle podkastepisodene, coachingtjenestene, medieomtale, blogg og et medlemsområde, med bytte mellom norsk og engelsk overalt og full analyse, slik at han ser hva publikummet hans lytter til og leser.',
    ],
    role: ['Website redesign, WordPress build, bilingual content structure, analytics', 'Redesign, WordPress-utvikling, tospråklig innholdsstruktur, analyse'],
    stack: ['WordPress', 'EN/NO', 'Podcast feeds', 'Analytics'],
    links: [visit('https://alexanderbendiksen.com')],
  },
  {
    id: 'aisubjectmatterexperts',
    name: 'AISubjectMatterExperts.com',
    type: ['Platform · AI', 'Plattform · KI'],
    status: 'live',
    cats: ['websites', 'ai'],
    year: '2026',
    image: '/work/aisme.jpg',
    summary: [
      'A trusted guide to remote AI work: it helps specialists find vetted AI training roles, from the first application to the first payment.',
      'En trygg guide til fjernarbeid innen KI: den hjelper fageksperter å finne kvalitetssikrede KI-oppdrag, fra første søknad til første utbetaling.',
    ],
    body: [
      'Built under Livera Labs for doctors, lawyers, engineers and other experts who want well-paid remote AI work. It covers 12 expert domains and dozens of live roles, explains the work and the pay models with interactive calculators, follows fictional experts from gig to payment, and includes Scout, a friendly AI fox guide. A sign-up and vetting flow feeds a HubSpot CRM, with Zapier and Notion automations behind it and clear referral disclosures.',
      'Bygget gjennom Livera Labs for leger, jurister, ingeniører og andre eksperter som vil ha godt betalt fjernarbeid innen KI. Den dekker 12 fagområder og mange ledige oppdrag, forklarer arbeidet og betalingsmodellene med interaktive kalkulatorer, følger fiktive eksperter fra oppdrag til utbetaling, og har Scout, en vennlig KI-rev som guide. Påmelding og vurdering går til HubSpot CRM, med automatisering i Zapier og Notion og tydelig informasjon om henvisningslenker.',
    ],
    role: ['Founder: brand, strategy, content, full-stack build, CRM and automation', 'Gründer: merkevare, strategi, innhold, fullstack-utvikling, CRM og automatisering'],
    stack: ['React', 'Supabase', 'Netlify', 'HubSpot', 'Zapier', 'Notion', 'AI assistant'],
    links: [visit('https://aisubjectmatterexperts.com')],
  },
  {
    id: 'happy-roost',
    name: 'Happy Roost',
    type: ['Web app · Family', 'Nettapp · Familie'],
    status: 'live',
    cats: ['apps', 'websites'],
    year: '2026',
    image: '/work/happy-roost.jpg',
    summary: [
      'A gentle, make-believe rooster rescue for families: when a flock has one rooster too many, children follow his new life on a farm and write him letters.',
      'En koselig «lek-og-lat-som»-hanegård for familier: når flokken har én hane for mye, kan barna følge livet hans på en gård og skrive brev til ham.',
    ],
    body: [
      'Anyone who keeps chickens knows the hard moment when a rooster has to leave the flock. Happy Roost helps parents explain it kindly. A grown-up signs the rooster up, a rescue farm in Norway, Canada, the USA, Italy or Spain “welcomes” him, and children can meet the roosters and write letters that the farmers answer. Fully bilingual, with a clear page for parents explaining how it works.',
      'Alle som har høner kjenner det vanskelige øyeblikket når en hane må forlate flokken. Happy Roost hjelper foreldre å forklare det på en fin måte. En voksen melder på hanen, en redningsgård i Norge, Canada, USA, Italia eller Spania «tar imot» ham, og barna kan møte hanene og skrive brev som bøndene svarer på. Helt tospråklig, med en egen side som forklarer foreldre hvordan det fungerer.',
    ],
    role: ['Concept, writing, design and full-stack build', 'Konsept, tekst, design og fullstack-utvikling'],
    stack: ['React', 'Netlify', 'EN/NO'],
    links: [visit('https://happy-roost.netlify.app')],
  },
  {
    id: 'sumsum',
    name: 'SumSum',
    type: ['Mobile web app', 'Mobilapp på nett'],
    status: 'live',
    cats: ['apps'],
    year: '2026',
    image: '/work/sumsum.jpg',
    summary: [
      'A pocket money app for life between Canada and Norway: live EUR, CAD, NOK and USD rates, a calculator, a tip splitter and saved history.',
      'En lommeapp for livet mellom Canada og Norge: direktekurser for EUR, CAD, NOK og USD, kalkulator, tipsdeler og lagret historikk.',
    ],
    body: [
      'I built SumSum because I convert between euros, Canadian dollars and kroner every day. It pulls live rates, converts between four currencies at once, includes a calculator and a tip splitter, saves your history, and installs on your phone like a native app.',
      'Jeg laget SumSum fordi jeg regner om mellom euro, kanadiske dollar og kroner hver dag. Appen henter direktekurser, regner om mellom fire valutaer samtidig, har kalkulator og tipsdeler, lagrer historikken din og kan installeres på mobilen som en vanlig app.',
    ],
    role: ['Design and build', 'Design og utvikling'],
    stack: ['React', 'Lovable', 'Frankfurter API', 'Installable web app'],
    links: [visit('https://sumsumapp.lovable.app')],
  },
  {
    id: 'nordicform',
    name: 'NordicForm',
    type: ['Web app · AI', 'Nettapp · KI'],
    status: 'live',
    cats: ['apps', 'ai'],
    year: '2025–',
    image: '/nordicform.png',
    summary: [
      'A cross-country ski AI coach: log classic and skate sessions and track technique, distance and weekly progress.',
      'En KI-trener for langrenn: logg klassisk- og skøyteøkter og følg teknikk, distanse og ukentlig fremgang.',
    ],
    body: [
      'NordicForm helps skiers train smarter. Choose classic or skating technique, log each session and follow technique scores, distance, active time and weekly progress, with recommendations for each technique and weather-aware training insights.',
      'NordicForm hjelper skiløpere å trene smartere. Velg klassisk eller skøyting, logg hver økt og følg teknikkpoeng, distanse, aktiv tid og ukentlig fremgang, med anbefalinger for hver teknikk og treningsråd tilpasset været.',
    ],
    role: ['Product, design and build', 'Produkt, design og utvikling'],
    stack: ['React', 'AI', 'Netlify'],
    links: [visit('https://nordic-form.netlify.app')],
  },
  {
    id: 'squishopolis',
    name: 'Squishopolis',
    type: ['Brand & eCommerce strategy', 'Merkevare og netthandelsstrategi'],
    status: 'brand',
    cats: ['ecommerce', 'brand'],
    year: '2026',
    image: '/work/squishopolis.jpg',
    summary: [
      'Brand identity, strategy and storefront design for a squishy-toy shop: the logo, the “city of squish” concept and a Shopify-ready store.',
      'Merkevare, strategi og butikkdesign for en nettbutikk med squishy-leker: logoen, konseptet «byen for squish» og en Shopify-klar butikk.',
    ],
    body: [
      'Squishopolis turns a toy shop into a city: collections become districts to explore, from slow-rise squishies to stress balls, plush and mystery packs. I created the brand identity and rainbow logo, the positioning for kids, teens and grown-up collectors, the shopping journey and a Shopify-ready storefront design. The shop is launching soon.',
      'Squishopolis gjør en lekebutikk om til en by: kolleksjonene blir bydeler å utforske, fra squishies og stressballer til kosedyr og mysteriepakker. Jeg laget merkevaren og regnbuelogoen, posisjoneringen mot barn, tenåringer og voksne samlere, kundereisen og et Shopify-klart butikkdesign. Butikken lanseres snart.',
    ],
    role: ['Brand identity, positioning, customer journey and store design', 'Merkevare, posisjonering, kundereise og butikkdesign'],
    stack: ['Shopify', 'Lovable', 'Brand identity'],
    links: [],
  },
  {
    id: 'livera-labs',
    name: 'Livera Labs',
    type: ['Brand & company launch', 'Merkevare og selskapslansering'],
    status: 'live',
    cats: ['brand', 'websites'],
    year: '2026',
    image: '/work/livera-labs.jpg',
    summary: [
      'The brand and pre-launch site for my own tech company, building web applications, AI tools and eCommerce platforms for growing businesses.',
      'Merkevaren og forhåndslanseringssiden for mitt eget teknologiselskap, som bygger nettapper, KI-verktøy og netthandelsplattformer for bedrifter i vekst.',
    ],
    body: [
      'Livera Labs Inc. is my Canadian tech company with a team base in Norway. I created the brand guidelines, the family of divisions (LivTech, LiveraTalent, LiveraInsights, LiveraPulse, LiveraEngage and LiveraEthics) and the live pre-launch site with its lead capture, while the full site is on its way.',
      'Livera Labs Inc. er mitt kanadiske teknologiselskap med base også i Norge. Jeg har laget merkevareretningslinjene, familien av divisjoner (LivTech, LiveraTalent, LiveraInsights, LiveraPulse, LiveraEngage og LiveraEthics) og forhåndslanseringssiden med kontaktskjema, mens den fulle nettsiden er på vei.',
    ],
    role: ['Founder: brand, strategy and pre-launch site', 'Gründer: merkevare, strategi og forhåndslanseringsside'],
    stack: ['Brand guidelines', 'Netlify', 'Lead capture'],
    links: [visit('https://livera-labs.com')],
  },
  {
    id: 'love-local-campaign',
    name: 'Love Local · Labrador West Chamber of Commerce',
    type: ['Campaign & digital publishing', 'Kampanje og digital publisering'],
    status: 'led',
    cats: ['leadership', 'brand'],
    year: '2020',
    image: '/connections.webp',
    summary: [
      'A multi-platform “Love Local” campaign during Covid-19, launching the Connections eMagazine and the Morning Brew podcast for local businesses.',
      'En «Love Local»-kampanje på flere plattformer under covid-19, med lanseringen av eMagasinet Connections og podkasten Morning Brew for lokale bedrifter.',
    ],
    body: [
      'As project manager under contract, I led the Chamber in developing and launching its “Love Local / Support Lab West” initiative during the pandemic. With ACOA funding, I built the strategy and the products: the Connections digital eMagazine and the Morning Brew podcast featuring local businesses. The campaign strengthened community ties and gave local enterprises vital support through a hard year.',
      'Som innleid prosjektleder ledet jeg handelskammeret gjennom utvikling og lansering av «Love Local / Support Lab West» under pandemien. Med støtte fra ACOA laget jeg strategien og produktene: det digitale eMagasinet Connections og podkasten Morning Brew, med lokale bedrifter i fokus. Kampanjen styrket fellesskapet og ga lokale bedrifter viktig støtte gjennom et vanskelig år.',
    ],
    role: ['Project manager: strategy, digital publishing and podcast production, with agency partner Hello Creative Marketing Studio', 'Prosjektleder: strategi, digital publisering og podkastproduksjon, med byråpartner Hello Creative Marketing Studio'],
    stack: ['Project management', 'Digital publishing', 'Podcast production', 'Community engagement'],
    links: [
      { label: ['Connections eMagazine: launch issue', 'Connections eMagasin: første utgave'], url: 'https://www.flipsnack.com/labwestchamber/lab-west-chambers-connections-emagazine-issue-1-draft.html' },
      { label: ['Morning Brew podcast: launch episode', 'Morning Brew-podkasten: første episode'], url: 'https://www.podchaser.com/podcasts/the-morning-brew-podcast-labra-1495925' },
    ],
  },
  {
    id: 'corporate-brand-programme',
    name: 'Corporate brand programme',
    type: ['Brand & communications leadership', 'Ledelse av merkevare og kommunikasjon'],
    status: 'led',
    cats: ['leadership', 'brand'],
    year: '2021–22',
    tile: ['$3.8M brand programme · mining sector', '3,8 mill. dollar merkevareprogram · gruvesektoren'],
    summary: [
      'Led a $3.8M annual brand and communications programme for a mining company: new website, video, signage, core values and its first digital sustainability report.',
      'Ledet et årlig merkevare- og kommunikasjonsprogram på 3,8 millioner dollar for et gruveselskap: ny nettside, video, skilting, verdier og selskapets første digitale bærekraftsrapport.',
    ],
    body: [
      'As Principal Advisor, Brand & Communications, I led the company’s corporate brand enhancement from strategy to rollout: a redesigned corporate website with a full investors module, videography and photography, signage and promotional materials, directing the agency partners who produced them. I developed a company-wide core values system with integrated digital communications, created the first digital sustainability report (improving transparency metrics by 60%) and a digital-first onboarding and wellness programme linked to a 45% improvement in retention. I managed the budget with a 15% efficiency gain and supported digital planning for a $40M production expansion.',
      'Som Principal Advisor for merkevare og kommunikasjon ledet jeg selskapets merkevareløft fra strategi til gjennomføring: ny nettside med investormodul, video og foto, skilting og profilmateriell, og jeg styrte byråene som produserte dem. Jeg utviklet et verdisystem for hele selskapet med digital kommunikasjon, laget den første digitale bærekraftsrapporten (60 % bedre åpenhetsmålinger) og et digitalt introduksjons- og helseprogram knyttet til 45 % bedre tilbakeholdelse av ansatte. Jeg styrte budsjettet med 15 % bedre effektivitet og støttet den digitale planleggingen av en produksjonsutvidelse på 40 millioner dollar.',
    ],
    role: ['Principal Advisor, Brand & Communications', 'Principal Advisor, merkevare og kommunikasjon'],
    stack: ['Brand strategy', 'Corporate website', 'Video & photo', 'Sustainability reporting', 'Agency management'],
    links: [],
  },
  {
    id: 'misight',
    name: 'MiSight',
    type: ['Analytics platform', 'Analyseplattform'],
    status: 'demo',
    cats: ['apps', 'ai'],
    year: '2024',
    image: '/screenshot_2025-12-09_at_12.56.58_pm.png',
    summary: [
      'Analytics dashboards with AI insights, built as the capstone of my award-winning full-stack programme.',
      'Analysedashbord med KI-innsikt, bygget som avsluttende prosjekt i min prisvinnende fullstack-utdanning.',
    ],
    body: [
      'My final capstone for the Full Stack Software Development diploma: a Java Spring Boot back end with REST APIs, a React front end and AWS cloud infrastructure. Interactive dashboards turn complex data into clear insights, combining data visualisation, analytics, AI integration and DevOps practice.',
      'Mitt avsluttende prosjekt i utdanningen i fullstack-utvikling: en Java Spring Boot-backend med REST-API-er, en React-frontend og skyinfrastruktur i AWS. Interaktive dashbord gjør komplekse data om til tydelig innsikt, med datavisualisering, analyse, KI-integrasjon og DevOps.',
    ],
    role: ['Full-stack build and DevOps', 'Fullstack-utvikling og DevOps'],
    stack: ['Java Spring Boot', 'React', 'AWS', 'REST APIs'],
    videoUrl: 'https://www.youtube.com/embed/4G3xAzIlDUU?rel=0&modestbranding=1',
    links: [
      { label: ['Watch the demo', 'Se demoen'], url: 'https://www.youtube.com/watch?v=4G3xAzIlDUU&t=50s' },
      { label: ['Front-end code', 'Frontend-kode'], url: 'https://github.com/brendaleearmstrong/S4-Final-MiSight-Frontend' },
      { label: ['Back-end code', 'Backend-kode'], url: 'https://github.com/brendaleearmstrong/S4-Final-BackEnd' },
    ],
  },
  {
    id: 'vinovault',
    name: 'VinoVault',
    type: ['Full-stack web app', 'Fullstack-nettapp'],
    status: 'demo',
    cats: ['apps'],
    year: '2024',
    image: '/screenshot_2025-12-09_at_1.03.19_pm.png',
    summary: [
      'A wine-collection manager with inventory, tasting notes, food pairings and collection analytics.',
      'En app for vinsamlingen med lageroversikt, smaksnotater, matforslag og analyse av samlingen.',
    ],
    body: [
      'A full-stack wine collection app with inventory tracking, tasting notes, pairing recommendations and collection analytics. It includes sign-in, image upload, advanced search and filtering, and charts, and shows database design, REST API development and front-end state management.',
      'En fullstack-app for vinsamlingen med lageroversikt, smaksnotater, matforslag og analyse av samlingen. Den har innlogging, bildeopplasting, avansert søk og filtrering, og grafer, og viser databasedesign, REST-API-utvikling og tilstandshåndtering i frontend.',
    ],
    role: ['Full-stack build', 'Fullstack-utvikling'],
    stack: ['React', 'REST API', 'Database design'],
    videoUrl: 'https://www.youtube.com/embed/OXvQR9wknqc?rel=0&modestbranding=1',
    links: [
      { label: ['Watch the demo', 'Se demoen'], url: 'https://www.youtube.com/watch?v=OXvQR9wknqc' },
      { label: ['View the code', 'Se koden'], url: 'https://github.com/brendaleearmstrong/S3-fsjs-finalsprint-vinovault' },
    ],
  },
];

export const services: { title: Bi; body: Bi }[] = [
  {
    title: ['AI training & evaluation', 'KI-trening og evaluering'],
    body: [
      'Expert evaluation against rubrics, rubric and gold-answer writing, prompt writing, vibe-coding tasks and recorded business workflows for AI teams, in software, eCommerce, web design, analytics and digital recruitment.',
      'Ekspertevaluering mot rubrikker, skriving av rubrikker og fasitsvar, promptskriving, vibe-koding og innspilte arbeidsflyter for KI-team, innen programvare, netthandel, webdesign, analyse og digital rekruttering.',
    ],
  },
  {
    title: ['Web apps & MVPs', 'Nettapper og MVP-er'],
    body: [
      'From idea to a launched, working product, with a front end, database and deployment you can grow on.',
      'Fra idé til et ferdig, fungerende produkt, med frontend, database og drift du kan vokse videre på.',
    ],
  },
  {
    title: ['AI agents & automation', 'KI-agenter og automatisering'],
    body: [
      'Chatbots and assistants for customer service and leads, plus workflows across HubSpot, Zapier and Notion.',
      'Chatboter og assistenter for kundeservice og leads, pluss arbeidsflyter i HubSpot, Zapier og Notion.',
    ],
  },
  {
    title: ['eCommerce development & management', 'Utvikling og drift av netthandel'],
    body: [
      'I build your store, then run it with you: products, inventory, suppliers, promotions, payments, shipping, conversion and monthly reporting. Platforms: Shopify and Shopify Plus, BigCommerce, Squarespace, WooCommerce and custom builds.',
      'Jeg bygger nettbutikken din og drifter den sammen med deg: produkter, lager, leverandører, kampanjer, betaling, frakt, konvertering og månedlig rapportering. Plattformer: Shopify og Shopify Plus, BigCommerce, Squarespace, WooCommerce og egne løsninger.',
    ],
  },
  {
    title: ['Growth marketing', 'Vekstmarkedsføring'],
    body: [
      'Brand, SEO, content, email, CRM and campaigns to bring the right people to what you have built.',
      'Merkevare, SEO, innhold, e-post, CRM og kampanjer som får de riktige menneskene til det du har bygget.',
    ],
  },
];

export const tools: { name: string; url: string; cat: Bi; why: Bi }[] = [
  { name: 'Shopify', url: 'https://www.shopify.com', cat: ['eCommerce', 'Netthandel'], why: ['The fastest way to launch a real online store.', 'Den raskeste veien til en ekte nettbutikk.'] },
  { name: 'Supabase', url: 'https://supabase.com', cat: ['Backend', 'Backend'], why: ['Postgres database, sign-in and storage without running a server.', 'Postgres-database, innlogging og lagring uten egen server.'] },
  { name: 'Netlify', url: 'https://www.netlify.com', cat: ['Hosting', 'Hosting'], why: ['Push to GitHub and your site is live in minutes.', 'Push til GitHub, og siden er live på minutter.'] },
  { name: 'Lovable', url: 'https://lovable.dev', cat: ['AI app builder', 'KI-appbygger'], why: ['Turns a prompt into a working React app to start from.', 'Gjør en prompt om til en fungerende React-app å bygge videre på.'] },
  { name: 'HubSpot', url: 'https://www.hubspot.com', cat: ['CRM & email', 'CRM og e-post'], why: ['Contacts, email and pipelines in one place, with a free start.', 'Kontakter, e-post og salgsløp på ett sted, gratis å starte.'] },
  { name: 'Zapier', url: 'https://zapier.com', cat: ['Automation', 'Automatisering'], why: ['Connects your apps so leads and orders move on their own.', 'Kobler appene dine så leads og ordre flyter av seg selv.'] },
  { name: 'Notion', url: 'https://www.notion.so', cat: ['Planning', 'Planlegging'], why: ['My project hub for content calendars, roadmaps and notes.', 'Prosjekthuben min for innholdskalender, veikart og notater.'] },
  { name: 'Canva', url: 'https://www.canva.com', cat: ['Design', 'Design'], why: ['Quick, on-brand graphics for social posts and ads.', 'Raske grafikker i riktig stil for sosiale medier og annonser.'] },
];

export interface Role {
  title: Bi;
  org: Bi;
  period: string;
  points: Bi[];
}

export const career: Role[] = [
  {
    title: ['Full-Stack Developer, Marketer & Digital Consultant', 'Fullstack-utvikler, markedsfører og digital rådgiver'],
    org: ['Self-employed · Livera Labs Inc.', 'Selvstendig · Livera Labs Inc.'],
    period: '2019 –',
    points: [
      ['Design, build and launch web apps, AI tools and online stores for my own products and for clients.', 'Designer, bygger og lanserer nettapper, KI-verktøy og nettbutikker for egne produkter og for kunder.'],
      ['Lead AI strategies: automation, AI assistants and personalised user experiences.', 'Leder KI-strategier: automatisering, KI-assistenter og personlige brukeropplevelser.'],
      ['Set up marketing automation, CRM and performance dashboards alongside brand and content systems.', 'Setter opp markedsautomatisering, CRM og resultatdashbord sammen med merkevare- og innholdssystemer.'],
    ],
  },
  {
    title: ['Principal Advisor, Brand & Communications', 'Principal Advisor, merkevare og kommunikasjon'],
    org: ['Mining company · $3.8M annual budget', 'Gruveselskap · årlig budsjett på 3,8 mill. dollar'],
    period: '2021 – 2022',
    points: [
      ['Led the corporate brand programme: website with investors module, video, photography and signage.', 'Ledet merkevareprogrammet: nettside med investormodul, video, foto og skilting.'],
      ['Created the first digital sustainability report, improving transparency metrics by 60%.', 'Laget den første digitale bærekraftsrapporten, med 60 % bedre åpenhetsmålinger.'],
      ['Built a digital-first onboarding and wellness programme linked to a 45% improvement in retention.', 'Bygget et digitalt introduksjons- og helseprogram knyttet til 45 % bedre tilbakeholdelse.'],
      ['Delivered a 15% budget efficiency gain and supported planning for a $40M expansion.', 'Oppnådde 15 % bedre budsjetteffektivitet og støttet planleggingen av en utvidelse på 40 mill. dollar.'],
    ],
  },
  {
    title: ['Business Development Manager', 'Forretningsutvikler'],
    org: ['Senior living property group', 'Eiendomsselskap innen seniorboliger'],
    period: '2014 – 2019',
    points: [
      ['Led a website redesign bringing every property together, increasing web traffic by 140%.', 'Ledet en ny nettside som samlet alle eiendommene, med 140 % mer nettrafikk.'],
      ['Designed and ran integrated campaigns that increased lead generation by 55%.', 'Planla og gjennomførte integrerte kampanjer som ga 55 % flere leads.'],
      ['Led digital innovation across multiple properties.', 'Ledet digital innovasjon på tvers av flere eiendommer.'],
    ],
  },
  {
    title: ['eCommerce Manager', 'Netthandelssjef'],
    org: ['Major tourism destination', 'Stort reisemål'],
    period: '2007 – 2014',
    points: [
      ['Managed the eCommerce platform and online revenue strategy.', 'Ansvarlig for netthandelsplattformen og strategien for inntekter på nett.'],
      ['Led digital transformation and marketing campaigns that drove visits and online revenue.', 'Ledet digital omstilling og markedsføringskampanjer som økte besøk og inntekter på nett.'],
      ['Grew the business with partners such as Expedia through digital and onsite campaigns.', 'Økte salget sammen med partnere som Expedia gjennom digitale kampanjer og kampanjer på stedet.'],
    ],
  },
];

export const skills: { group: Bi; items: string }[] = [
  { group: ['Core stack: PERN', 'Kjernestack: PERN'], items: 'PostgreSQL · Express · React · Node' },
  { group: ['Development', 'Utvikling'], items: 'JavaScript · TypeScript · Java · Python · Spring Boot · REST APIs · Supabase · MongoDB · MySQL · Three.js · Git/GitHub · JUnit · Postman' },
  { group: ['Cloud & DevOps', 'Sky og DevOps'], items: 'AWS (solution architecture) · Docker · Kubernetes · GitHub Actions · Jenkins · Netlify · Render' },
  { group: ['eCommerce', 'Netthandel'], items: 'Shopify · Shopify Plus · BigCommerce · Squarespace · WooCommerce · WordPress · Webflow · Wix' },
  { group: ['Marketing technology', 'Markedsteknologi'], items: 'Google Marketing Platform · Google Ads · Meta Business Suite · LinkedIn Campaign Manager · SEMrush · Moz Pro · HubSpot · Mailchimp · Constant Contact · Hootsuite · Sprout Social · Meltwater' },
  { group: ['Analytics & data', 'Analyse og data'], items: 'Google Analytics 4 · Power BI · Tableau · Hotjar · A/B testing · Matplotlib · Seaborn' },
  { group: ['AI & content', 'KI og innhold'], items: 'Claude · ChatGPT · GitHub Copilot · Lovable · Bolt · Replit · Midjourney · DALL-E · Runway · Synthesia · Adobe Creative Suite · Canva · Figma' },
  { group: ['Business systems', 'Forretningssystemer'], items: 'Salesforce · HubSpot · Microsoft Dynamics · Ellipse ERP · Notion · Zapier' },
];

export const highlights: Bi[] = [
  ['Overall Excellence Award, Full Stack Software Development (Keyin College)', 'Pris for beste helhetlige prestasjon, fullstack-utvikling (Keyin College)'],
  ['Find Your Future in Tech Scholarship (TechNL)', 'Stipendet Find Your Future in Tech (TechNL)'],
  ['Digital Transformation Certificate (University of Waterloo)', 'Sertifikat i digital omstilling (University of Waterloo)'],
  ['AWS Academy: Cloud Architecting, Cloud Developing, Cloud Foundations', 'AWS Academy: Cloud Architecting, Cloud Developing, Cloud Foundations'],
  ['ICTC-CTIC Level 2 DevOps Specialist · DevOps on AWS Specialization', 'ICTC-CTIC DevOps Specialist nivå 2 · DevOps on AWS Specialization'],
  ['Certified Psychologically Safe Leader (University of New Brunswick)', 'Sertifisert psykologisk trygg leder (University of New Brunswick)'],
  ['Mental Health First Aider (Mental Health Commission of Canada)', 'Førstehjelp for psykisk helse (Mental Health Commission of Canada)'],
];
