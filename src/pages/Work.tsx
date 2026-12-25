import { Link } from 'react-router-dom';
import { useLang } from '../i18n';
import { ArrowRight } from 'lucide-react';
import { projects, disciplines } from '../data/portfolio';
import ProjectCard from '../components/ProjectCard';
import HireCta from '../components/HireCta';

export default function Work() {
  const { tr } = useLang();
  const sections = disciplines
    .map((d) => ({ ...d, items: projects.filter((p) => p.disciplines[0] === d.id) }))
    .filter((d) => d.items.length > 0);

  return (
    <>
      <section className="border-b border-slate-line bg-mist">
        <div className="wrap flex flex-col gap-6 pb-14 pt-16 lg:pt-20">
          <p className="kicker text-berry">{tr("My work")}</p>
          <h1 className="h-display max-w-4xl text-[44px] [text-wrap:balance] md:text-[68px]">{tr("Things I've made (and a few still in the oven).")}</h1>
          <p className="max-w-2xl text-xl text-slate-body">{tr("Apps, brands and online shops, grouped by what I do. Most use a bit of everything, so each one lives where it shines brightest.")}</p>
          <nav aria-label={tr("Jump to a discipline")} className="mt-4 flex flex-wrap gap-2">
            {sections.map((d) => (
              <a key={d.id} href={`#${d.id}`} className="min-h-[44px] rounded-full border-[1.5px] border-[#C9C6D0] bg-white px-5 py-2.5 text-[15px] font-semibold text-ink no-underline hover:border-ink">
                {tr(d.short)} <span className="text-slate-soft">{d.items.length}</span>
              </a>
            ))}
          </nav>
        </div>
      </section>

      {sections.map((d, i) => (
        <section key={d.id} id={d.id} className="wrap scroll-mt-24 py-20">
          <div className="mb-12 grid gap-6 border-t-2 border-ink pt-8 lg:grid-cols-[1fr_1.2fr]">
            <div className="flex flex-col gap-2">
              <span className="font-extrabold text-berry">{String(i + 1).padStart(2, '0')}</span>
              <h2 className="text-[36px] font-extrabold leading-none tracking-tight md:text-[48px]">{tr(d.label)}</h2>
            </div>
            <div className="flex flex-col gap-4 lg:pt-8">
              <p className="text-lg text-slate-body">{tr(d.description)}</p>
              <Link to={`/clients#${d.id}`} className="inline-flex items-center gap-2 self-start font-bold">{tr("I can do this for you")} <ArrowRight size={18} aria-hidden="true" /></Link>
            </div>
          </div>
          <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {d.items.map((p) => <ProjectCard key={p.id} project={p} />)}
          </div>
        </section>
      ))}
      <HireCta />
    </>
  );
}
