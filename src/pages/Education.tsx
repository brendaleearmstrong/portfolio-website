import { education } from '../data/portfolio';
import { GraduationCap, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Education() {
  return (
    <div className="bg-white pt-20">
      <section className="py-32 px-8 lg:px-16">
        <div className="max-w-[1400px] mx-auto">
          <div className="text-sm font-medium text-black/40 mb-6 tracking-wider uppercase">Education</div>
          <h1 className="font-display text-6xl lg:text-7xl font-bold mb-8 max-w-4xl">
            Academic Foundation
          </h1>
          <p className="text-xl text-black/60 max-w-3xl leading-relaxed">
            A foundation of formal education complemented by continuous learning
          </p>
        </div>
      </section>

      <section className="py-20 px-8 lg:px-16 border-t border-black/10">
        <div className="max-w-[1400px] mx-auto">
          <div className="space-y-12">
            {education.map((edu, index) => (
              <div
                key={index}
                className="group p-12 border border-black/10 hover:border-black/20 transition-all bg-white"
              >
                <div className="flex items-start gap-8">
                  <div className="flex-shrink-0 w-16 h-16 bg-black text-white flex items-center justify-center">
                    <GraduationCap className="w-8 h-8" />
                  </div>
                  <div className="flex-grow">
                    <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-6 gap-4">
                      <div className="flex-grow">
                        <div className="text-sm font-medium text-black/40 mb-2 uppercase tracking-wider">
                          {edu.degree}
                        </div>
                        <h2 className="font-display text-3xl lg:text-4xl font-bold mb-2">{edu.field}</h2>
                      </div>
                      <div className="lg:text-right">
                        <p className="text-base text-black/60 font-medium">{edu.institution}</p>
                        <p className="text-sm text-black/40 mt-1">{edu.year}</p>
                      </div>
                    </div>
                    <p className="text-lg text-black/70 leading-relaxed">{edu.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-32 px-8 lg:px-16 bg-black/5">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-display text-5xl lg:text-6xl font-bold mb-8">Commitment to Growth</h2>
          <div className="space-y-6 text-lg text-black/70 leading-relaxed">
            <p>
              My educational journey extends far beyond formal degrees. In the rapidly evolving world of technology
              and design, I believe that learning is a lifelong commitment, not a destination.
            </p>
            <p>
              I dedicate time each week to expanding my knowledge through online courses, technical documentation,
              industry publications, and hands-on experimentation with emerging technologies. This continuous learning
              approach ensures that my skills remain current and that I can bring the latest innovations to every project.
            </p>
          </div>
        </div>
      </section>

      <section className="py-32 px-8 lg:px-16 bg-black text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-display text-5xl lg:text-6xl font-bold mb-8">
            Let's Connect
          </h2>
          <p className="text-xl text-white/60 mb-12 max-w-2xl mx-auto">
            Interested in working together or just want to chat about technology?
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-3 px-10 py-5 bg-white text-black hover:bg-white/90 transition-all text-lg font-medium"
          >
            Get in Touch
            <ArrowRight size={22} />
          </Link>
        </div>
      </section>
    </div>
  );
}
