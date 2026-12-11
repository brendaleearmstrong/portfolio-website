import { createContext, ReactNode, useContext, useEffect, useState } from 'react';

export type Lang = 'en' | 'no';

// English text is the key. Anything missing here simply stays in English.
const no: Record<string, string> = {
  // Menu, footer, shared
  'My work': 'Mitt arbeid',
  'Hire me': 'Ansett meg',
  'Work with me': 'Jobb med meg',
  'Guides & blog': 'Guider og blogg',
  'About me': 'Om meg',
  'Say hi!': 'Si hei!',
  'Open menu': 'Åpne meny',
  'Close menu': 'Lukk meny',
  'Skip to content': 'Hopp til innhold',
  'Digital Architect. Part marketer, part developer, happiest when an idea turns into something people actually use. Based in Norway, working with teams anywhere.':
    'Digital arkitekt. Delvis markedsfører, delvis utvikler, og aller lykkeligst når en idé blir til noe folk faktisk bruker. Bor i Norge, jobber med team over hele verden.',
  'Hire me!': 'Ansett meg!',
  'Start a project': 'Start et prosjekt',
  'Ready when you are': 'Klar når du er',
  "Let's build something that": 'La oss lage noe som',
  'works.': 'virker.',
  'Hiring for a role or dreaming up a project? Send me a note. I reply within a day, and I love a good brief.':
    'Skal du ansette, eller drømmer du om et prosjekt? Send meg en melding. Jeg svarer innen en dag, og jeg elsker en god brief.',
  'Stack:': 'Teknologi:',

  // Home
  "Hi! I'm Brenda,": 'Hei! Jeg er Brenda,',
  'a Digital Architect.': 'digital arkitekt.',
  'I turn ideas into digital products that': 'Jeg gjør ideer om til digitale produkter som',
  launch: 'lanseres',
  and: 'og',
  'sell.': 'selger.',
  'Part marketer, part full-stack developer, fully hooked on making things work. After 20+ years in digital, I can take your idea from the whiteboard to the checkout, and write the code in between.':
    'Delvis markedsfører, delvis fullstack-utvikler, og helt hektet på å få ting til å virke. Etter over 20 år i digital bransje kan jeg ta ideen din fra tavla til kassen, og skrive koden i mellom.',
  'Open to full-time roles and fun projects · Remote, or from my corner of Norway':
    'Åpen for faste stillinger og morsomme prosjekter · Fjernarbeid, eller fra mitt hjørne av Norge',
  'web traffic after I rebuilt a multi-site company website': 'mer nettrafikk etter at jeg bygde om et selskaps nettsted for flere lokasjoner',
  'more leads from integrated campaigns I designed and ran': 'flere leads fra integrerte kampanjer jeg planla og kjørte',
  'annual brand and communications budget I led': 'årlig budsjett for merkevare og kommunikasjon som jeg ledet',
  '20+ yrs': '20+ år',
  'in digital, from e-commerce manager to full-stack developer': 'i digital bransje, fra e-handelssjef til fullstack-utvikler',
  'Choose your path': 'Velg din vei',
  'Hiring?': 'Skal du ansette?',
  "Roles I'd thrive in, the results I've delivered, and what people say about me.": 'Roller jeg trives i, resultatene jeg har levert, og hva folk sier om meg.',
  'Got a project?': 'Har du et prosjekt?',
  "Tell me what you're building. I'll bring strategy, design and code.": 'Fortell meg hva du bygger. Jeg tar med strategi, design og kode.',
  'Just curious?': 'Bare nysgjerrig?',
  'See my work': 'Se arbeidet mitt',
  "Apps, brands and online shops I've built, a few still in the oven.": 'Apper, merkevarer og nettbutikker jeg har laget, noen fortsatt i ovnen.',
  'Results': 'Resultater',
  "Things I've made": 'Ting jeg har laget',
  'See all work': 'Se alt arbeid',
  'Featured case study': 'Utvalgt case',
  'Role': 'Rolle',
  'Stack': 'Teknologi',
  'Model': 'Modell',
  'Founder, product lead, developer': 'Gründer, produktleder, utvikler',
  'Freemium, app-store billing': 'Freemium, betaling via appbutikkene',
  'Read the case study': 'Les caset',
  'View': 'Se',
  'How I can help': 'Slik kan jeg hjelpe',
  'Hire me full-time, or bring me in for a project. Either way, you get one person who speaks both marketing and code.':
    'Ansett meg fast, eller hent meg inn til et prosjekt. Uansett får du én person som snakker både markedsføring og kode.',
  'See the work': 'Se arbeidet',
  'Ask me about it': 'Spør meg om det',
  'See how we could work together': 'Se hvordan vi kan jobbe sammen',
  "Where I've rolled up my sleeves": 'Der jeg har brettet opp ermene',
  'Tourism & attractions': 'Turisme og attraksjoner',
  'Mining & natural resources': 'Gruvedrift og naturressurser',
  'Senior living': 'Seniorboliger',
  'Economic development': 'Næringsutvikling',
  'Tech start-ups': 'Teknologi-startups',
  'Read more kind words': 'Les flere hyggelige ord',
  'Notes from the build': 'Notater fra verkstedet',
  'Fresh from the blog': 'Ferskt fra bloggen',
  'All posts': 'Alle innlegg',
  'Free to download': 'Gratis å laste ned',
  'My eBooks & Guides': 'Mine e-bøker og guider',
  'Practical, no-jargon playbooks on vibe coding, AI and going digital. Free, because good ideas should travel.':
    'Praktiske guider uten fagsjargong om vibe coding, KI og digitalisering. Gratis, fordi gode ideer bør deles.',
  'Browse the guides': 'Se guidene',

  // Disciplines
  'Applied AI': 'Anvendt KI',
  'Brand & Creative Design': 'Merkevare og kreativt design',
  'Brand & Creative': 'Merkevare og kreativt',
  'Web Design & Development': 'Webdesign og utvikling',
  'Web Design & Dev': 'Webdesign og utvikling',
  'E-Commerce Development & Management': 'Utvikling og drift av e-handel',
  'E-Commerce': 'E-handel',
  'Product Management': 'Produktledelse',
  'Product': 'Produkt',
  'Project Management': 'Prosjektledelse',
  'Projects': 'Prosjekter',
  'AI model training and evaluation, AI assistants and chatbots, and automated workflows that save your team hours.':
    'Trening og evaluering av KI-modeller, KI-assistenter og chatboter, og automatiserte arbeidsflyter som sparer teamet ditt for timer.',
  'Naming, identity, brand guidelines, video and campaign creative that hold together on every channel.':
    'Navn, identitet, merkevareprofil, video og kampanjemateriell som henger sammen i alle kanaler.',
  'Full-stack web apps designed, coded and deployed, with DevOps pipelines that keep releases fast and reliable.':
    'Fullstack-webapper som designes, kodes og settes i drift, med DevOps-løp som gjør lanseringer raske og trygge.',
  'Shopify, WordPress and Squarespace stores built, launched and run, from catalogue and channel partners to checkout.':
    'Nettbutikker i Shopify, WordPress og Squarespace som bygges, lanseres og driftes, fra sortiment og salgspartnere til kassen.',
  'Discovery, roadmaps, pricing and launch: turning an idea into a product people pay for.':
    'Innsikt, veikart, prising og lansering: fra idé til et produkt folk betaler for.',
  'Briefing and directing agencies, managing budgets and stakeholders, and delivering digital projects on time.':
    'Brief og styring av byråer, budsjetter og interessenter, og digitale prosjekter levert i tide.',
  'For teams adopting AI, and AI companies training models': 'For team som tar i bruk KI, og KI-selskaper som trener modeller',
  'For new products, start-ups and rebrands': 'For nye produkter, startups og nye merkevareprofiler',
  'For companies that need it built properly': 'For selskaper som vil ha det bygget skikkelig',
  'For brands and destinations selling online': 'For merkevarer og reisemål som selger på nett',
  'For founders and product teams': 'For gründere og produktteam',
  'For corporate and multi-agency projects': 'For store prosjekter med flere byråer',

  // Work
  "Things I've made (and a few still in the oven).": 'Ting jeg har laget (og noen som fortsatt står i ovnen).',
  'Apps, brands and online shops, grouped by what I do. Most use a bit of everything, so each one lives where it shines brightest.':
    'Apper, merkevarer og nettbutikker, sortert etter hva jeg gjør. De fleste bruker litt av alt, så hvert prosjekt står der det skinner mest.',
  'Jump to a discipline': 'Gå til et fagområde',
  'I can do this for you': 'Dette kan jeg gjøre for deg',

  // Project detail
  'All work': 'Alt arbeid',
  'Project overview': 'Om prosjektet',
  'Tech stack': 'Teknologi',
  'More screens': 'Flere skjermbilder',
  'My role': 'Min rolle',
  'Client': 'Kunde',
  'When': 'Når',
  'Status': 'Status',
  'Skills': 'Ferdigheter',
  'Partners': 'Partnere',
  'Related work': 'Relatert arbeid',
  'In development': 'Under utvikling',
  'In progress': 'Pågår',
  'Ongoing': 'Løpende',
  'Coming soon': 'Kommer snart',
  'Live': 'Lansert',
  'Built': 'Ferdig bygget',
  'Capstone': 'Avsluttende prosjekt',
  'Final sprint': 'Siste sprint',
  'Delivered': 'Levert',

  // Projects
  "Tick what's in your fridge, get a recipe back": 'Kryss av det du har i kjøleskapet, og få en oppskrift tilbake',
  'A food-laboratory app I own end to end: product strategy, brand, UX and the full-stack build. Cook any of thousands of dishes scaled to your table, turn leftovers into the next meal, invent new recipes by saying how they should taste, pair wine, and keep a notebook of what worked. Every ingredient, dish and wine was written for the project, with no paid APIs or downloaded datasets. It is designed for the App Store and Google Play, with a free tier and paid extras, email and Google sign-in, and an in-app helper built on the app\'s own engine. A bilingual English/Norwegian spin-off, Foodchemy Kids, brings the same engine to cooks aged 8 to 14, with 949 dishes in three skill levels, a step-by-step cook mode, adult-help flags on heat, knife and blender steps, and a laboratory for inventing recipes.':
    'En matlaboratorie-app jeg eier fra start til slutt: produktstrategi, merkevare, UX og hele den tekniske løsningen. Lag hvilken som helst av tusenvis av retter tilpasset bordet ditt, gjør rester om til neste måltid, finn opp nye oppskrifter ved å si hvordan de skal smake, finn riktig vin og før notater over det som fungerte. Hver ingrediens, rett og vin er skrevet for prosjektet, uten betalte API-er eller nedlastede datasett. Appen er laget for App Store og Google Play, med gratisversjon og betalte tillegg, innlogging med e-post og Google, og en hjelper bygget på appens egen motor. Den tospråklige søsterappen Foodchemy Kids gir unge kokker fra 8 til 14 år samme motor, med 949 retter på tre nivåer, steg-for-steg-matlaging, varsler når en voksen bør hjelpe med varme, kniv og blender, og et laboratorium for å finne opp oppskrifter.',
  'Founder and product lead: product, brand, design and development': 'Gründer og produktleder: produkt, merkevare, design og utvikling',
  '2,975 dishes from 98 cuisines': '2 975 retter fra 98 kjøkken',
  '1,781 ingredients on 87 shelves': '1 781 ingredienser på 87 hyller',
  '2,095 known flavour pairings': '2 095 kjente smakskombinasjoner',
  '10 measuring systems, incl. Norway and Canada': '10 målesystemer, blant annet Norge og Canada',

  "An AI agent that answers candidates' questions, powered by Zapier and Notion": 'En KI-agent som svarer på kandidatenes spørsmål, drevet av Zapier og Notion',
  "Ask Scout is the AI agent on AISubjectMatterExperts.com. Candidates ask it about roles, platforms, pay and how the work goes, and it answers from a knowledge base and jobs board kept in Notion. A Zapier integration connects the agent to that Notion content, so when I update a page in Notion, Scout's answers update too, with no code changes.":
    'Ask Scout er KI-agenten på AISubjectMatterExperts.com. Kandidater spør om roller, plattformer, lønn og hvordan arbeidet foregår, og Scout svarer ut fra en kunnskapsbase og en stillingsoversikt i Notion. En Zapier-integrasjon kobler agenten til innholdet i Notion, så når jeg oppdaterer en side der, oppdateres svarene til Scout også, uten kodeendringer.',
  'Designer and builder: agent, knowledge base and integration': 'Designer og utvikler: agent, kunnskapsbase og integrasjon',

  'A recruitment platform matching subject matter experts with vetted remote AI work': 'En rekrutteringsplattform som kobler fageksperter med kvalitetssikret KI-arbeid på fjernbasis',
  'A recruitment platform run by Livera Labs that connects subject matter experts with legitimate AI training and evaluation companies. Experts sign up by specialty and get matched to roles; companies get candidates who know what the work involves. I set the strategy, ethical standards and brand, wrote the content and built it as a code project on Supabase and Netlify, with HubSpot as the CRM and Ask Scout, an AI agent, to guide candidates.':
    'En rekrutteringsplattform drevet av Livera Labs som kobler fageksperter med seriøse selskaper innen KI-trening og -evaluering. Eksperter registrerer seg etter fagfelt og blir matchet med roller, og selskapene får kandidater som vet hva arbeidet innebærer. Jeg la strategien, de etiske retningslinjene og merkevaren, skrev innholdet og bygget løsningen på Supabase og Netlify, med HubSpot som CRM og KI-agenten Ask Scout til å veilede kandidatene.',
  'Founder: strategy, brand, content and development': 'Gründer: strategi, merkevare, innhold og utvikling',

  'A squishy-toy store, from slime logo to storefront': 'En nettbutikk for squishy-leker, fra slimete logo til butikkvindu',
  'A Shopify store selling squishy toys, with a rainbow-slime bubble-letter logo and a playful storefront built in Lovable and connected to Shopify.':
    'En Shopify-butikk som selger squishy-leker, med en logo i regnbueslim og boblebokstaver og en leken nettbutikk bygget i Lovable og koblet til Shopify.',
  'Founder: brand, store build and merchandising': 'Gründer: merkevare, butikkbygging og vareutvalg',

  'Brand kit and bilingual website for a podcast host and coach': 'Merkevarepakke og tospråklig nettsted for en podkastvert og coach',
  'A brand kit and a WordPress website revamp for Alexander Bendiksen, podcast host and performance coach. The site switches between Norwegian and English, brings every episode together and adds full analytics, while the brand kit sets out his voice, colours, type and how his names work together.':
    'En merkevarepakke og et fornyet WordPress-nettsted for Alexander Bendiksen, podkastvert og prestasjonscoach. Nettstedet veksler mellom norsk og engelsk, samler alle episodene og har full analyse, mens merkevarepakken beskriver stemmen hans, farger, skrift og hvordan navnene hans henger sammen.',
  'Brand and web designer': 'Merkevare- og webdesigner',

  'An online shop for all things koselig': 'En nettbutikk for alt som er koselig',
  'Lunehuset is a new online shop for all things koselig, the Norwegian art of feeling warm, safe and at home. I am building it from the ground up: brand, product catalogue, storefront and checkout.':
    'Lunehuset er en ny nettbutikk for alt som er koselig: kunsten å føle seg varm, trygg og hjemme. Jeg bygger den fra bunnen av: merkevare, produktkatalog, nettbutikk og kasse.',
  'Founder: brand and e-commerce build': 'Gründer: merkevare og bygging av nettbutikk',

  'E-commerce development and day-to-day store management': 'Utvikling av nettbutikk og daglig drift',
  'I develop and manage the Littles & Mamas online store: building and improving the storefront, and running the shop day to day, from products and listings to orders and performance.':
    'Jeg utvikler og driver nettbutikken til Littles & Mamas: bygger og forbedrer butikken og står for den daglige driften, fra produkter og oppføringer til ordrer og resultater.',
  'E-commerce developer and store manager': 'E-handelsutvikler og butikkansvarlig',

  'A new e-commerce brand, coming soon': 'En ny e-handelsmerkevare, kommer snart',
  'A new online store I am planning and building from scratch, from brand and catalogue to storefront and launch.':
    'En ny nettbutikk jeg planlegger og bygger fra bunnen av, fra merkevare og sortiment til butikk og lansering.',

  'AI-Powered Deck Building Hub': 'KI-drevet plattform for terrassebygging',
  'DeckWise is an AI-powered hub for building decks and structures with smart material estimates, project planning, and client management. Vibe Coded with Lovable, Bolt, Claude and Supabase. Features intelligent material calculators, automated cost estimation, project timeline planning, and comprehensive client management tools. Designed to streamline the entire deck construction workflow from initial planning to final build.':
    'DeckWise er en KI-drevet plattform for å bygge terrasser og konstruksjoner, med smarte materialberegninger, prosjektplanlegging og kundeoppfølging. Vibe-kodet med Lovable, Bolt, Claude og Supabase. Den har materialkalkulatorer, automatiske kostnadsoverslag, tidsplaner og verktøy for kundeoppfølging, og gjør hele byggeprosessen enklere, fra første plan til ferdig terrasse.',
  'Product and AI-assisted development': 'Produkt og KI-assistert utvikling',

  'Full-Stack Data Analytics Platform — Final Sprint Project': 'Fullstack-plattform for dataanalyse, avsluttende prosjekt',
  'Full Stack Software Development Final Semester Capstone Project showcasing comprehensive Backend/FrontEnd Development and DevOps capabilities. Features a Java Spring Boot backend with RESTful APIs, React frontend, and AWS cloud infrastructure. The platform combines multiple technical disciplines including data visualization, analytics, AI integration, and intuitive UX/UI design. Created interactive dashboards that transform complex data into meaningful insights using modern development practices. Showcases expertise in enterprise-level architecture, cloud deployment, and scalable system design.':
    'Avsluttende prosjekt i fullstack-utdanningen, som viser backend, frontend og DevOps. Løsningen har en Java Spring Boot-backend med REST-API-er, React-frontend og skyinfrastruktur i AWS. Plattformen kombinerer datavisualisering, analyse, KI-integrasjon og brukervennlig design, med interaktive dashbord som gjør komplekse data om til innsikt. Den viser kompetanse i arkitektur for større virksomheter, skydrift og skalerbare systemer.',
  'Full-stack developer and DevOps (capstone)': 'Fullstack-utvikler og DevOps (avsluttende prosjekt)',

  'A family chore-and-rewards app, co-designed with kids': 'En app for husarbeid og belønninger for familier, utviklet sammen med barn',
  'A gamified chore-and-rewards web app for families. Parents create tasks and rewards; kids complete tasks to earn sprinkles, level up and redeem rewards. The whole experience is themed around sweets, with bright colours, playful animation and sound effects, and it was designed and tested with the children who use it.':
    'En spillifisert webapp for husarbeid og belønninger i familien. Foreldre lager oppgaver og belønninger, og barna fullfører oppgaver for å samle «sprinkles», gå opp i nivå og løse inn premier. Alt har et søtsakstema med sterke farger, leken animasjon og lydeffekter, og appen er utviklet og testet sammen med barna som bruker den.',
  'Product lead and developer': 'Produktleder og utvikler',

  'Wine Collection Management Application': 'App for å holde orden på vinsamlingen',
  'Full-stack wine collection management application featuring inventory tracking, tasting notes, pairing recommendations, and collection analytics. Built with modern web technologies and responsive design principles. Implements user authentication, image upload capabilities, advanced search and filtering, and data visualization for collection insights. Demonstrates proficiency in database design, RESTful API development, and front-end state management.':
    'En fullstack-app for vinsamlingen med lageroversikt, smaksnotater, forslag til mat og vin og analyse av samlingen. Bygget med moderne webteknologi og responsivt design, med innlogging, bildeopplasting, avansert søk og filtrering, og visualisering av samlingen. Viser kompetanse i databasedesign, REST-API-utvikling og tilstandshåndtering i frontend.',
  'Full-stack developer': 'Fullstack-utvikler',

  'An offline incubator tracker for backyard poultry keepers': 'En rugemaskin-logg for hobbyfjørfeholdere, som virker uten nett',
  'A desktop app that follows eggs from setting to hatch: batches, hatch dates, daily temperature, humidity and turning, candling notes and hatch results. It covers chickens, ducks, quail, turkeys, peafowl and more, with breeds managed by an admin and separate admin and general user accounts. It runs fully offline, with no external services.':
    'Et skrivebordsprogram som følger eggene fra innlegging til klekking: kull, klekkedatoer, daglig temperatur, fuktighet og vending, lysningsnotater og klekkeresultater. Det dekker høns, ender, vaktler, kalkuner, påfugler og mer, med raser som styres av en administrator og egne kontoer for administratorer og vanlige brukere. Alt virker uten nett og uten eksterne tjenester.',
  'Product and development': 'Produkt og utvikling',

  'Your money, summed up: a currency converter, calculator and tip splitter': 'Pengene dine, oppsummert: valutakalkulator, kalkulator og tipsdeler',
  'A pocket money app for people who live between currencies. SumSum converts between euros, Canadian dollars, Norwegian kroner and US dollars at live exchange rates, and adds a calculator, a tip splitter and a saved history. It also works offline.':
    'En lommeapp for deg som lever mellom flere valutaer. SumSum regner om mellom euro, kanadiske dollar, norske kroner og amerikanske dollar etter dagens kurs, og har kalkulator, tipsdeler og lagret historikk. Den virker også uten nett.',
  'Founder: product, design and development': 'Gründer: produkt, design og utvikling',
  'Platform to be confirmed': 'Plattform bekreftes senere',

  // Hire me
  'Need someone who can plan it, build it and sell it? Hi.': 'Trenger du noen som kan planlegge, bygge og selge det? Hei.',
  "I'm looking for a full-time team where marketing, product and engineering sit at the same table. I'll bring the strategy, the code and the good energy. Remote, or from Norway.":
    'Jeg ser etter et fast team der markedsføring, produkt og utvikling sitter ved samme bord. Jeg tar med strategien, koden og det gode humøret. Fjernarbeid, eller fra Norge.',
  'Download my CV': 'Last ned CV-en min',
  "Roles I'd thrive in": 'Roller jeg trives i',
  'Digital Product Manager': 'Digital produktleder',
  'E-commerce Manager': 'E-handelssjef',
  'Full-Stack Developer': 'Fullstack-utvikler',
  'Digital Marketing / Growth Lead': 'Leder for digital markedsføring og vekst',
  'AI Operations & Automation': 'KI-drift og automatisering',
  'Digital Project Manager': 'Digital prosjektleder',
  'web traffic after a multi-site website rebuild': 'mer nettrafikk etter ombygging av et nettsted for flere lokasjoner',
  'more leads from integrated campaigns': 'flere leads fra integrerte kampanjer',
  'annual brand and communications budget led': 'årlig budsjett for merkevare og kommunikasjon som jeg ledet',
  'better retention from a digital-first onboarding programme': 'bedre at ansatte blir værende, takket være et heldigitalt onboardingprogram',
  'What I bring': 'Hva jeg tar med',
  'Six skills, one hire (great value!)': 'Seks ferdigheter, én ansettelse (god handel!)',
  'Experience': 'Erfaring',
  '20+ years in digital': 'Over 20 år i digital bransje',
  'Education': 'Utdanning',
  'Diplomas & certificates': 'Diplomer og sertifikater',
  'Certifications': 'Sertifiseringer',
  'and counting': 'og flere kommer',
  'Recommendations': 'Anbefalinger',
  'Kind words': 'Hyggelige ord',

  // Work with me
  "Got an idea? Let's make it real.": 'Har du en idé? La oss gjøre den virkelig.',
  'Most projects stall in the hand-offs: strategy to design, design to code, code to launch. I do all of it, so nothing gets lost in between, and you only have one person to call.':
    'De fleste prosjekter stopper opp i overleveringene: fra strategi til design, fra design til kode, fra kode til lansering. Jeg gjør alt, så ingenting går tapt underveis, og du har bare én person å ringe.',
  'See': 'Se',
  'project': 'prosjekt',
  'projects': 'prosjekter',
  'Ways to work with me': 'Slik kan vi jobbe sammen',
  'Full-time, project or retainer': 'Fast stilling, prosjekt eller fast avtale',
  'Full-time': 'Fast stilling',
  'Hire me onto your team': 'Ansett meg i teamet ditt',
  'Product, digital, e-commerce and AI roles, where marketing and engineering need to work as one. Remote, or based in Norway.':
    'Roller innen produkt, digital, e-handel og KI, der markedsføring og utvikling må jobbe som ett. Fjernarbeid, eller fra Norge.',
  'Project': 'Prosjekt',
  'A defined piece of work': 'Et avgrenset oppdrag',
  'A build, a launch, a rebrand or an AI rollout, scoped with a clear outcome, timeline and price.':
    'En utvikling, en lansering, en ny merkevareprofil eller innføring av KI, med tydelig mål, tidsplan og pris.',
  'Retainer': 'Fast avtale',
  'Ongoing support': 'Løpende hjelp',
  'A set number of days each month for development, marketing or product work, so you have senior help on call.':
    'Et fast antall dager hver måned til utvikling, markedsføring eller produktarbeid, så du alltid har erfaren hjelp tilgjengelig.',
  'Ask about a retainer': 'Spør om fast avtale',
  'AI strategy and rollout': 'KI-strategi og innføring',
  'Assistants, chatbots and AI agents': 'Assistenter, chatboter og KI-agenter',
  'Workflow automation (Zapier, HubSpot, Notion)': 'Automatisering av arbeidsflyt (Zapier, HubSpot, Notion)',
  'AI model training and evaluation': 'Trening og evaluering av KI-modeller',
  'Naming and identity': 'Navn og identitet',
  'Brand guidelines and systems': 'Merkevareprofil og designsystemer',
  'Video, photography and signage': 'Video, foto og skilting',
  'Campaign and social creative': 'Kampanjer og innhold til sosiale medier',
  'Java Spring Boot and REST APIs': 'Java Spring Boot og REST-API-er',
  'Supabase, AWS and Netlify': 'Supabase, AWS og Netlify',
  'CI/CD with GitHub Actions': 'CI/CD med GitHub Actions',
  'Catalogue and inventory set-up': 'Oppsett av sortiment og lager',
  'Channel partners and marketplaces': 'Salgspartnere og markedsplasser',
  'Conversion optimisation and analytics': 'Konverteringsoptimalisering og analyse',
  'Discovery and user research': 'Innsikt og brukerundersøkelser',
  'Roadmaps and prioritisation': 'Veikart og prioritering',
  'Pricing and subscription models': 'Prising og abonnementsmodeller',
  'Launch on web and app stores': 'Lansering på nett og i appbutikker',
  'Agency briefing and management': 'Brief og styring av byråer',
  'Budgets up to $3.8M a year': 'Budsjetter på opptil 3,8 millioner dollar i året',
  'Stakeholder and executive reporting': 'Rapportering til ledelse og interessenter',
  'Funded and grant programmes': 'Prosjekter med offentlig støtte',

  // Guides & blog
  'Free reading, no jargon.': 'Gratis lesestoff, uten fagsjargong.',
  "What I've learned about AI, building products and growing online, written so you can actually use it.":
    'Det jeg har lært om KI, produktutvikling og vekst på nett, skrevet så du faktisk kan bruke det.',
  'eBooks & Guides': 'E-bøker og guider',
  'All guides': 'Alle guider',
  'Downloadable playbooks on digital transformation, vibe coding and AI training work. The first ones are coming soon.':
    'Guider du kan laste ned, om digitalisering, vibe coding og arbeid med KI-trening. De første kommer snart.',
  "See what's on the way": 'Se hva som kommer',
  'Blog': 'Blogg',
  'Playbooks from the work I actually do.': 'Oppskrifter fra arbeidet jeg faktisk gjør.',
  'Practical, plain-language guides on AI, building products and digital growth. Free to download.':
    'Praktiske guider på godt og enkelt språk om KI, produktutvikling og digital vekst. Gratis å laste ned.',
  'eBook': 'E-bok',
  'Guide': 'Guide',
  'Digital transformation for small businesses': 'Digitalisering for små bedrifter',
  'A step-by-step plan for using AI and modern tools to compete with bigger players.': 'En steg-for-steg-plan for å bruke KI og moderne verktøy til å konkurrere med de store.',
  'The vibe coding playbook': 'Håndboka i vibe coding',
  'From your first AI-built prototype to a production app with a real database and integrations.': 'Fra din første KI-bygde prototype til en app i drift med ekte database og integrasjoner.',
  'Getting started in AI training work': 'Kom i gang med arbeid innen KI-trening',
  'What the work involves, how platforms pay, and how to tell the good ones from the rest.': 'Hva arbeidet går ut på, hvordan plattformene betaler, og hvordan du skiller de gode fra resten.',
  "Get it when it's out": 'Få den når den kommer',
  "Can't wait? Start with the blog.": 'Klarer du ikke å vente? Begynn med bloggen.',
  'These guides grow out of my most-read posts.': 'Guidene bygger på de mest leste innleggene mine.',
  'Notes from the build.': 'Notater fra verkstedet.',
  "What I'm learning about AI, vibe coding and digital transformation, written for people who have to make it work.":
    'Det jeg lærer om KI, vibe coding og digitalisering, skrevet for deg som må få det til å virke.',
  'Read next': 'Les videre',
  'By Brenda Armstrong': 'Av Brenda Armstrong',
  'Blog posts are in English.': 'Blogginnleggene er på engelsk.',

  // About
  'Marketer by training. Developer by choice. Builder by nature.': 'Markedsfører av utdanning. Utvikler av eget valg. Skaper av natur.',
  "I've worked in digital since 2002. I've run e-commerce for a major tourist attraction, grown a company's web traffic by 140% and led a $3.8M brand and communications budget. Along the way I learned to build what I was selling, so I went back to school for full-stack development and DevOps.":
    'Jeg har jobbet digitalt siden 2002. Jeg har drevet e-handel for en stor turistattraksjon, økt et selskaps nettrafikk med 140 % og ledet et budsjett på 3,8 millioner dollar for merkevare og kommunikasjon. Underveis lærte jeg å bygge det jeg solgte, så jeg tok utdanning i fullstack-utvikling og DevOps.',
  "Today I run Livera Labs Inc., building e-commerce and lifestyle products, and I help train and evaluate AI models. I'm a Canadian living in Norway, and I work with teams anywhere in the world.":
    'I dag driver jeg Livera Labs Inc., som lager produkter innen e-handel og livsstil, og jeg er med på å trene og evaluere KI-modeller. Jeg er kanadier bosatt i Norge, og jobber med team over hele verden.',
  'Roles I fit, experience, certifications and recommendations.': 'Roller som passer meg, erfaring, sertifiseringer og anbefalinger.',
  'Services, and the ways to work with me.': 'Tjenester, og hvordan vi kan jobbe sammen.',
  'The products, brands and stores I build.': 'Produktene, merkevarene og butikkene jeg bygger.',

  // Contact
  "Let's chat. I'd love to hear from you.": 'La oss ta en prat. Jeg vil gjerne høre fra deg.',
  'Tell me about the role or the project, big or small. I reply within one working day, usually with a few ideas already.':
    'Fortell meg om stillingen eller prosjektet, stort eller lite. Jeg svarer innen én arbeidsdag, ofte med noen ideer allerede.',
  'Product, digital, e-commerce and AI roles. Remote or Norway.': 'Roller innen produkt, digital, e-handel og KI. Fjernarbeid eller i Norge.',
  'Bring me in for a project': 'Hent meg inn til et prosjekt',
  'Fixed-scope builds, launches and rebrands, or a monthly retainer.': 'Avgrensede utviklingsoppdrag, lanseringer og nye merkevareprofiler, eller en fast månedlig avtale.',
  'Send a message': 'Send en melding',
  "Thank you. Your message is on its way and I'll reply soon.": 'Takk! Meldingen din er på vei, og jeg svarer snart.',
  'Something went wrong. Please try again in a minute, or reach me on LinkedIn.': 'Noe gikk galt. Prøv igjen om litt, eller ta kontakt på LinkedIn.',
  'Your name': 'Navnet ditt',
  'Email': 'E-post',
  "What's it about?": 'Hva gjelder det?',
  'Choose one': 'Velg én',
  'Full-time role': 'Fast stilling',
  'New project': 'Nytt prosjekt',
  'Something else': 'Noe annet',
  'Message': 'Melding',
  'Tell me about the role or the project': 'Fortell meg om stillingen eller prosjektet',
  'Sending…': 'Sender …',

  // Skill tags
  'Product strategy': 'Produktstrategi',
  'Brand': 'Merkevare',
  'Recruitment platform': 'Rekrutteringsplattform',
  'AI agent': 'KI-agent',
  'Knowledge base': 'Kunnskapsbase',
  'Automation': 'Automatisering',
  'Logo design': 'Logodesign',
  'Retail brand': 'Butikkmerkevare',
  'Bilingual': 'Tospråklig',
  'Brand kit': 'Merkevarepakke',
  'Analytics': 'Analyse',
  'Store build': 'Bygging av nettbutikk',
  'Lifestyle retail': 'Livsstilshandel',
  'E-commerce development': 'Utvikling av e-handel',
  'Store management': 'Butikkdrift',
  'Merchandising': 'Vareutvalg',
  'Product design': 'Produktdesign',
  'User testing': 'Brukertesting',
  'Family tech': 'Teknologi for familier',
  'Desktop app': 'Skrivebordsprogram',
  'Role-based access': 'Rollebasert tilgang',
  'Offline-first': 'Virker uten nett',
  'Agriculture tech': 'Landbruksteknologi',
  'Live exchange rates': 'Dagens valutakurser',
  'Offline-ready': 'Virker uten nett',
  'Live exchange-rate API': 'API for dagens valutakurser',
  'Database design': 'Databasedesign',
  'Website chat embed': 'Chat innebygd på nettstedet',
  'Custom PHP theme': 'Eget PHP-tema',
  'Custom coaching plugin': 'Egen coaching-utvidelse',
  'RSS + YouTube sync': 'Synkronisering med RSS og YouTube',
  'Bilingual NO/EN': 'Tospråklig NO/EN',

  // Ask Scout
  'Example conversation with Ask Scout': 'Eksempel på en samtale med Ask Scout',
  "I'm a pharmacist. Is there AI work for me?": 'Jeg er farmasøyt. Finnes det KI-arbeid for meg?',
  "Yes! Pharmacology roles come up often. Here's what's open right now, and how the pay works.": 'Ja! Roller innen farmakologi dukker ofte opp. Her er det som er ledig nå, og hvordan betalingen fungerer.',
  'Answer drawn from the jobs board in Notion': 'Svaret er hentet fra stillingsoversikten i Notion',
  'Powered by': 'Drevet av',
  'Works out what they need': 'Finner ut hva de trenger',
  'Knowledge base and jobs board': 'Kunnskapsbase og stillingsoversikt',
  'How the agent works': 'Slik fungerer agenten',
  'What Scout can do': 'Dette kan Scout gjøre',
  'A candidate asks': 'En kandidat spør',
  'On AISubjectMatterExperts.com, an expert types a question in plain language, any time of day.': 'På AISubjectMatterExperts.com skriver en ekspert et spørsmål med egne ord, når som helst på døgnet.',
  'The agent reads it': 'Agenten leser spørsmålet',
  'A Zapier AI agent works out what they need: a role, a platform, pay, or how the work goes.': 'En KI-agent i Zapier finner ut hva de trenger: en rolle, en plattform, betaling eller hvordan arbeidet foregår.',
  'It checks Notion': 'Den sjekker Notion',
  'It searches the knowledge base and live jobs board I keep in Notion, so answers come from real, current content.': 'Den søker i kunnskapsbasen og den oppdaterte stillingsoversikten jeg har i Notion, så svarene bygger på ekte og ferskt innhold.',
  'It replies and points the way': 'Den svarer og viser vei',
  "Scout answers in a friendly voice and links to the right role or guide. When I update Notion, Scout's answers update too.": 'Scout svarer vennlig og lenker til riktig rolle eller guide. Når jeg oppdaterer Notion, oppdateres svarene til Scout også.',
  'Answers questions about roles, platforms, pay and onboarding': 'Svarer på spørsmål om roller, plattformer, betaling og oppstart',
  'Matches experts to open roles by specialty': 'Matcher eksperter med ledige roller etter fagfelt',
  'Links to the right page, guide or application': 'Lenker til riktig side, guide eller søknad',
  'Updates itself from Notion, with no code changes': 'Oppdaterer seg selv fra Notion, uten kodeendringer',
  'Hands over to a human when a question needs one': 'Sender videre til et menneske når et spørsmål krever det',
  'Zapier AI agent': 'KI-agent i Zapier',

  // Not found
  'That page has moved.': 'Den siden har flyttet.',
  'The site has a new layout. Everything is still here.': 'Nettstedet har fått ny utforming. Alt er fortsatt her.',
  'Go home': 'Til forsiden',
};

