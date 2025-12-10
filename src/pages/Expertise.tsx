import { experience, skills, services } from '../data/portfolio';
import { Briefcase, TrendingUp, Layers, Sparkles } from 'lucide-react';

export default function Expertise() {
  return (
    <div className="bg-white pt-24">
      <section className="py-32 px-6 lg:px-12">
        <div className="max-w-5xl mx-auto text-center">
          <span className="text-xs tracking-[0.3em] uppercase text-stone-400 font-light mb-8 block">
            Professional Journey
          </span>
          <h1 className="font-editorial text-6xl md:text-7xl font-light text-stone-900 mb-12">
            Experience & Expertise
          </h1>
          <p className="text-base md:text-lg text-stone-600 max-w-3xl mx-auto leading-relaxed font-light">
            Over 15 years of experience leading impactful digital transformation initiatives, proven track record in enterprise environments, and deep technical expertise in full-stack development and AI integration
          </p>
        </div>
      </section>

      <section className="py-20 px-6 lg:px-12 border-t border-stone-200">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16">
            <span className="text-xs tracking-[0.3em] uppercase text-stone-400 font-light mb-6 block">
              Professional Experience
            </span>
            <h2 className="font-editorial text-4xl md:text-5xl font-light text-stone-900">
              Career History
            </h2>
          </div>

          <div className="space-y-16">
            {experience.map((job, index) => (
              <div
                key={job.id}
                className="group"
              >
                <div className="flex flex-col md:flex-row gap-8">
                  <div className="md:w-48 flex-shrink-0">
                    <div className="sticky top-32">
                      <span className="text-xs tracking-[0.3em] uppercase text-stone-400 font-light block mb-3">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <p className="text-sm text-stone-600 font-light mb-2">{job.period}</p>
                      {job.budget && (
                        <p className="text-xs text-stone-500 font-light">{job.budget}</p>
                      )}
                    </div>
                  </div>

                  <div className="flex-grow">
                    <div className="mb-8">
                      <h3 className="font-editorial text-3xl md:text-4xl font-light text-stone-900 mb-3">
                        {job.title}
                      </h3>
                      <div className="flex items-center gap-3 mb-6">
                        <Briefcase className="w-4 h-4 text-stone-400" />
                        <p className="text-base text-stone-700 font-light">{job.company}</p>
                      </div>
                    </div>

                    <div className="space-y-8">
                      <div>
                        <h4 className="text-xs tracking-[0.3em] uppercase text-stone-400 font-light mb-4">
                          Key Responsibilities
                        </h4>
                        <div className="space-y-3">
                          {job.responsibilities.map((responsibility, idx) => (
                            <div key={idx} className="flex items-start">
                              <span className="text-stone-400 font-light mr-3 mt-1">—</span>
                              <p className="text-stone-700 font-light leading-relaxed">
                                {responsibility}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>

                      {job.achievements && job.achievements.length > 0 && (
                        <div>
                          <h4 className="text-xs tracking-[0.3em] uppercase text-stone-400 font-light mb-4 flex items-center gap-2">
                            <TrendingUp className="w-3 h-3" />
                            Key Achievements
                          </h4>
                          <div className="space-y-3">
                            {job.achievements.map((achievement, idx) => (
                              <div key={idx} className="flex items-start">
                                <span className="text-stone-400 font-light mr-3 mt-1">+</span>
                                <p className="text-stone-700 font-light leading-relaxed">
                                  {achievement}
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    {index < experience.length - 1 && (
                      <div className="mt-16 pt-16 border-t border-stone-200" />
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-32 px-6 lg:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16">
            <span className="text-xs tracking-[0.3em] uppercase text-stone-400 font-light mb-6 block">
              <Sparkles className="w-4 h-4 inline mr-2" />
              Services
            </span>
            <h2 className="font-editorial text-4xl md:text-5xl font-light text-stone-900 mb-4">
              What I Offer
            </h2>
            <p className="text-base text-stone-600 leading-relaxed font-light max-w-2xl">
              Comprehensive digital solutions that bridge the gap between strategic vision and technical execution
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {services.map((service, index) => (
              <div key={index} className="group">
                <div className="mb-4">
                  <span className="text-xs tracking-[0.3em] uppercase text-stone-400 font-light">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="font-editorial text-2xl md:text-3xl font-light text-stone-900 mb-4">
                  {service.title}
                </h3>
                <p className="text-stone-700 font-light leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-32 px-6 lg:px-12 bg-stone-50">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16">
            <span className="text-xs tracking-[0.3em] uppercase text-stone-400 font-light mb-6 block">
              <Layers className="w-4 h-4 inline mr-2" />
              Skills & Capabilities
            </span>
            <h2 className="font-editorial text-4xl md:text-5xl font-light text-stone-900 mb-4">
              Technical & Strategic Expertise
            </h2>
            <p className="text-base text-stone-600 leading-relaxed font-light max-w-2xl">
              A comprehensive foundation spanning full-stack development, AI/ML integration, digital transformation strategy, and enterprise leadership
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-16">
            {skills.map((skillGroup, index) => (
              <div key={index} className="group">
                <div className="mb-6">
                  <span className="text-xs tracking-[0.3em] uppercase text-stone-400 font-light">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="font-editorial text-3xl font-light text-stone-900 mb-6">
                  {skillGroup.category}
                </h3>
                <div className="space-y-3">
                  {skillGroup.items.map((skill, idx) => {
                    const [label, ...rest] = skill.split(': ');
                    const content = rest.join(': ');
                    return (
                      <div key={idx} className="flex items-start">
                        <span className="text-stone-400 font-light mr-3">—</span>
                        <span className="text-stone-700 font-light">
                          <span className="text-stone-800">{label}:</span> {content}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-32 px-6 lg:px-12">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-editorial text-4xl md:text-5xl font-light text-stone-900 mb-8 text-center">
            Innovation through experience
          </h2>
          <div className="space-y-6 text-stone-700 leading-relaxed font-light text-center">
            <p>
              My career has been defined by a passion for fostering inclusive, high-performance
              environments and accelerating innovation in startup ecosystems. I uniquely bridge
              the gap between marketing strategy and modern software solutions, with hands-on
              technical expertise in AI integration.
            </p>
            <p>
              Equipped to drive end-to-end digital innovation, bridging technical implementation
              with strategic business goals, making me well-suited for environments that value
              both technical depth and strategic vision.
            </p>
          </div>
        </div>
      </section>

      <section className="py-32 px-6 lg:px-12 bg-stone-900 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-editorial text-5xl md:text-6xl font-light mb-8">
            Let's work together
          </h2>
          <p className="text-base md:text-lg text-stone-400 font-light mb-12 max-w-2xl mx-auto">
            Interested in discussing how my experience can benefit your organization?
          </p>
          <a
            href="/contact"
            className="inline-flex items-center gap-3 text-sm tracking-widest uppercase text-white font-light hover:gap-5 transition-all border-b border-white/20 hover:border-white pb-1"
          >
            Get in Touch
          </a>
        </div>
      </section>
    </div>
  );
}
