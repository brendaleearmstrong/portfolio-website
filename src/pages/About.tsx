import { Link } from 'react-router-dom';
import { Github, Linkedin } from 'lucide-react';
import { useLang } from '../i18n';
import { education, certifications, testimonials, personalInfo } from '../data/portfolio';

export default function About() {
  const { t } = useLang();
  return (
    <>
      <section className="bg-navy text-white">
        <div className="wrap py-16 lg:py-20 flex flex-col lg:flex-row gap-12 lg:items-center">
          <div className="lg:flex-[1.5] flex flex-col gap-5">
            <span className="font-mono text-[13px] text-berry-soft">{t.aboutKicker}</span>
            <h1 className="text-5xl sm:text-6xl font-black leading-none">{t.aboutTitle}</h1>
            <p className="text-lg leading-relaxed text-fog">{t.about1}</p>
            <p className="text-lg leading-relaxed text-fog">{t.about2}</p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link to="/contact" className="btn-berry">{t.ctaHire}</Link>
              <a href={`https://${personalInfo.linkedin}`} target="_blank" rel="noopener noreferrer" className="btn-outline-light">
                <Linkedin size={18} aria-hidden="true" /> LinkedIn
              </a>
              <a href={`https://${personalInfo.github}`} target="_blank" rel="noopener noreferrer" className="btn-outline-light">
                <Github size={18} aria-hidden="true" /> GitHub
              </a>
            </div>
          </div>
          <div className="lg:flex-1 relative pl-5 max-w-sm w-full mx-auto">
            <div aria-hidden="true" className="absolute left-0 top-5 right-5 bottom-0 bg-berry" />
            <img src="/brenda.png" alt={t.portraitAlt} className="relative w-full aspect-[4/5] object-cover object-top bg-fog" />
          </div>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="wrap py-10 grid grid-cols-2 lg:grid-cols-4 gap-y-8">
          {[
            ['20+', t.stat1],
            ['$3.8M', t.stat2],
            ['+140%', t.stat3],
            [`7 ${t.yrs}`, t.stat4],
          ].map(([n, l]) => (
            <div key={l} className="pr-6 flex flex-col gap-2">
              <span className="text-4xl sm:text-5xl font-black leading-none text-berry">{n}</span>
              <span className="text-[15px] leading-snug text-muted">{l}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap py-16 grid gap-12 lg:grid-cols-2">
        <div className="flex flex-col gap-5">
          <h2 className="text-3xl font-black">{t.educationTitle}</h2>
          <ul className="border-t-2 border-navy">
            {education.map((e) => (
              <li key={e.field} className="py-4 border-b border-line flex flex-col gap-1">
                <span className="font-extrabold text-lg">{e.degree}, {e.field}</span>
                <span className="text-muted">{e.institution} · {e.year}</span>
                <span className="text-sm text-muted">{e.description}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-5">
          <h2 className="text-3xl font-black">{t.certsTitle}</h2>
          <ul className="border-t-2 border-navy">
            {certifications.map((c) => (
              <li key={c.name + c.year} className="py-3 border-b border-line flex flex-col sm:flex-row sm:justify-between gap-1">
                <span className="font-bold">{c.name}</span>
                <span className="text-sm text-muted sm:text-right shrink-0">{c.issuer} · {c.year}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-mist border-t border-line">
        <div className="wrap py-16 flex flex-col gap-8">
          <h2 className="text-3xl font-black">{t.quotesTitle}</h2>
          <div className="grid gap-5 md:grid-cols-2">
            {testimonials.map((q) => (
              <figure key={q.author} className="bg-white border border-navy p-7 flex flex-col gap-5">
                <blockquote className="text-lg leading-relaxed">“{q.quote}”</blockquote>
                <figcaption className="mt-auto text-sm text-muted">
                  <strong className="text-navy">{q.author}</strong> · {q.role}
                  {q.company ? `, ${q.company}` : ''}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
