import { Link } from 'react-router-dom';
import { useLang } from '../i18n';
import { ArrowRight } from 'lucide-react';

const paths = [
  { to: '/employers', k: 'Hiring?', t: 'Hire me', d: 'Roles I fit, experience, certifications and recommendations.' },
  { to: '/clients', k: 'Got a project?', t: 'Work with me', d: 'Services, and the ways to work with me.' },
  { to: '/work', k: 'Just curious?', t: 'My work', d: 'The products, brands and stores I build.' },
];

export default function About() {
  const { tr } = useLang();
  return (
    <>
      <section className="bg-mist">
        <div className="wrap grid items-center gap-12 py-16 lg:grid-cols-[1.3fr_1fr] lg:py-24">
          <div className="flex flex-col gap-6">
            <p className="kicker text-berry">{tr("About me")}</p>
            <h1 className="h-display text-[44px] [text-wrap:balance] md:text-[68px]">{tr("Marketer by training. Developer by choice. Builder by nature.")}</h1>
            <p className="max-w-2xl text-xl text-slate-body">{tr("I've worked in digital since 2002. I've run e-commerce for a major tourist attraction, grown a company's web traffic by 140% and led a $3.8M brand and communications budget. Along the way I learned to build what I was selling, so I went back to school for full-stack development and DevOps.")}</p>
            <p className="max-w-2xl text-xl text-slate-body">{tr("Today I run Livera Labs Inc., building e-commerce and lifestyle products, and I help train and evaluate AI models. I'm a Canadian living in Norway, and I work with teams anywhere in the world.")}</p>
          </div>
          <img src="/brenda-portrait.jpg" alt="Brenda Armstrong" className="mx-auto block aspect-[4/5] w-full max-w-[420px] rounded-xl object-cover object-[55%_0%] lg:mr-0" />
        </div>
      </section>
      <section className="wrap grid gap-5 py-20 md:grid-cols-3">
        {paths.map((p) => (
          <Link key={p.to} to={p.to} className="group flex flex-col gap-3 rounded-xl border-[1.5px] border-ink p-8 text-ink no-underline hover:bg-ink hover:text-white">
            <span className="kicker text-berry group-hover:text-berry-light">{tr(p.k)}</span>
            <span className="text-3xl font-extrabold tracking-tight">{tr(p.t)}</span>
            <span className="text-slate-body group-hover:text-slate-night">{tr(p.d)}</span>
            <ArrowRight className="mt-auto" size={22} aria-hidden="true" />
          </Link>
        ))}
      </section>
    </>
  );
}
