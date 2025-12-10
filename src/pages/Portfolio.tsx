import { Link } from 'react-router-dom';
import { projects, Project } from '../data/portfolio';
import { ExternalLink, ArrowRight } from 'lucide-react';

export default function Portfolio() {
  const professionalProjects = projects.filter(p => p.category === 'professional');
  const studentProjects = projects.filter(p => p.category === 'student');
  const passionProjects = projects.filter(p => p.category === 'passion');

  const renderProject = (project: Project) => {
    return (
      <div key={project.id} className="group">
        <Link to={`/portfolio/${project.id}`} className="block space-y-6">
          <div className="overflow-hidden border border-black/10 bg-black/5 aspect-[4/3]">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
          </div>

          <div className="space-y-4">
            <div className="text-sm font-medium text-black/40 tracking-wider uppercase">
              {project.year}
            </div>
            <h3 className="font-display text-3xl lg:text-4xl font-bold group-hover:text-black/70 transition-colors">
              {project.title}
            </h3>
            {project.client && (
              <p className="text-sm font-medium text-black/50 uppercase tracking-wider">
                {project.client}
              </p>
            )}
            <p className="text-base text-black/60 leading-relaxed line-clamp-3">
              {project.description}
            </p>

            {project.partners && project.partners.length > 0 && (
              <div className="pt-2 space-y-1">
                {project.partners.map((partner, idx) => (
                  <p key={idx} className="text-xs text-black/40 italic">
                    {partner}
                  </p>
                ))}
              </div>
            )}

            {project.links && project.links.length > 0 && (
              <div className="space-y-2 pt-2">
                {project.links.map((link, idx) => (
                  <a
                    key={idx}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-black/50 hover:text-black transition-colors"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <ExternalLink size={14} />
                    {link.label}
                  </a>
                ))}
              </div>
            )}

            <div className="flex flex-wrap gap-2 pt-2">
              {project.tags.slice(0, 4).map((tag, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 text-xs font-medium bg-black/5 border border-black/10"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </Link>
      </div>
    );
  };

  return (
    <div className="bg-white pt-20">
      <section className="py-32 px-8 lg:px-16">
        <div className="max-w-[1400px] mx-auto text-center">
          <div className="text-sm font-medium text-black/40 mb-6 tracking-wider uppercase">Portfolio</div>
          <h1 className="font-display text-6xl lg:text-7xl font-bold mb-8 max-w-4xl mx-auto">
            Selected Works
          </h1>
          <p className="text-xl text-black/60 max-w-3xl mx-auto leading-relaxed">
            A collection of projects spanning corporate transformation, brand development,
            and digital innovation
          </p>
        </div>
      </section>

      <section className="py-20 px-8 lg:px-16 border-t border-black/10">
        <div className="max-w-[1400px] mx-auto">
          <div className="mb-16">
            <h2 className="font-display text-4xl lg:text-5xl font-bold mb-4">
              Professional Work
            </h2>
            <p className="text-lg text-black/60">
              Client engagements delivering measurable impact
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-x-12 gap-y-20">
            {professionalProjects.map(renderProject)}
          </div>
        </div>
      </section>

      <section className="py-32 px-8 lg:px-16 bg-black/5">
        <div className="max-w-[1400px] mx-auto">
          <div className="mb-16">
            <h2 className="font-display text-4xl lg:text-5xl font-bold mb-4">
              Academic Projects
            </h2>
            <p className="text-lg text-black/60">
              Technical demonstrations and design explorations
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-x-12 gap-y-20">
            {studentProjects.map(renderProject)}
          </div>
        </div>
      </section>

      <section className="py-32 px-8 lg:px-16 border-t border-black/10">
        <div className="max-w-[1400px] mx-auto">
          <div className="mb-16">
            <h2 className="font-display text-4xl lg:text-5xl font-bold mb-4">
              Personal Projects
            </h2>
            <p className="text-lg text-black/60">
              Independent explorations in design and development
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-x-12 gap-y-20">
            {passionProjects.map(renderProject)}
          </div>
        </div>
      </section>

      <section className="py-32 px-8 lg:px-16 bg-black text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-display text-5xl lg:text-6xl font-bold mb-8">
            Have a project in mind?
          </h2>
          <Link
            to="/contact"
            className="inline-flex items-center gap-3 px-10 py-5 bg-white text-black hover:bg-white/90 transition-all text-lg font-medium"
          >
            Let's Talk
            <ArrowRight size={22} />
          </Link>
        </div>
      </section>
    </div>
  );
}
