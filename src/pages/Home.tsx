import { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowRight, Award, Check } from 'lucide-react';
import { useLang } from '../i18n';
import { work, services, tools, highlights } from '../data/work';
import { articles, testimonials } from '../data/portfolio';
import WorkCard from '../components/WorkCard';
import Newsletter from '../components/Newsletter';
import ContactForm from '../components/ContactForm';
import { fmtDate } from '../lib/format';

const featuredIds = ['foodchemy', 'alexander-bendiksen', 'aisubjectmatterexperts', 'foodchemy-kids', 'happy-roost', 'sumsum'];

function Chapter({
  id,
  n,
  kicker,
  title,
  tone = 'white',
  last = false,
  children,
}: {
  id: string;
  n: string;
  kicker: string;
  title: string;
  tone?: 'white' | 'mist';
  last?: boolean;
  children: ReactNode;
}) {
  const { t } = useLang();
  return (
    <section id={id} className={`${tone === 'mist' ? 'bg-mist' : 'bg-white'} scroll-mt-16`}>
      <div className="wrap grid grid-cols-[44px_1fr] sm:grid-cols-[88px_1fr] lg:grid-cols-[140px_1fr]">
        <div className="relative flex flex-col items-start pt-16 lg:pt-24" aria-hidden="true">
          <span className="hidden sm:block font-mono text-xs text-muted uppercase tracking-wider">{t.ch}</span>
          <span className="text-3xl sm:text-5xl lg:text-6xl font-black text-berry leading-none mt-1">{n}</span>
          <span className={`absolute left-[10px] sm:left-[18px] top-[150px] lg:top-[190px] w-[2px] bg-berry/30 ${last ? 'h-24' : 'bottom-0'}`} />
        </div>
        <div className="min-w-0 py-16 lg:py-24 flex flex-col gap-10">
          <div className="flex flex-col gap-3 max-w-3xl">
            <span className="kicker">{kicker}</span>
            <h2 className="h2">{title}</h2>
          </div>
          {children}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const { t, pick, lang } = useLang();
  const featured = featuredIds.map((id) => work.find((w) => w.id === id)!).filter(Boolean);
  const [lead, ...rest] = articles;
  const quotes = testimonials.filter((q) => ['Neil Thornton', 'Jill Walker', 'Susan Morin'].includes(q.author));

  return (
    <>
      {/* Prologue */}
      <section className="bg-navy text-white">
        <div className="wrap pt-14 lg:pt-20 flex flex-col lg:flex-row gap-12 lg:items-end">
          <div className="lg:flex-[1.5] flex flex-col gap-6 pb-4 lg:pb-20">
            <p className="flex items-center gap-2.5 font-mono text-sm text-fog">
              <span aria-hidden="true" className="w-2.5 h-2.5 bg-[#3DDC97] inline-block" />
              {t.status}
            </p>
            <p className="text-2xl sm:text-3xl font-bold text-fog">{t.sHello}</p>
            <h1 className="text-5xl sm:text-6xl xl:text-[68px] font-black leading-[1.02]">
              {t.sHeroA}
              <br />
              <span className="text-berry-soft">{t.sHeroB}</span>
            </h1>
            <p className="text-lg sm:text-xl leading-relaxed text-fog max-w-[620px]">{t.sHeroSub}</p>
            <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2 text-[15px] text-white max-w-[640px]">
              {[t.proof1, t.proof2, t.proof3, t.proof4].map((p) => (
                <li key={p} className="flex gap-2.5 items-start">
                  <Check size={18} className="text-[#3DDC97] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap items-center gap-3">
              <Link to="/contact" className="btn-berry min-h-[54px] px-7">
                {t.ctaHire} <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <Link to="/work" className="btn-outline-light min-h-[54px] px-7">{t.ctaWork}</Link>
              <a href="#chapter-1" className="inline-flex items-center gap-2 font-bold px-2 min-h-[54px] hover:text-berry-soft">
                {t.sReadStory} <ArrowDown size={18} aria-hidden="true" />
              </a>
            </div>
          </div>
          <div className="lg:flex-1 relative pl-5 max-w-md w-full mx-auto lg:mx-0">
            <div aria-hidden="true" className="absolute left-0 top-5 right-5 bottom-0 bg-berry" />
            <img src="/brenda.png" alt={t.portraitAlt} className="relative w-full aspect-[4/5] object-cover object-top bg-fog" />
          </div>
        </div>
      </section>

      {/* 01 Where I started */}
      <Chapter id="chapter-1" n="01" kicker={t.c1Kicker} title={t.c1Title}>
        <p className="text-lg sm:text-xl leading-relaxed text-muted max-w-3xl">{t.c1Body}</p>
        <div className="grid grid-cols-2 lg:grid-cols-4 border-t border-l border-navy">
          {[
            [`7 ${t.yrs}`, t.stat4],
            ['+140%', t.stat3],
            ['+55%', lang === 'no' ? 'flere leads fra integrerte kampanjer' : 'more leads from integrated campaigns'],
            ['$3.8M', t.stat2],
          ].map(([n, l]) => (
            <div key={l} className="p-5 sm:p-6 border-r border-b border-navy flex flex-col gap-2">
              <span className="text-3xl sm:text-4xl font-black leading-none">{n}</span>
              <span className="text-sm sm:text-[15px] leading-snug text-muted">{l}</span>
            </div>
          ))}
        </div>
        <p className="text-3xl sm:text-4xl font-black text-berry leading-tight">{t.c1Turn}</p>
      </Chapter>

      {/* 02 The turn */}
      <Chapter id="chapter-2" n="02" kicker={t.c2Kicker} title={t.c2Title} tone="mist">
        <p className="text-lg sm:text-xl leading-relaxed text-muted max-w-3xl">{t.c2Body}</p>
        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-navy">
          {highlights.slice(0, 6).map((h) => (
            <li key={h[0]} className="p-5 bg-white border-r border-b border-navy flex gap-3 items-start">
              <Award size={20} className="text-berry shrink-0 mt-0.5" aria-hidden="true" />
              <span className="font-bold leading-snug text-[15px]">{pick(h)}</span>
            </li>
          ))}
        </ul>
        <div className="border border-navy bg-white p-5 sm:p-6 flex flex-col gap-2">
          <span className="kicker">{t.build}</span>
          <span className="text-lg leading-relaxed">
            <strong>PERN:</strong> PostgreSQL · Express · React · Node · <span className="text-muted">TypeScript · Supabase · Java Spring Boot · Python · Three.js · AWS · Docker · GitHub Actions</span>
          </span>
        </div>
        <Link to="/about#credentials" className="btn-outline self-start">
          {t.c2Cta} <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </Chapter>

      {/* 03 What I build now */}
      <Chapter id="chapter-3" n="03" kicker={t.c3Kicker} title={t.c3Title}>
        <p className="text-lg sm:text-xl leading-relaxed text-muted max-w-3xl">{t.c3Body}</p>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {featured.map((w) => (
            <WorkCard key={w.id} item={w} />
          ))}
        </div>
        <Link to="/work" className="btn-outline self-start">
          {t.workAll} <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </Chapter>

      {/* 04 What that means for you */}
      <Chapter id="services" n="04" kicker={t.c4Kicker} title={t.c4Title} tone="mist">
        <p className="text-lg sm:text-xl leading-relaxed text-muted max-w-3xl">{t.c4Body}</p>
        <div className="grid sm:grid-cols-2 border border-navy">
          <div className="p-7 bg-white border-b sm:border-b-0 sm:border-r border-navy flex flex-col gap-3">
            <h3 className="text-2xl font-extrabold">{t.devTitle}</h3>
            <p className="leading-relaxed text-muted">{t.devBody}</p>
          </div>
          <div className="p-7 bg-berry-blush flex flex-col gap-3">
            <h3 className="text-2xl font-extrabold">{t.mktTitle}</h3>
            <p className="leading-relaxed text-muted">{t.mktBody}</p>
          </div>
        </div>
        <div className="flex flex-col gap-4">
          <h3 className="text-2xl font-black">{t.servTitle}</h3>
          <div className="grid sm:grid-cols-2 xl:grid-cols-3 border-t border-l border-navy">
            {services.map((s, i) => (
              <div key={i} className="p-6 bg-white border-r border-b border-navy flex flex-col gap-3">
                <span className="text-4xl font-black text-berry leading-none">0{i + 1}</span>
                <h4 className="text-lg font-extrabold">{pick(s.title)}</h4>
                <p className="text-[15px] leading-relaxed text-muted">{pick(s.body)}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="grid sm:grid-cols-2 border-t border-l border-navy">
          {[
            [t.sell, 'Shopify · Shopify Plus · BigCommerce · Squarespace · WooCommerce · WordPress'],
            [t.market, 'SEO · Google & Meta ads · Email & CRM · HubSpot · Content · Analytics'],
          ].map(([label, items]) => (
            <div key={label} className="p-5 bg-white border-r border-b border-navy flex flex-col gap-2">
              <span className="kicker">{label}</span>
              <span className="leading-relaxed">{items}</span>
            </div>
          ))}
        </div>
      </Chapter>

      {/* 05 What I share */}
      <Chapter id="blog" n="05" kicker={t.c5Kicker} title={t.blogTitle}>
        <p className="text-lg sm:text-xl leading-relaxed text-muted max-w-3xl">{t.blogSub}</p>
        <div className="flex flex-col lg:flex-row gap-6">
          <Link to={`/blog/${lead.id}`} className="lg:flex-[1.4] bg-navy text-white flex flex-col group">
            <div className="relative aspect-[16/8] overflow-hidden bg-navy-2">
              <img src={lead.image} alt="" loading="lazy" className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity" />
              <span className="absolute left-4 top-4 bg-berry text-white text-xs font-bold px-2.5 py-1.5">{t.featured}</span>
            </div>
            <div className="p-7 flex flex-col gap-3">
              <span className="font-mono text-xs text-fog">{lead.category} · {lead.readTime} · {fmtDate(lead.date, lang)}</span>
              <span className="text-2xl sm:text-3xl font-extrabold leading-tight group-hover:text-berry-soft">{lead.title}</span>
              <span className="leading-relaxed text-fog">{lead.excerpt}</span>
            </div>
          </Link>
          <div className="lg:flex-1 flex flex-col border-t-2 border-navy">
            {rest.map((a) => (
              <Link key={a.id} to={`/blog/${a.id}`} className="py-5 border-b border-line flex flex-col gap-1.5 hover:text-berry">
                <span className="font-mono text-xs text-berry">{a.category} · {a.readTime}</span>
                <span className="text-xl font-bold leading-snug">{a.title}</span>
              </Link>
            ))}
            <Link to="/blog" className="pt-5 inline-flex items-center gap-2 font-bold text-berry">
              {t.blogAll} <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
        <Newsletter />
        <div id="tools" className="flex flex-col gap-4 scroll-mt-20">
          <h3 className="text-2xl font-black">{t.toolsTitle}</h3>
          <p className="leading-relaxed text-muted max-w-2xl">{t.toolsSub}</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-navy">
            {tools.map((x) => (
              <a key={x.name} href={x.url} target="_blank" rel="noopener sponsored" className="p-5 border-r border-b border-navy flex flex-col gap-1.5 hover:bg-berry-blush">
                <span className="font-mono text-xs text-muted">{pick(x.cat)}</span>
                <span className="text-lg font-extrabold">{x.name}</span>
                <span className="text-[15px] leading-relaxed text-muted">{pick(x.why)}</span>
              </a>
            ))}
          </div>
          <p className="text-sm leading-relaxed text-muted border-l-4 border-berry pl-4 max-w-3xl">{t.disclosure}</p>
        </div>
      </Chapter>

      {/* 06 What people say */}
      <Chapter id="about" n="06" kicker={t.c6Kicker} title={t.c6Title} tone="mist" last>
        <div className="grid gap-5 md:grid-cols-3">
          {quotes.map((q) => (
            <figure key={q.author} className="bg-white border border-navy p-6 flex flex-col gap-5">
              <blockquote className="text-[17px] leading-relaxed line-clamp-[9]">“{q.quote}”</blockquote>
              <figcaption className="mt-auto text-sm text-muted">
                <strong className="text-navy">{q.author}</strong> · {q.role}
              </figcaption>
            </figure>
          ))}
        </div>
        <Link to="/about" className="btn-outline self-start">
          {t.moreAbout} <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </Chapter>

      {/* 07 Next chapter */}
      <section id="contact" className="bg-berry text-white">
        <div className="wrap py-20 lg:py-24 flex flex-col lg:flex-row gap-12">
          <div className="lg:flex-1 flex flex-col gap-4">
            <span className="font-mono text-[13px] text-[#FBE3EE]">07 · {t.c7Kicker}</span>
            <h2 className="text-5xl sm:text-6xl font-black leading-none">{t.c7Title}</h2>
            <p className="text-lg leading-relaxed text-[#FBE3EE]">{t.contactSub}</p>
          </div>
          <div className="lg:flex-[1.4]">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
