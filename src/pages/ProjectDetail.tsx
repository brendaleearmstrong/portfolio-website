import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react';
import { projects } from '../data/portfolio';
import ProjectCard, { ProjectCover, disciplineLabels } from '../components/ProjectCard';
import HireCta from '../components/HireCta';
import NotFound from './NotFound';

export default function ProjectDetail() {
  const { id } = useParams<{ id: string }>();
  const project = projects.find((p) => p.id === id);
  if (!project) return <NotFound />;

  const related = projects
    .filter((p) => p.id !== project.id && p.disciplines.some((d) => project.disciplines.includes(d)))
    .slice(0, 3);

  return (
    <>
      <section className="border-b border-slate-line bg-mist">
        <div className="wrap flex flex-col gap-6 pb-14 pt-10">
          <Link to="/work" className="inline-flex items-center gap-2 self-start text-[15px] font-semibold text-slate-muted hover:text-ink"><ArrowLeft size={18} aria-hidden="true" /> All work</Link>
          <p className="kicker text-berry">{disciplineLabels(project)}</p>
          <h1 className="h-display max-w-4xl text-[44px] md:text-[76px]">{project.title}</h1>
          <p className="max-w-3xl text-xl text-slate-body">{project.summary}</p>
        </div>
      </section>

      <section className="wrap">
        <div className="-mt-px aspect-[16/9] overflow-hidden rounded-b-xl bg-mist md:aspect-[21/9]">
          {project.videoUrl ? (
            <iframe src={project.videoUrl} title={`${project.title} demo video`} className="h-full w-full" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
          ) : (
            <ProjectCover project={project} />
          )}
        </div>
      </section>

      <section className="wrap grid gap-14 py-20 lg:grid-cols-[1.6fr_1fr]">
        <div className="flex flex-col gap-8">
          <div>
            <h2 className="kicker mb-4 text-berry">Project overview</h2>
            <p className="text-xl leading-relaxed text-slate-body">{project.description}</p>
          </div>
          <div>
            <h2 className="kicker mb-4 text-berry">Tech stack</h2>
            <ul className="flex flex-wrap gap-2">
              {project.stack.map((t) => <li key={t} className="rounded-md bg-ink px-3.5 py-2 text-[15px] font-semibold text-white">{t}</li>)}
            </ul>
          </div>
          {project.gallery && project.gallery.length > 0 && (
            <div>
              <h2 className="kicker mb-4 text-berry">More screens</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {project.gallery.map((g) => <img key={g} src={g} alt={`${project.title} screen`} loading="lazy" className="w-full rounded-lg border border-slate-line" />)}
              </div>
            </div>
          )}
          {project.results && (
            <div>
              <h2 className="kicker mb-4 text-berry">Results</h2>
              <ul className="grid gap-px overflow-hidden rounded-lg border border-slate-line bg-slate-line sm:grid-cols-2">
                {project.results.map((r) => <li key={r} className="bg-white p-5 text-lg font-bold leading-snug">{r}</li>)}
              </ul>
            </div>
          )}
          {project.links && (
            <div className="flex flex-wrap gap-3">
              {project.links.map((l) => (
                <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer" className="btn-ghost gap-2">{l.label}<ExternalLink size={16} aria-hidden="true" /></a>
              ))}
            </div>
          )}
        </div>
        <dl className="flex flex-col gap-5 self-start rounded-xl bg-mist p-8 text-[15px]">
          {project.role && <div><dt className="kicker text-[12px] text-slate-soft">My role</dt><dd className="mt-1 font-semibold">{project.role}</dd></div>}
          {project.client && <div><dt className="kicker text-[12px] text-slate-soft">Client</dt><dd className="mt-1 font-semibold">{project.client}</dd></div>}
          <div><dt className="kicker text-[12px] text-slate-soft">When</dt><dd className="mt-1 font-semibold">{project.year}</dd></div>
          {project.status && <div><dt className="kicker text-[12px] text-slate-soft">Status</dt><dd className="mt-1 font-semibold">{project.status}</dd></div>}
          <div><dt className="kicker text-[12px] text-slate-soft">Skills</dt><dd className="mt-2 flex flex-wrap gap-2">{project.tags.map((t) => <span key={t} className="rounded-full border border-[#C9C6D0] bg-white px-3 py-1 text-[13px] font-medium">{t}</span>)}</dd></div>
          {project.partners && <div><dt className="kicker text-[12px] text-slate-soft">Partners</dt><dd className="mt-1 flex flex-col gap-1 font-semibold">{project.partners.map((p) => <span key={p}>{p}</span>)}</dd></div>}
        </dl>
      </section>

      {related.length > 0 && (
        <section className="border-t border-slate-line">
          <div className="wrap py-20">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
              <h2 className="text-[34px] font-extrabold leading-none tracking-tight md:text-[44px]">Related work</h2>
              <Link to="/work" className="inline-flex items-center gap-2 font-bold">See all work <ArrowRight size={18} aria-hidden="true" /></Link>
            </div>
            <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">{related.map((p) => <ProjectCard key={p.id} project={p} />)}</div>
          </div>
        </section>
      )}
      <HireCta />
    </>
  );
}
