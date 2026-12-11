import { Link } from 'react-router-dom';
import { useLang } from '../i18n';
import { Project, disciplines } from '../data/portfolio';
import AgentCover from './AgentCover';

export function ProjectCover({ project, className = '', large = false }: { project: Project; className?: string; large?: boolean }) {
  const { tr } = useLang();
  if (project.kind === 'agent') return <AgentCover large={large} />;
  if (project.image) {
    return <img src={project.image} alt={`${project.title} screenshot`} loading="lazy" className={`h-full w-full object-cover object-top ${className}`} />;
  }
  return (
    <div className={`flex h-full w-full flex-col justify-between p-6 text-white ${className}`} style={{ background: project.cover || '#0D1430' }}>
      <span className="kicker text-white/80">{tr(project.status || '')}</span>
      <span className={`break-words font-extrabold leading-none tracking-tight ${project.title.length > 18 ? 'text-2xl md:text-[28px]' : 'text-3xl md:text-4xl'}`}>{project.title}</span>
    </div>
  );
}

export function disciplineLabels(project: Project, tr: (s: string) => string = (s) => s) {
  return project.disciplines.map((d) => tr(disciplines.find((x) => x.id === d)?.short || '')).join(' · ');
}

export default function ProjectCard({ project }: { project: Project }) {
  const { tr } = useLang();
  return (
    <Link to={`/work/${project.id}`} className="group flex flex-col gap-4 text-ink no-underline">
      <div className="aspect-[4/3] overflow-hidden rounded-lg bg-mist">
        <div className="h-full w-full transition-transform duration-300 group-hover:scale-[1.03]">
          <ProjectCover project={project} />
        </div>
      </div>
      <span className="kicker text-[12px] text-berry">{disciplineLabels(project, tr)}</span>
      <h3 className="text-[23px] font-bold leading-tight tracking-tight group-hover:underline group-hover:decoration-2 group-hover:underline-offset-4">{project.title}</h3>
      <p className="text-base text-slate-body">{tr(project.summary)}</p>
      <p className="text-sm text-slate-muted"><span className="font-semibold text-ink">{tr("Stack:")}</span> {project.stack.map(tr).join(' · ')}</p>
      {project.results && project.results.length > 0 && (
        <p className="text-sm font-semibold text-ink">{project.results.slice(0, 2).map(tr).join(' · ')}</p>
      )}
    </Link>
  );
}
