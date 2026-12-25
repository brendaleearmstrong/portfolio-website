import { Link } from 'react-router-dom';
import { useLang } from '../i18n';
import { ArrowRight } from 'lucide-react';
import { projects, disciplines, articles, publicTestimonials } from '../data/portfolio';
import { ProjectCover } from '../components/ProjectCard';
import HireCta from '../components/HireCta';

const proof = [
  { figure: '+140%', label: 'web traffic after I rebuilt a multi-site company website' },
  { figure: '+55%', label: 'more leads from integrated campaigns I designed and ran' },
  { figure: '$3.8M', label: 'annual brand and communications budget I led' },
  { figure: '20+ yrs', label: 'in digital, from e-commerce manager to full-stack developer' },
];

const industries = ['Tourism & attractions', 'Mining & natural resources', 'Senior living', 'Economic development', 'Tech start-ups'];

export default function Home() {
  const { tr } = useLang();
  const featured = projects.find((p) => p.id === 'foodchemy')!;
  const byDiscipline = disciplines
    .map((d) => ({ ...d, items: projects.filter((p) => p.disciplines[0] === d.id) }))
    .filter((d) => d.items.length > 0);

  return (
    <>
      <section className="relative overflow-hidden bg-[#EEEEEC]">
        <img
          src="/brenda-professional.png"
          alt="Brenda Armstrong"
          width="763"
          height="1155"
          className="pointer-events-none absolute bottom-0 right-[max(0px,calc((100vw-1280px)/2))] hidden h-full w-auto max-w-none object-cover lg:block"
          style={{ maskImage: 'linear-gradient(to right, transparent 0%, #000 22%, #000 82%, transparent 100%), linear-gradient(to bottom, transparent 0%, #000 7%)', WebkitMaskImage: 'linear-gradient(to right, transparent 0%, #000 22%, #000 82%, transparent 100%), linear-gradient(to bottom, transparent 0%, #000 7%)', maskComposite: 'intersect', WebkitMaskComposite: 'source-in' }}
        />
        <div className="wrap relative grid lg:grid-cols-[1.15fr_1fr]">
          <div className="flex min-w-0 flex-col gap-7 py-16 lg:py-28">
            <p className="text-[22px] font-semibold text-ink sm:text-2xl">{tr("Hi! I'm Brenda,")} <span className="text-berry">{tr("a Digital Architect.")}</span></p>
            <h1 className="h-display text-[44px] [text-wrap:balance] sm:text-[60px] lg:text-[68px] xl:text-[80px]">
              {tr("I turn ideas into digital products that")} <em className="font-medium italic text-berry">{tr("launch")}</em> {tr("and")} <em className="font-medium italic text-berry">{tr("sell.")}</em>
            </h1>
            <p className="max-w-xl text-xl leading-relaxed text-slate-body">
              {tr("Part marketer, part full-stack developer, fully hooked on making things work. After 20+ years in digital, I can take your idea from the whiteboard to the checkout, and write the code in between.")}
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/employers" className="btn-berry">{tr("Hire me!")}</Link>
              <Link to="/contact?type=project" className="btn-ghost">{tr("Start a project")}</Link>
            </div>
            <p className="flex items-center gap-2.5 text-[15px] text-slate-body">
              <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-[#2F9D6A]" />
              {tr("Open to full-time roles and fun projects · Remote, or from my corner of Norway")}
            </p>
          </div>
        </div>
        <img src="/brenda-professional.png" alt="" aria-hidden="true" className="mx-auto block w-full max-w-[420px] lg:hidden" />
      </section>

      <section aria-label={tr("Choose your path")} className="bg-ink text-white">
        <div className="wrap grid md:grid-cols-3">
          {[
            { to: '/employers', k: 'Hiring?', t: 'Hire me', d: "Roles I'd thrive in, the results I've delivered, and what people say about me." },
            { to: '/clients', k: 'Got a project?', t: 'Work with me', d: "Tell me what you're building. I'll bring strategy, design and code." },
            { to: '/work', k: 'Just curious?', t: 'See my work', d: "Apps, brands and online shops I've built, a few still in the oven." },
          ].map((p, i) => (
            <Link key={p.to} to={p.to} className={`group flex flex-col gap-2 py-10 text-white no-underline md:px-8 ${i === 0 ? 'md:pl-0' : 'border-t border-slate-rule md:border-l md:border-t-0'}`}>
              <span className="kicker text-berry-light">{tr(p.k)}</span>
              <span className="flex items-center gap-3 text-[28px] font-extrabold tracking-tight group-hover:underline">{tr(p.t)}<ArrowRight size={24} aria-hidden="true" /></span>
              <span className="text-slate-night">{tr(p.d)}</span>
            </Link>
          ))}
        </div>
      </section>

      <section aria-label={tr("Results")} className="border-b border-slate-line">
        <div className="wrap grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {proof.map((p, i) => (
            <div key={p.figure} className={`flex flex-col gap-1 py-8 sm:pr-6 ${i > 0 ? 'border-t border-slate-line sm:border-t-0' : ''} ${i % 2 === 1 ? 'sm:border-l sm:pl-6' : ''} ${i === 2 ? 'lg:border-l lg:pl-6' : ''}`}>
              <span className="text-[40px] font-extrabold leading-none tracking-tight text-ink">{tr(p.figure)}</span>
              <span className="text-[15px] text-slate-muted">{tr(p.label)}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap pt-24 lg:pt-28">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div className="flex flex-col gap-3.5">
            <p className="kicker text-berry">{tr("My work")}</p>
            <h2 className="h-section">{tr("Things I've made")}</h2>
          </div>
          <Link to="/work" className="inline-flex items-center gap-2 font-bold">{tr("See all work")} <ArrowRight size={18} aria-hidden="true" /></Link>
        </div>

        <Link to={`/work/${featured.id}`} className="group grid items-center gap-10 rounded-xl bg-mist p-6 text-ink no-underline md:p-10 lg:grid-cols-[1.4fr_1fr] lg:p-14">
          <div className="aspect-[16/11] overflow-hidden rounded-lg"><ProjectCover project={featured} /></div>
          <div className="flex flex-col gap-4">
            <p className="kicker text-berry">{tr('Featured case study')} · {tr(featured.status || '')}</p>
            <h3 className="text-[32px] font-extrabold leading-[1.02] tracking-tight md:text-[44px]">Foodchemy: {tr(featured.summary).charAt(0).toLowerCase() + tr(featured.summary).slice(1)}</h3>
            <p className="text-slate-body">{tr(featured.description).split('. ').slice(0, 2).join('. ')}.</p>
            <dl className="grid grid-cols-[90px_1fr] gap-x-4 gap-y-2 text-[15px]">
              <dt className="text-slate-soft">{tr("Role")}</dt><dd className="font-semibold">{tr("Founder, product lead, developer")}</dd>
              <dt className="text-slate-soft">{tr("Stack")}</dt><dd className="font-semibold">PERN · Supabase · Netlify</dd>
              <dt className="text-slate-soft">{tr("Model")}</dt><dd className="font-semibold">{tr("Freemium, app-store billing")}</dd>
            </dl>
            <span className="inline-flex items-center gap-2 font-bold group-hover:underline">{tr("Read the case study")} <ArrowRight size={18} aria-hidden="true" /></span>
          </div>
        </Link>

        <div className="mt-16 border-t-2 border-ink">
          {byDiscipline.map((d) => (
            <div key={d.id} className="grid items-baseline gap-x-10 gap-y-3 border-b border-slate-line py-7 md:grid-cols-[1fr_2fr_auto]">
              <Link to={`/work#${d.id}`} className="text-2xl font-extrabold tracking-tight text-ink no-underline hover:underline">{tr(d.label)}</Link>
              <ul className="flex flex-wrap gap-2">
                {d.items.map((p) => (
                  <li key={p.id}><Link to={`/work/${p.id}`} className="inline-flex min-h-[40px] items-center rounded-full border border-[#C9C6D0] px-4 text-[15px] font-semibold text-ink no-underline hover:border-ink">{p.title}</Link></li>
                ))}
              </ul>
              <Link to={`/work#${d.id}`} className="inline-flex items-center gap-1.5 text-sm font-bold">{tr("View")} <ArrowRight size={16} aria-hidden="true" /></Link>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-28 bg-mist py-24 lg:py-28">
        <div className="wrap">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
            <div className="flex flex-col gap-3.5">
              <p className="kicker text-berry">{tr("Work with me")}</p>
              <h2 className="h-section">{tr("How I can help")}</h2>
            </div>
            <p className="max-w-md text-slate-muted">{tr("Hire me full-time, or bring me in for a project. Either way, you get one person who speaks both marketing and code.")}</p>
          </div>
          <div className="border-t-2 border-ink">
            {disciplines.map((d, i) => (
              <Link key={d.id} to={projects.some((p) => p.disciplines.includes(d.id)) ? `/work?filter=${d.id}` : `/clients#${d.id}`} className="group grid items-baseline gap-x-10 gap-y-2 border-b border-slate-line py-7 text-ink no-underline md:grid-cols-[1.1fr_1.4fr_auto]">
                <span className="text-2xl font-extrabold tracking-tight md:text-[26px]"><span className="text-berry">{String(i + 1).padStart(2, '0')} </span>{tr(d.label)}</span>
                <span className="text-slate-body">{tr(d.description)}</span>
                <span className="inline-flex items-center gap-1.5 text-sm font-bold group-hover:underline">{projects.some((p) => p.disciplines.includes(d.id)) ? 'See the work' : 'Ask me about it'} <ArrowRight size={16} aria-hidden="true" /></span>
              </Link>
            ))}
          </div>
          <div className="mt-10"><Link to="/clients" className="btn-ghost">{tr("See how we could work together")}</Link></div>
        </div>
      </section>

      <section className="wrap py-24 lg:py-28">
        <p className="kicker mb-6 text-slate-soft">{tr("Where I've rolled up my sleeves")}</p>
        <ul className="flex flex-wrap gap-x-10 gap-y-3 text-2xl font-bold tracking-tight text-ink md:text-[28px]">
          {industries.map((e) => <li key={e}>{tr(e)}</li>)}
        </ul>
        <div className="mt-16 grid gap-10 md:grid-cols-3">
          {publicTestimonials.slice(0, 3).map((q) => (
            <figure key={q.author} className="flex flex-col gap-5 border-t-2 border-ink pt-6">
              <blockquote className="text-lg leading-relaxed text-slate-body">“{q.quote.length > 260 ? q.quote.slice(0, q.quote.lastIndexOf(' ', 250)) + '…' : q.quote}”</blockquote>
              <figcaption className="mt-auto text-[15px]"><span className="block font-bold text-ink">{q.author}</span><span className="text-slate-muted">{q.role}{q.company ? `, ${q.company}` : ''}</span></figcaption>
            </figure>
          ))}
        </div>
        <Link to="/employers#recommendations" className="mt-10 inline-flex items-center gap-2 font-bold">{tr("Read more kind words")} <ArrowRight size={18} aria-hidden="true" /></Link>
      </section>

      <section className="border-t border-slate-line">
        <div className="wrap flex flex-wrap gap-16 py-24 lg:py-28">
          <div className="flex min-w-0 flex-[999_1_520px] flex-col gap-7">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="flex flex-col gap-3.5"><p className="kicker text-berry">{tr("Notes from the build")}</p><h2 className="text-[34px] font-extrabold leading-none tracking-tight md:text-[48px]">{tr("Fresh from the blog")}</h2></div>
              <Link to="/blog" className="inline-flex items-center gap-2 font-bold">{tr("All posts")} <ArrowRight size={18} aria-hidden="true" /></Link>
            </div>
            <div className="grid gap-8 md:grid-cols-3">
              {articles.slice(0, 3).map((a) => (
                <Link key={a.id} to={`/blog/${a.id}`} className="group flex flex-col gap-3 text-ink no-underline">
                  <div className="aspect-[4/3] overflow-hidden rounded-lg bg-mist"><img src={a.image} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" /></div>
                  <span className="text-sm text-slate-muted">{a.category} · {a.readTime}</span>
                  <span className="text-xl font-bold leading-snug group-hover:underline">{a.title}</span>
                </Link>
              ))}
            </div>
          </div>
          <div className="flex flex-[1_1_300px] flex-col justify-between gap-6 rounded-xl bg-ink p-8 text-white">
            <div className="flex flex-col gap-3">
              <p className="kicker text-berry-light">{tr("Free to download")}</p>
              <h2 className="text-[34px] font-extrabold leading-none tracking-tight">{tr("My eBooks & Guides")}</h2>
              <p className="text-slate-night">{tr("Practical, no-jargon playbooks on vibe coding, AI and going digital. Free, because good ideas should travel.")}</p>
            </div>
            <Link to="/guides" className="btn-white self-start">{tr("Browse the guides")}</Link>
          </div>
        </div>
      </section>

      <HireCta />
    </>
  );
}
