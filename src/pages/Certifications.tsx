import { certifications, Certification } from '../data/portfolio';
import { ArrowRight, Award } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Certifications() {
  return (
    <div className="bg-white pt-20">
      <section className="py-32 px-8 lg:px-16">
        <div className="max-w-[1400px] mx-auto">
          <div className="text-sm font-medium text-black/40 mb-6 tracking-wider uppercase">Professional Credentials</div>
          <h1 className="font-display text-6xl lg:text-7xl font-bold mb-8 max-w-4xl">
            Certifications
          </h1>
          <p className="text-xl text-black/60 max-w-3xl leading-relaxed">
            Professional certifications demonstrating expertise across multiple domains
          </p>
        </div>
      </section>

      <section className="py-20 px-8 lg:px-16 border-t border-black/10">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map((cert: Certification, index: number) => (
              <div
                key={index}
                className="group p-6 border border-black/10 hover:border-black/20 transition-all bg-white"
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-black/5 border border-black/10 flex items-center justify-center p-2 group-hover:bg-black/10 transition-all">
                    <img
                      src={cert.logo}
                      alt={`${cert.issuer} logo`}
                      className="w-full h-full object-contain"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                        const parent = e.currentTarget.parentElement;
                        if (parent) {
                          const icon = document.createElement('div');
                          icon.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5 .5.5 0 0 1 .5.5V6m0 0h10"/><path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/></svg>';
                          parent.appendChild(icon.firstElementChild!);
                        }
                      }}
                    />
                  </div>
                  <div className="flex-grow min-w-0">
                    <h3 className="text-base font-bold mb-1 line-clamp-2">{cert.name}</h3>
                    <p className="text-sm text-black/60 font-medium mb-1">{cert.issuer}</p>
                    <p className="text-xs text-black/40">{cert.year}</p>
                    {cert.credentialId && (
                      <p className="text-xs text-black/30 mt-1 truncate">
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

      <section className="py-32 px-8 lg:px-16 bg-black/5">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex justify-center mb-8">
            <Award className="w-16 h-16 text-black/40" />
          </div>
          <h2 className="font-display text-5xl lg:text-6xl font-bold mb-8">Why Certifications Matter</h2>
          <div className="space-y-6 text-lg text-black/70 leading-relaxed">
            <p>
              While hands-on experience is invaluable, professional certifications provide structured learning paths
              and validate expertise in specific technologies and methodologies. Each certification represents a
              commitment to mastering industry-recognized standards and best practices.
            </p>
            <p>
              These credentials demonstrate not only technical proficiency but also a dedication to continuous
              professional development and staying current with evolving industry standards.
            </p>
          </div>
        </div>
      </section>

      <section className="py-32 px-8 lg:px-16 bg-black text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-display text-5xl lg:text-6xl font-bold mb-8">
            Ready to Collaborate?
          </h2>
          <p className="text-xl text-white/60 mb-12 max-w-2xl mx-auto">
            Let's discuss how my expertise can benefit your project
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-3 px-10 py-5 bg-white text-black hover:bg-white/90 transition-all text-lg font-medium"
          >
            Start a Conversation
            <ArrowRight size={22} />
          </Link>
        </div>
      </section>
    </div>
  );
}
