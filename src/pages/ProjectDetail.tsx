import { useParams, Link, Navigate } from 'react-router-dom';
import { projects } from '../data/portfolio';
import { ArrowLeft, ExternalLink } from 'lucide-react';

export default function ProjectDetail() {
  const { id } = useParams<{ id: string }>();
  const project = projects.find(p => p.id === id);

  if (!project) {
    return <Navigate to="/portfolio" replace />;
  }

  const getCategoryLabel = (category: string) => {
    switch (category) {
      case 'professional':
        return 'Professional';
      case 'student':
        return 'Academic';
      case 'passion':
        return 'Personal';
      default:
        return 'Project';
    }
  };

  const getYouTubeEmbedUrl = (url: string) => {
    if (url.includes('/embed/')) {
      return url;
    }
    const videoIdMatch = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\s]+)/);
    if (videoIdMatch && videoIdMatch[1]) {
      return `https://www.youtube.com/embed/${videoIdMatch[1]}?rel=0&modestbranding=1`;
    }
    return url;
  };

  return (
    <div className="bg-white pt-24">
      <section className="py-12 px-6 lg:px-12 border-b border-stone-200">
        <div className="max-w-7xl mx-auto">
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-2 text-sm text-stone-500 hover:text-stone-900 transition-colors"
          >
            <ArrowLeft size={16} />
            Back to Portfolio
          </Link>
        </div>
      </section>

      <section className="py-20 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-20">
            <div className="lg:col-span-7">
              <div className="mb-8">
                <span className="text-xs tracking-[0.3em] uppercase text-stone-400 font-light mb-4 block">
                  {getCategoryLabel(project.category)} — {project.year}
                </span>
                <h1 className="font-editorial text-5xl md:text-6xl font-light text-stone-900 mb-6 leading-tight">
                  {project.title}
                </h1>
                <p className="text-lg tracking-wide text-stone-600 font-light mb-8">
                  {project.summary}
                </p>
                {project.client && (
                  <p className="text-sm tracking-wider uppercase text-stone-500 font-light">
                    Client: {project.client}
                  </p>
                )}
              </div>

              <div className="overflow-hidden bg-stone-200 mb-12 aspect-[4/3]">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {project.videoUrl && (
                <div className="mb-12">
                  <h2 className="font-editorial text-3xl font-light text-stone-900 mb-6">
                    Project Demo
                  </h2>
                  <div className="aspect-video bg-stone-200">
                    <iframe
                      width="100%"
                      height="100%"
                      src={getYouTubeEmbedUrl(project.videoUrl)}
                      title={`${project.title} Demo`}
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      referrerPolicy="strict-origin-when-cross-origin"
                      allowFullScreen
                      className="w-full h-full"
                    />
                  </div>
                </div>
              )}

              <div className="space-y-12">
                <div>
                  <h2 className="font-editorial text-3xl font-light text-stone-900 mb-6">
                    Overview
                  </h2>
                  <p className="text-stone-700 leading-relaxed font-light">
                    {project.description}
                  </p>
                </div>

                {project.partners && project.partners.length > 0 && (
                  <div>
                    <h2 className="font-editorial text-3xl font-light text-stone-900 mb-6">
                      Collaborators
                    </h2>
                    <div className="space-y-3">
                      {project.partners.map((partner, idx) => (
                        <p key={idx} className="text-stone-700 font-light flex items-start">
                          <span className="text-stone-400 mr-3">—</span>
                          {partner}
                        </p>
                      ))}
                    </div>
                  </div>
                )}

                {project.links && project.links.length > 0 && (
                  <div>
                    <h2 className="font-editorial text-3xl font-light text-stone-900 mb-6">
                      Project Links
                    </h2>
                    <div className="space-y-4">
                      {project.links.map((link, idx) => (
                        <a
                          key={idx}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex items-center gap-3 py-3 border-b border-stone-200 hover:border-stone-900 transition-colors"
                        >
                          <ExternalLink size={16} className="text-stone-400 group-hover:text-stone-900 transition-colors" />
                          <span className="text-stone-700 font-light group-hover:text-stone-900 transition-colors">
                            {link.label}
                          </span>
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="sticky top-32 space-y-12">
                <div>
                  <h3 className="text-xs tracking-[0.3em] uppercase text-stone-400 font-light mb-6">
                    Project Details
                  </h3>

                  <div className="space-y-6">
                    <div className="pb-6 border-b border-stone-200">
                      <h4 className="text-xs tracking-wider uppercase text-stone-500 font-light mb-2">
                        Category
                      </h4>
                      <p className="text-stone-900 font-light">{getCategoryLabel(project.category)}</p>
                    </div>

                    <div className="pb-6 border-b border-stone-200">
                      <h4 className="text-xs tracking-wider uppercase text-stone-500 font-light mb-2">
                        Year
                      </h4>
                      <p className="text-stone-900 font-light">{project.year}</p>
                    </div>

                    {project.client && (
                      <div className="pb-6 border-b border-stone-200">
                        <h4 className="text-xs tracking-wider uppercase text-stone-500 font-light mb-2">
                          Client
                        </h4>
                        <p className="text-stone-900 font-light">{project.client}</p>
                      </div>
                    )}

                    <div>
                      <h4 className="text-xs tracking-wider uppercase text-stone-500 font-light mb-4">
                        Scope
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {project.tags.map((tag, idx) => (
                          <span
                            key={idx}
                            className="text-xs tracking-wider text-stone-500 font-light"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-32 px-6 lg:px-12 bg-stone-900 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-editorial text-5xl md:text-6xl font-light mb-8">
            Have a project in mind?
          </h2>
          <Link
            to="/contact"
            className="inline-flex items-center gap-3 text-sm tracking-widest uppercase text-white font-light hover:gap-5 transition-all border-b border-white/20 hover:border-white pb-1"
          >
            Let's Talk
          </Link>
        </div>
      </section>
    </div>
  );
}
