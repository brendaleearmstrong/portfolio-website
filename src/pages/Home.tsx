import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLang } from '../i18n';
import { work, services, tools } from '../data/work';
import { articles, testimonials } from '../data/portfolio';
import WorkCard from '../components/WorkCard';
import Newsletter from '../components/Newsletter';
import ContactForm from '../components/ContactForm';
import { fmtDate } from '../lib/format';

const featuredIds = ['foodchemy', 'alexander-bendiksen', 'aisubjectmatterexperts', 'foodchemy-kids', 'happy-roost', 'squishopolis'];

export default function Home() {
  const { t, pick, lang } = useLang();
  const featured = featuredIds.map((id) => work.find((w) => w.id === id)!).filter(Boolean);
  const [lead, ...rest] = articles;
  const quotes = testimonials.filter((q) => ['Neil Thornton', 'Jill Walker', 'Susan Morin'].includes(q.author));

  return (
    <>
      {/* Hero */}
      <section className="bg-navy text-white">
        <div className="wrap pt-14 lg:pt-20 flex flex-col lg:flex-row gap-12 lg:items-end">
          <div className="lg:flex-[1.5] flex flex-col gap-7 pb-4 lg:pb-20">
            <p className="flex items-center gap-2.5 font-mono text-sm text-fog">
              <span aria-hidden="true" className="w-2.5 h-2.5 bg-[#3DDC97] inline-block" />
              {t.status}
            </p>
            <h1 className="text-5xl sm:text-6xl xl:text-[68px] font-black leading-[1.02]">
              {t.h1a}
              <br />
              <span className="text-berry-soft">{t.h1b}</span>
            </h1>
            <p className="text-lg sm:text-xl leading-relaxed text-fog max-w-[620px]">{t.heroSub}</p>
            <div className="flex flex-wrap items-center gap-3">
              <Link to="/work" className="btn-berry min-h-[54px] px-7">{t.ctaWork}</Link>
              <Link to="/contact" className="btn-outline-light min-h-[54px] px-7">{t.ctaHire}</Link>
              <Link to="/blog" className="inline-flex items-center gap-2 font-bold px-2 min-h-[54px] hover:text-berry-soft">
                {t.ctaBlog} <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </div>
          <div className="lg:flex-1 relative pl-5 max-w-md w-full mx-auto lg:mx-0">
            <div aria-hidden="true" className="absolute left-0 top-5 right-5 bottom-0 bg-berry" />
            <img src="/brenda.png" alt={t.portraitAlt} className="relative w-full aspect-[4/5] object-cover object-top bg-fog" />
          </div>
        </div>
      </section>

      {/* Toolkit */}
      <section aria-label="Toolkit" className="border-b border-line">
        <div className="wrap grid sm:grid-cols-2 lg:grid-cols-4">
          {[
            [t.build, 'PERN stack: PostgreSQL · Express · React · Node, plus TypeScript · Supabase · Java Spring Boot · Python · Three.js · AWS'],
            [t.sell, 'Shopify · Shopify Plus · BigCommerce · Squarespace · WooCommerce · WordPress'],
            [t.market, 'SEO · Google & Meta ads · Email & CRM · HubSpot · Content · Analytics'],
            [t.automate, 'AI agents · Claude · Zapier · Notion · Netlify · GitHub Actions'],
          ].map(([label, items], i) => (
            <div key={label} className={`py-7 sm:px-6 ${i % 2 === 0 ? 'sm:pl-0 lg:pl-6' : ''} ${i === 0 ? 'lg:pl-0' : ''} border-line ${i < 3 ? 'border-b lg:border-b-0' : ''} ${i === 2 ? 'sm:border-b-0' : ''} ${i % 2 === 0 ? 'sm:border-r' : 'lg:border-r'} ${i === 3 ? 'lg:border-r-0' : ''} flex flex-col gap-2`}>
              <span className="kicker">0{i + 1} / {label}</span>
              <span className="leading-relaxed">{items}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Why both */}
      <section className="wrap py-20 lg:py-24 flex flex-col lg:flex-row gap-10">
        <div className="lg:flex-1 flex flex-col gap-4">
          <span className="kicker">{t.whyKicker}</span>
          <h2 className="h2">{t.whyTitle}</h2>
        </div>
        <div className="lg:flex-[1.6] grid sm:grid-cols-2 border border-navy">
          <div className="p-8 border-b sm:border-b-0 sm:border-r border-navy flex flex-col gap-3">
            <h3 className="text-2xl font-extrabold">{t.devTitle}</h3>
            <p className="leading-relaxed text-muted">{t.devBody}</p>
          </div>
          <div className="p-8 bg-berry-blush flex flex-col gap-3">
            <h3 className="text-2xl font-extrabold">{t.mktTitle}</h3>
            <p className="leading-relaxed text-muted">{t.mktBody}</p>
          </div>
        </div>
      </section>

      {/* Work */}
      <section id="work" className="bg-mist border-y border-line">
        <div className="wrap py-20 lg:py-24 flex flex-col gap-10">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="flex flex-col gap-3 max-w-2xl">
              <span className="kicker">{t.workKicker}</span>
              <h2 className="h2">{t.workTitle}</h2>
              <p className="text-lg leading-relaxed text-muted">{t.workSub}</p>
            </div>
            <Link to="/work" className="btn-outline">{t.workAll} <ArrowRight size={18} aria-hidden="true" /></Link>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {featured.map((w) => (
              <WorkCard key={w.id} item={w} />
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="wrap py-20 lg:py-24 flex flex-col gap-10 scroll-mt-20">
        <div className="flex flex-col gap-3 max-w-2xl">
          <span className="kicker">{t.servKicker}</span>
          <h2 className="h2">{t.servTitle}</h2>
        </div>
        <div className="grid sm:grid-cols-2 xl:grid-cols-4 border-t border-l border-navy">
          {services.map((s, i) => (
            <div key={i} className="p-8 border-r border-b border-navy flex flex-col gap-3 min-h-[260px]">
              <span className="text-5xl font-black text-berry leading-none">0{i + 1}</span>
              <h3 className="text-xl font-extrabold">{pick(s.title)}</h3>
              <p className="text-[15px] leading-relaxed text-muted">{pick(s.body)}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Blog */}
      <section id="blog" className="bg-mist border-y border-line">
        <div className="wrap py-20 lg:py-24 flex flex-col gap-10">
          <div className="flex flex-col gap-3 max-w-2xl">
            <span className="kicker">{t.blogKicker}</span>
            <h2 className="h2">{t.blogTitle}</h2>
            <p className="text-lg leading-relaxed text-muted">{t.blogSub}</p>
          </div>
          <div className="flex flex-col lg:flex-row gap-6">
            <Link to={`/blog/${lead.id}`} className="lg:flex-[1.4] bg-navy text-white flex flex-col group">
              <div className="relative aspect-[16/8] overflow-hidden">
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
        </div>
      </section>

      {/* Tools */}
      <section id="tools" className="wrap py-20 lg:py-24 flex flex-col gap-10 scroll-mt-20">
        <div className="flex flex-col gap-3 max-w-2xl">
          <span className="kicker">{t.toolsKicker}</span>
          <h2 className="h2">{t.toolsTitle}</h2>
          <p className="text-lg leading-relaxed text-muted">{t.toolsSub}</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-navy">
          {tools.map((x) => (
            <a key={x.name} href={x.url} target="_blank" rel="noopener sponsored" className="p-6 border-r border-b border-navy flex flex-col gap-2 hover:bg-berry-blush">
              <span className="font-mono text-xs text-muted">{pick(x.cat)}</span>
              <span className="text-xl font-extrabold">{x.name}</span>
              <span className="text-[15px] leading-relaxed text-muted">{pick(x.why)}</span>
              <span className="mt-1 text-sm font-bold text-berry">{t.toolCta} →</span>
            </a>
          ))}
        </div>
        <p className="text-sm leading-relaxed text-muted border-l-4 border-berry pl-4 max-w-3xl">{t.disclosure}</p>
      </section>

      {/* About */}
      <section id="about" className="bg-navy text-white">
        <div className="wrap py-20 lg:py-24 flex flex-col gap-12">
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-14">
            <div className="lg:flex-1 flex flex-col gap-3">
              <span className="font-mono text-[13px] text-berry-soft">{t.aboutKicker}</span>
              <h2 className="h2">{t.aboutTitle}</h2>
            </div>
            <div className="lg:flex-[1.5] flex flex-col gap-4 text-lg leading-relaxed text-fog">
              <p>{t.about1}</p>
              <p>{t.about2}</p>
              <Link to="/about" className="inline-flex items-center gap-2 font-bold text-white hover:text-berry-soft">
                {t.moreAbout} <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-8 border-t border-navy-3 pt-8">
            {[
              ['20+', t.stat1],
              ['$3.8M', t.stat2],
              ['+140%', t.stat3],
              [`7 ${t.yrs}`, t.stat4],
            ].map(([n, l]) => (
              <div key={l} className="pr-6 flex flex-col gap-2">
                <span className="text-4xl sm:text-5xl font-black leading-none">{n}</span>
                <span className="text-[15px] leading-snug text-fog">{l}</span>
              </div>
            ))}
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {quotes.map((q) => (
              <figure key={q.author} className="border border-navy-3 p-7 flex flex-col gap-5">
                <blockquote className="text-lg leading-relaxed font-medium line-clamp-[8]">“{q.quote}”</blockquote>
                <figcaption className="mt-auto text-sm text-fog">
                  <strong className="text-white">{q.author}</strong> · {q.role}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="bg-berry text-white">
        <div className="wrap py-20 lg:py-24 flex flex-col lg:flex-row gap-12">
          <div className="lg:flex-1 flex flex-col gap-5">
            <h2 className="text-5xl sm:text-6xl font-black leading-none">{t.contactTitle}</h2>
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
