import type { Bi } from '../i18n';

export type WorkCat = 'apps' | 'ai' | 'websites' | 'ecommerce' | 'brand';
export type WorkStatus = 'live' | 'brand' | 'demo';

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
  image: string;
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
