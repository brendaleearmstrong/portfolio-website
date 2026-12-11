import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { projects, disciplines, articles } from '../data/portfolio';
import ProjectCard, { ProjectCover } from '../components/ProjectCard';
import HireCta from '../components/HireCta';

const proof = [
  { figure: '+140%', label: 'web traffic after I rebuilt KMK Capital’s website' },
  { figure: '+55%', label: 'more leads from my integrated campaigns at KMK Capital' },
  { figure: '$3.8M', label: 'annual brand and communications budget I ran at Tacora' },
  { figure: '20+ yrs', label: 'in digital, from e-commerce manager to full-stack developer' },
];

const quotes = [
  { quote: 'Brenda lead the effort and created a superior website and videos… She has great enthusiasm, drive, and a positive attitude to make sure the team and all contributors are successful.', author: 'Thomas Zwirz', role: 'Senior Project Manager, Tacora Resources' },
  { quote: 'Through her strategy and thoughtful creative implementation, we grew the Niagara Parks business on Expedia significantly through digital, onsite campaigns.', author: 'Tobias Berger', role: 'Senior Media Manager, Expedia' },
  { quote: 'A great strategic out of the box thinker when it comes to utilizing technology to give her the competitive advantage… Often surpassing revenue expectations.', author: 'Sam Khan', role: 'Senior Partner, iStorm New Media' },
];

const employers = ['Tacora Resources', 'KMK Capital', 'Niagara Parks Commission', 'Labrador West Chamber of Commerce', 'Livera Labs Inc.'];

