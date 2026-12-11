import { Link } from 'react-router-dom';
import { experience, education, certifications, publicTestimonials } from '../data/portfolio';
import HireCta from '../components/HireCta';

export default function About() {
  return (
    <>
      <section className="overflow-hidden bg-ink text-white">
        <div className="wrap flex flex-wrap items-stretch gap-12 pt-14">
          <div className="flex min-w-0 flex-[999_1_520px] flex-col justify-center gap-6 pb-16">
            <p className="kicker text-berry-light">About</p>
            <h1 className="h-display text-[44px] md:text-[72px]">Marketer by training. Developer by choice. Builder by nature.</h1>
            <p className="max-w-2xl text-xl text-slate-night">I've worked in digital since 2002. I've run e-commerce for a major tourist attraction, grown a company's web traffic by 140% and led a $3.8M brand and communications budget. Along the way I learned to build what I was selling, so I went back to school for full-stack development and DevOps.</p>
            <p className="max-w-2xl text-xl text-slate-night">Today I run Livera Labs Inc., a company building e-commerce and lifestyle apps, and I train and evaluate AI models. I'm Canadian, based in Norway, and I work with teams anywhere.</p>
            <div className="flex flex-wrap gap-3"><Link to="/contact?type=role" className="btn-berry">Hire me!</Link><Link to="/work" className="btn-ghost-light">See my work</Link></div>
          </div>
          <div className="flex-[1_1_320px] self-end lg:max-w-[420px]"><img src="/brenda-portrait.jpg" alt="Brenda Armstrong" className="block aspect-[4/5] w-full rounded-t-lg object-cover object-[55%_0%]" /></div>
        </div>
      </section>

      <section className="wrap py-24">
        <div className="mb-10 flex flex-col gap-3.5"><p className="kicker text-berry">Experience</p><h2 className="h-section">Where I've done the work</h2></div>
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
            <div className="flex flex-col gap-3.5"><p className="kicker text-berry">Education</p><h2 className="text-[34px] font-extrabold leading-none tracking-tight md:text-[44px]">Diplomas &amp; certificates</h2></div>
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
            <div className="flex flex-col gap-3.5"><p className="kicker text-berry">Certifications</p><h2 className="text-[34px] font-extrabold leading-none tracking-tight md:text-[44px]">{certifications.length} and counting</h2></div>
            <ul className="grid gap-px overflow-hidden rounded-lg border border-slate-line bg-slate-line sm:grid-cols-2">
              {certifications.map((c) => (
                <li key={c.name + c.year} className="bg-white p-5">
                  <p className="font-bold leading-snug">{c.name}</p>
                  <p className="mt-1 text-sm text-slate-muted">{c.issuer} · {c.year}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="testimonials" className="wrap py-24">
        <div className="mb-12 flex flex-col gap-3.5"><p className="kicker text-berry">Recommendations</p><h2 className="h-section">What people say</h2></div>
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