type Ctx = { lang: Lang; setLang: (l: Lang) => void; tr: (s: string) => string };
const LangContext = createContext<Ctx>({ lang: 'en', setLang: () => {}, tr: (s) => s });

function initial(): Lang {
  try {
    const saved = localStorage.getItem('lang');
    if (saved === 'en' || saved === 'no') return saved;
  } catch {
    /* storage unavailable */
  }
  return 'en';
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initial);
  useEffect(() => {
    document.documentElement.lang = lang === 'no' ? 'nb' : 'en';
  }, [lang]);
  const setLang = (l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem('lang', l);
    } catch {
      /* storage unavailable */
    }
  };
  const tr = (s: string) => (lang === 'no' ? no[s] ?? s : s);
  return <LangContext.Provider value={{ lang, setLang, tr }}>{children}</LangContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export const useLang = () => useContext(LangContext);

export function LangToggle({ className = '' }: { className?: string }) {
  const { lang, setLang } = useLang();
  return (
    <div role="group" aria-label="Language / Språk" className={`inline-flex rounded-full border border-white/40 p-0.5 text-[13px] font-bold ${className}`}>
      {(['en', 'no'] as Lang[]).map((l) => (
        <button
          key={l}
          type="button"
          aria-pressed={lang === l}
          onClick={() => setLang(l)}
          className={`min-h-[32px] min-w-[40px] rounded-full px-2.5 uppercase transition-colors ${lang === l ? 'bg-white text-ink' : 'text-white/85 hover:text-white'}`}
        >
          {l === 'en' ? 'EN' : 'NO'}
        </button>
      ))}
    </div>
  );
}
