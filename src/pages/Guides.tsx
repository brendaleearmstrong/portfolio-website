import { Link } from 'react-router-dom';
import { useLang } from '../i18n';
import { ArrowRight } from 'lucide-react';
import { articles } from '../data/portfolio';

const guides = [
  { kind: 'eBook', title: 'Digital transformation for small businesses', blurb: 'A step-by-step plan for using AI and modern tools to compete with bigger players.', bg: '#0D1430' },
  { kind: 'Guide', title: 'The vibe coding playbook', blurb: 'From your first AI-built prototype to a production app with a real database and integrations.', bg: '#8C1D40' },
  { kind: 'Guide', title: 'Getting started in AI training work', blurb: 'What the work involves, how platforms pay, and how to tell the good ones from the rest.', bg: '#0F5B5B' },
];

export default function Guides() {
  const { tr } = useLang();
  return (
    <>
      <section className="border-b border-slate-line bg-mist">
        <div className="wrap flex flex-col gap-6 pb-16 pt-16 lg:pb-20 lg:pt-20">
          <p className="kicker text-berry">{tr("eBooks & Guides")}</p>
          <h1 className="h-display max-w-4xl text-[44px] md:text-[72px]">{tr("Playbooks from the work I actually do.")}</h1>
          <p className="max-w-2xl text-xl text-slate-body">{tr("Practical, plain-language guides on AI, building products and digital growth. Free to download.")}</p>
        </div>
      </section>
      <section className="wrap py-20 lg:py-24">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {guides.map((g) => (
            <article key={g.title} className="flex flex-col gap-4">
              <div className="flex aspect-[3/4] flex-col justify-between rounded-lg p-8 text-white" style={{ background: g.bg }}>
                <span className="kicker text-white/80">{tr(g.kind)} · Brenda Armstrong</span>
                <span className="text-[34px] font-extrabold leading-[1.02] tracking-tight">{tr(g.title)}</span>
              </div>
              <span className="kicker text-[12px] text-berry">{tr(g.kind)} · {tr('Coming soon')}</span>
              <h2 className="text-2xl font-bold leading-tight">{tr(g.title)}</h2>
              <p className="text-slate-body">{tr(g.blurb)}</p>
              <Link to="/contact?type=guides" className="inline-flex items-center gap-2 font-bold">{tr("Get it when it's out")} <ArrowRight size={18} aria-hidden="true" /></Link>
            </article>
          ))}
        </div>
        <div className="mt-20 rounded-xl bg-mist p-8 md:p-12">
          <h2 className="text-[30px] font-extrabold tracking-tight">{tr("Can't wait? Start with the blog.")}</h2>
          <p className="mt-2 text-slate-body">{tr("These guides grow out of my most-read posts.")}</p>
          <ul className="mt-6 flex flex-col">
            {articles.map((a) => (
              <li key={a.id} className="border-t border-slate-line"><Link to={`/blog/${a.id}`} className="flex items-center justify-between gap-4 py-4 text-lg font-semibold hover:underline">{a.title}<ArrowRight size={18} className="shrink-0" aria-hidden="true" /></Link></li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
