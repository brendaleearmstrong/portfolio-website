import { useSearchParams } from 'react-router-dom';
import { projects, disciplines, Discipline } from '../data/portfolio';
import ProjectCard from '../components/ProjectCard';
import HireCta from '../components/HireCta';

export default function Work() {
  const [params, setParams] = useSearchParams();
  const raw = params.get('filter');
  const active = (disciplines.some((d) => d.id === raw) ? raw : 'all') as Discipline | 'all';
  const list = active === 'all' ? projects : projects.filter((p) => p.disciplines.includes(active));
  const current = disciplines.find((d) => d.id === active);

  const tabs: { id: Discipline | 'all'; label: string }[] = [{ id: 'all', label: 'All work' }, ...disciplines.filter((d) => projects.some((p) => p.disciplines.includes(d.id))).map((d) => ({ id: d.id, label: d.short }))];

  return (
    <>
      <section className="bg-ink text-white">
        <div className="wrap flex flex-col gap-6 pb-16 pt-16 lg:pb-20 lg:pt-20">
          <p className="kicker text-berry-light">My Work</p>
          <h1 className="h-display max-w-4xl text-[44px] md:text-[72px]">Products I've built, brands I've shaped, projects I've led.</h1>
          <p className="max-w-2xl text-xl text-slate-night">My own products and client builds, sorted by what I do. More are on the way.</p>
        </div>
      </section>

      <section className="wrap pb-28 pt-12">
        <div role="group" aria-label="Filter projects by discipline" className="mb-4 flex flex-wrap gap-2">
          {tabs.map((t) => {
            const on = t.id === active;
            return (
              <button
                key={t.id}
                type="button"
                aria-pressed={on}
                onClick={() => setParams(t.id === 'all' ? {} : { filter: t.id }, { replace: true })}
                className={`min-h-[44px] rounded-full border-[1.5px] px-5 text-[15px] font-semibold transition-colors ${on ? 'border-ink bg-ink text-white' : 'border-[#C9C6D0] bg-white text-ink hover:border-ink'}`}
              >
                {t.label}
              </button>
            );
          })}
        </div>
        <p className="mb-12 min-h-[28px] text-slate-muted" aria-live="polite">
          {current ? `${current.label}: ${current.description}` : `${list.length} projects`}
        </p>
        <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p) => <ProjectCard key={p.id} project={p} />)}
        </div>
      </section>
      <HireCta />
    </>
  );
}