export default function Home() {
  const featured = projects.find((p) => p.id === 'foodchemy')!;
  const selected = ['tacora-resources', 'kmk-capital', 'niagara-parks', 'ai-subject-matter-experts', 'misight-platform', 'nordicform']
    .map((id) => projects.find((p) => p.id === id)!)
    .filter(Boolean);

  return (
    <>
      <section className="overflow-hidden bg-ink text-white">
        <div className="wrap flex flex-wrap items-stretch gap-12 pt-10 lg:pt-14">
          <div className="flex min-w-0 flex-[999_1_520px] flex-col justify-center gap-7 pb-16 lg:pb-20">
            <p className="kicker text-berry-light">Digital Architect</p>
            <h1 className="h-display text-[46px] sm:text-[64px] lg:text-[88px]">
              I turn ideas into digital products that <em className="font-medium italic text-berry-light">launch</em> and <em className="font-medium italic text-berry-light">sell.</em>
            </h1>
            <p className="max-w-xl text-xl leading-relaxed text-slate-night">
              Strategy, brand, full-stack code, e-commerce and AI, joined up by one person. Full-stack developer, DevOps specialist and marketer with 20+ years in digital.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/contact?type=role" className="btn-berry">Hire me!</Link>
              <Link to="/contact?type=project" className="btn-ghost-light">Start a project</Link>
            </div>
            <p className="flex items-center gap-2.5 text-[15px] text-slate-night">
              <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-[#4CC38A]" />
              Open to full-time roles and projects · Remote or Norway
            </p>
          </div>
          <div className="relative flex-[1_1_340px] self-end lg:max-w-[460px]">
            <img src="/brenda-portrait.jpg" alt="Brenda Armstrong" className="block aspect-[4/5] w-full rounded-t-lg object-cover object-[55%_0%]" />
          </div>
        </div>
      </section>

      <section aria-label="Results" className="border-b border-slate-line">
        <div className="wrap grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {proof.map((p, i) => (
            <div key={p.figure} className={`flex flex-col gap-1 py-8 sm:pr-6 ${i > 0 ? 'border-t border-slate-line sm:border-t-0' : ''} ${i % 2 === 1 ? 'sm:border-l sm:pl-6' : ''} ${i === 2 ? 'lg:border-l lg:pl-6' : ''}`}>
              <span className="text-[40px] font-extrabold leading-none tracking-tight text-ink">{p.figure}</span>
              <span className="text-[15px] text-slate-muted">{p.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap pt-24 lg:pt-28">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div className="flex flex-col gap-3.5">
            <p className="kicker text-berry">My Work</p>
            <h2 className="h-section">Products I've built and led</h2>
          </div>
          <Link to="/work" className="inline-flex items-center gap-2 font-bold">See all work <ArrowRight size={18} aria-hidden="true" /></Link>
        </div>

        <Link to={`/work/${featured.id}`} className="group grid items-center gap-10 rounded-xl bg-mist p-6 text-ink no-underline md:p-10 lg:grid-cols-[1.4fr_1fr] lg:p-14">
          <div className="aspect-[16/11] overflow-hidden rounded-lg"><ProjectCover project={featured} /></div>
          <div className="flex flex-col gap-4">
            <p className="kicker text-berry">Featured case study · {featured.status}</p>
            <h3 className="text-[32px] font-extrabold leading-[1.02] tracking-tight md:text-[44px]">Foodchemy: {featured.summary.charAt(0).toLowerCase() + featured.summary.slice(1)}</h3>
            <p className="text-slate-body">{featured.description.split('. ').slice(0, 2).join('. ')}.</p>
            <dl className="grid grid-cols-[90px_1fr] gap-x-4 gap-y-2 text-[15px]">
              <dt className="text-slate-soft">Role</dt><dd className="font-semibold">Founder, product lead, developer</dd>
              <dt className="text-slate-soft">Stack</dt><dd className="font-semibold">PERN · Supabase · Netlify</dd>
              <dt className="text-slate-soft">Model</dt><dd className="font-semibold">Freemium, app-store billing</dd>
            </dl>
            <span className="inline-flex items-center gap-2 font-bold group-hover:underline">Read the case study <ArrowRight size={18} aria-hidden="true" /></span>
          </div>
        </Link>

        <div className="mt-16 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {selected.map((p) => <ProjectCard key={p.id} project={p} />)}
        </div>
      </section>

      <section className="mt-28 bg-mist py-24 lg:py-28">
        <div className="wrap">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
            <div className="flex flex-col gap-3.5">
              <p className="kicker text-berry">My Services</p>
              <h2 className="h-section">What I can do for you</h2>
            </div>
            <p className="max-w-md text-slate-muted">Hire me full-time, or bring me in for a project or a retainer.</p>
          </div>
          <div className="border-t-2 border-ink">
            {disciplines.map((d, i) => (
              <Link key={d.id} to={`/work?filter=${d.id}`} className="group grid items-baseline gap-x-10 gap-y-2 border-b border-slate-line py-7 text-ink no-underline md:grid-cols-[1.1fr_1.4fr_auto]">
                <span className="text-2xl font-extrabold tracking-tight md:text-[26px]"><span className="text-berry">{String(i + 1).padStart(2, '0')} </span>{d.label}</span>
                <span className="text-slate-body">{d.description}</span>
                <span className="inline-flex items-center gap-1.5 text-sm font-bold group-hover:underline">See the work <ArrowRight size={16} aria-hidden="true" /></span>
              </Link>
            ))}
          </div>
          <div className="mt-10"><Link to="/services" className="btn-ghost">How I work with teams</Link></div>
        </div>
      </section>

      <section className="wrap py-24 lg:py-28">
        <p className="kicker mb-6 text-slate-soft">Where I've done the work</p>
        <ul className="flex flex-wrap gap-x-10 gap-y-3 text-2xl font-bold tracking-tight text-ink md:text-[28px]">
          {employers.map((e) => <li key={e}>{e}</li>)}
        </ul>
        <div className="mt-16 grid gap-10 md:grid-cols-3">
          {quotes.map((q) => (
            <figure key={q.author} className="flex flex-col gap-5 border-t-2 border-ink pt-6">
              <blockquote className="text-lg leading-relaxed text-slate-body">“{q.quote}”</blockquote>
              <figcaption className="mt-auto text-[15px]"><span className="block font-bold text-ink">{q.author}</span><span className="text-slate-muted">{q.role}</span></figcaption>
            </figure>
          ))}
        </div>
        <Link to="/about#testimonials" className="mt-10 inline-flex items-center gap-2 font-bold">Read all recommendations <ArrowRight size={18} aria-hidden="true" /></Link>
      </section>

      <section className="border-t border-slate-line">
        <div className="wrap flex flex-wrap gap-16 py-24 lg:py-28">
          <div className="flex min-w-0 flex-[999_1_520px] flex-col gap-7">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="flex flex-col gap-3.5"><p className="kicker text-berry">Notes from the build</p><h2 className="text-[34px] font-extrabold leading-none tracking-tight md:text-[48px]">My Blog</h2></div>
              <Link to="/blog" className="inline-flex items-center gap-2 font-bold">All posts <ArrowRight size={18} aria-hidden="true" /></Link>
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
              <p className="kicker text-berry-light">Free to download</p>
              <h2 className="text-[34px] font-extrabold leading-none tracking-tight">My eBooks &amp; Guides</h2>
              <p className="text-slate-night">Practical playbooks on vibe coding, AI and digital transformation for small teams.</p>
            </div>
            <Link to="/guides" className="btn-white self-start">Browse the guides</Link>
          </div>
        </div>
      </section>

      <HireCta />
    </>
  );
}
