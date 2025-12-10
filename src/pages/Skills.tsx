import { skills, education, certifications, Certification } from '../data/portfolio';
import { GraduationCap } from 'lucide-react';

export default function Skills() {
  return (
    <div className="bg-white pt-24">
      <section className="py-32 px-6 lg:px-12">
        <div className="max-w-5xl mx-auto text-center">
          <span className="text-xs tracking-[0.3em] uppercase text-stone-400 font-light mb-8 block">
            Expertise
          </span>
          <h1 className="font-editorial text-6xl md:text-7xl font-light text-stone-900 mb-12">
            Skills, Education & Certifications
          </h1>
          <p className="text-base md:text-lg text-stone-600 max-w-3xl mx-auto leading-relaxed font-light">
            A comprehensive foundation of formal education, professional certifications, and hands-on capabilities
          </p>
        </div>
      </section>

      <section className="py-20 px-6 lg:px-12 border-t border-stone-200">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <span className="text-xs tracking-[0.3em] uppercase text-stone-400 font-light mb-4 block">
              Technical & Operational Capabilities
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {skills.map((skillGroup, index) => (
              <div key={index} className="border border-stone-200 p-6 hover:border-stone-300 transition-colors">
                <div className="mb-4">
                  <h3 className="font-editorial text-xl font-light text-stone-900">
                    {skillGroup.category}
                  </h3>
                </div>
                <div className="space-y-2">
                  {skillGroup.items.map((skill, idx) => {
                    const [label, ...rest] = skill.split(': ');
                    const content = rest.join(': ');
                    return (
                      <div key={idx} className="text-sm font-light leading-relaxed">
                        <span className="text-stone-800">{label}:</span>{' '}
                        <span className="text-stone-600">{content}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-32 px-6 lg:px-12 bg-stone-50">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16">
            <span className="text-xs tracking-[0.3em] uppercase text-stone-400 font-light mb-6 block">
              Education
            </span>
            <h2 className="font-editorial text-4xl md:text-5xl font-light text-stone-900 mb-4">
              Academic Foundation
            </h2>
            <p className="text-base text-stone-600 leading-relaxed font-light max-w-2xl">
              Formal education complemented by continuous learning and professional development
            </p>
          </div>
          <div className="space-y-8">
            {education.map((edu, index) => (
              <div
                key={index}
                className="p-10 bg-white border border-stone-200 hover:border-stone-300 transition-colors"
              >
                <div className="flex items-start gap-8">
                  <div className="flex-shrink-0 w-14 h-14 bg-stone-100 text-stone-600 flex items-center justify-center">
                    <GraduationCap className="w-7 h-7" />
                  </div>
                  <div className="flex-grow">
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-6">
                      <div>
                        <h3 className="font-editorial text-2xl font-light text-stone-900 mb-2">{edu.degree}</h3>
                        <p className="text-base text-stone-600 font-light">{edu.field}</p>
                      </div>
                      <div className="text-left md:text-right mt-4 md:mt-0">
                        <p className="text-stone-700 font-light mb-1">{edu.institution}</p>
                        <p className="text-xs tracking-wider uppercase text-stone-500 font-light">{edu.year}</p>
                      </div>
                    </div>
                    <p className="text-stone-600 leading-relaxed font-light">{edu.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-32 px-6 lg:px-12 border-t border-stone-200">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16">
            <span className="text-xs tracking-[0.3em] uppercase text-stone-400 font-light mb-6 block">
              Certifications
            </span>
            <h2 className="font-editorial text-4xl md:text-5xl font-light text-stone-900 mb-4">
              Professional Credentials
            </h2>
            <p className="text-base text-stone-600 leading-relaxed font-light max-w-2xl">
              Industry-recognized certifications demonstrating expertise across multiple domains
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map((cert: Certification, index: number) => (
              <div
                key={index}
                className="p-6 bg-white border border-stone-200 hover:border-stone-300 transition-colors group"
              >
                <div className="flex flex-col h-full">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-stone-50 flex items-center justify-center group-hover:scale-105 transition-transform border border-stone-200 p-2">
                      <img
                        src={cert.logo}
                        alt={`${cert.issuer} logo`}
                        className="w-full h-full object-contain"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                        }}
                      />
                    </div>
                    <div className="flex-grow">
                      <h3 className="text-base font-light text-stone-900 mb-1 leading-tight">{cert.name}</h3>
                      <p className="text-sm text-stone-600 font-light">{cert.issuer}</p>
                    </div>
                  </div>
                  <div className="mt-auto pt-4 border-t border-stone-200">
                    <p className="text-xs tracking-wider uppercase text-stone-500 font-light">{cert.year}</p>
                    {cert.credentialId && (
                      <p className="text-xs text-stone-400 font-light mt-1">
                        ID: {cert.credentialId}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-32 px-6 lg:px-12 bg-stone-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-editorial text-4xl md:text-5xl font-light text-stone-900 mb-8 text-center">
            Continuous growth
          </h2>
          <div className="space-y-6 text-stone-700 leading-relaxed font-light text-center">
            <p>
              The digital landscape evolves constantly, and staying current isn't optional—it's essential.
              I invest time regularly in learning emerging technologies, refining existing skills,
              and deepening my understanding of user experience and business strategy.
            </p>
            <p>
              This commitment to growth ensures every project benefits from current best practices
              and innovative approaches.
            </p>
          </div>
        </div>
      </section>

      <section className="py-32 px-6 lg:px-12 bg-stone-900 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-editorial text-5xl md:text-6xl font-light mb-8">
            Ready to collaborate?
          </h2>
          <a
            href="/contact"
            className="inline-flex items-center gap-3 text-sm tracking-widest uppercase text-white font-light hover:gap-5 transition-all border-b border-white/20 hover:border-white pb-1"
          >
            Let's Talk
          </a>
        </div>
      </section>
    </div>
  );
}
