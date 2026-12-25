import { Link } from 'react-router-dom';
import { useLang } from '../i18n';
import { ArrowRight, Download } from 'lucide-react';
import { experience, education, certifications, publicTestimonials, disciplines } from '../data/portfolio';
import HireCta from '../components/HireCta';

const roles = ['Digital Product Manager', 'E-commerce Manager', 'Full-Stack Developer', 'Digital Marketing / Growth Lead', 'AI Operations & Automation', 'Digital Project Manager'];
const results = [
  { figure: '+140%', label: 'web traffic after a multi-site website rebuild' },
  { figure: '+55%', label: 'more leads from integrated campaigns' },
  { figure: '$3.8M', label: 'annual brand and communications budget led' },
  { figure: '45%', label: 'better retention from a digital-first onboarding programme' },
];

export default function Employers() {
  const { tr } = useLang();
  return (
    <>
      <section className="border-b border-slate-line bg-mist">
        <div className="wrap grid items-end gap-12 pt-16 lg:grid-cols-[1.4fr_1fr] lg:pt-20">
          <div className="flex flex-col gap-6 pb-14">
            <p className="kicker text-berry">{tr("Hire me")}</p>
            <h1 className="h-display text-[44px] [text-wrap:balance] md:text-[68px]">{tr("Need someone who can plan it, build it and sell it? Hi.")}</h1>
            <p className="max-w-2xl text-xl text-slate-body">{tr("I'm looking for a full-time team where marketing, product and engineering sit at the same table. I'll bring the strategy, the code and the good energy. Remote, or from Norway.")}</p>
            <div className="flex flex-wrap gap-3">
              <Link to="/contact?type=role" className="btn-berry">{tr("Hire me!")}</Link>
              <a href="#" className="btn-ghost gap-2"><Download size={18} aria-hidden="true" />{tr("Download my CV")}</a>
            </div>
          </div>
          <div className="flex flex-col gap-3 pb-14">
            <p className="kicker text-slate-soft">{tr("Roles I'd thrive in")}</p>
            <ul className="flex flex-col">
              {roles.map((r) => <li key={r} className="border-t border-slate-line py-3 text-lg font-semibold">{tr(r)}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section aria-label={tr("Results")} className="border-b border-slate-line">
        <div className="wrap grid grid-cols-2 lg:grid-cols-4">
          {results.map((r) => (
            <div key={r.figure} className="flex flex-col gap-1 py-8 pr-6">
              <span className="text-[40px] font-extrabold leading-none tracking-tight">{r.figure}</span>
              <span className="text-[15px] text-slate-muted">{tr(r.label)}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap py-24">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col gap-3.5"><p className="kicker text-berry">{tr("What I bring")}</p><h2 className="h-section">{tr("Six skills, one hire (great value!)")}</h2></div>
          <Link to="/work" className="inline-flex items-center gap-2 font-bold">{tr("See the work")} <ArrowRight size={18} aria-hidden="true" /></Link>
        </div>
        <div className="grid gap-px overflow-hidden rounded-xl border border-slate-line bg-slate-line md:grid-cols-2 lg:grid-cols-3">
          {disciplines.map((d) => (
            <div key={d.id} className="flex flex-col gap-2 bg-white p-7">
              <h3 className="text-xl font-extrabold tracking-tight">{tr(d.label)}</h3>
              <p className="text-[15px] text-slate-body">{tr(d.description)}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap pb-24">
        <div className="mb-10 flex flex-col gap-3.5"><p className="kicker text-berry">{tr("Experience")}</p><h2 className="h-section">{tr("20+ years in digital")}</h2></div>
        <ol className="border-t-2 border-ink">
          {experience.map((e) => (
            <li key={e.id} className="grid gap-x-12 gap-y-4 border-b border-slate-line py-10 lg:grid-cols-[1fr_1.6fr]">
              <div className="flex flex-col gap-1">
                <span className="text-[15px] font-semibold text-berry">{e.period}</span>
                <h3 className="text-2xl font-extrabold leading-tight tracking-tight">{e.title}</h3>
                <span className="text-lg text-slate-body">{e.company}{e.budget ? ` · ${e.budget}` : ''}</span>
              </div>
              <ul className="flex flex-col gap-2.5 text-slate-body">
                {(e.achievements || e.responsibilities).map((r) => <li key={r} className="flex gap-3"><span aria-hidden="true" className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full bg-berry" />{r}</li>)}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-mist py-24">
        <div className="wrap grid gap-16 lg:grid-cols-[1fr_1.6fr]">
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-3.5"><p className="kicker text-berry">{tr("Education")}</p><h2 className="text-[34px] font-extrabold leading-none tracking-tight md:text-[44px]">{tr("Diplomas & certificates")}</h2></div>
            <ul className="flex flex-col">
              {education.map((ed) => (
                <li key={ed.field} className="border-t border-slate-line py-5">
                  <p className="text-lg font-bold">{ed.degree}, {ed.field}</p>
                  <p className="text-[15px] text-slate-muted">{ed.institution} · {ed.year}</p>
                  {ed.description && <p className="mt-1 text-[15px] text-slate-body">{ed.description}</p>}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-3.5"><p className="kicker text-berry">{tr("Certifications")}</p><h2 className="text-[34px] font-extrabold leading-none tracking-tight md:text-[44px]">{certifications.length} {tr('and counting')}</h2></div>
            <ul className="grid gap-px overflow-hidden rounded-lg border border-slate-line bg-slate-line sm:grid-cols-2">
              {certifications.map((c) => (
                <li key={c.name + c.year} className="bg-white p-5"><p className="font-bold leading-snug">{c.name}</p><p className="mt-1 text-sm text-slate-muted">{c.issuer} · {c.year}</p></li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="recommendations" className="wrap py-24">
        <div className="mb-12 flex flex-col gap-3.5"><p className="kicker text-berry">{tr("Recommendations")}</p><h2 className="h-section">{tr("Kind words")}</h2></div>
        <div className="columns-1 gap-10 md:columns-2">
          {publicTestimonials.map((t) => (
            <figure key={t.author} className="mb-10 break-inside-avoid border-t-2 border-ink pt-6">
              <blockquote className="text-lg leading-relaxed text-slate-body">“{t.quote}”</blockquote>
              <figcaption className="mt-5 text-[15px]"><span className="block font-bold">{t.author}</span><span className="text-slate-muted">{t.role}{t.company ? `, ${t.company}` : ''}</span></figcaption>
            </figure>
          ))}
        </div>
      </section>
      <HireCta />
    </>
  );
}
