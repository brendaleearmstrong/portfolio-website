import { Link } from 'react-router-dom';
import { useLang } from '../i18n';
import { ArrowRight } from 'lucide-react';
import { articles } from '../data/portfolio';

export default function Resources() {
  const { tr } = useLang();
  return (
    <>
      <section className="border-b border-slate-line bg-mist">
        <div className="wrap flex flex-col gap-6 pb-14 pt-16 lg:pt-20">
          <p className="kicker text-berry">{tr("Guides & blog")}</p>
          <h1 className="h-display max-w-4xl text-[44px] [text-wrap:balance] md:text-[68px]">{tr("Free reading, no jargon.")}</h1>
          <p className="max-w-2xl text-xl text-slate-body">{tr("What I've learned about AI, building products and growing online, written so you can actually use it.")}</p>
        </div>
      </section>
      <section className="wrap grid gap-16 py-20 lg:grid-cols-2">
        <div className="flex flex-col gap-6">
          <div className="flex items-end justify-between gap-4"><h2 className="text-[34px] font-extrabold tracking-tight md:text-[44px]">{tr("eBooks & Guides")}</h2><Link to="/guides" className="inline-flex items-center gap-2 font-bold">{tr("All guides")} <ArrowRight size={18} aria-hidden="true" /></Link></div>
          <p className="text-slate-body">{tr("Downloadable playbooks on digital transformation, vibe coding and AI training work. The first ones are coming soon.")}</p>
          <Link to="/guides" className="flex aspect-[16/9] flex-col justify-end rounded-xl bg-ink p-8 text-white no-underline">
            <span className="kicker text-berry-light">{tr("Coming soon")}</span>
            <span className="mt-2 text-3xl font-extrabold tracking-tight">{tr("See what's on the way")}</span>
          </Link>
        </div>
        <div className="flex flex-col gap-6">
          <div className="flex items-end justify-between gap-4"><h2 className="text-[34px] font-extrabold tracking-tight md:text-[44px]">{tr("Blog")}</h2><Link to="/blog" className="inline-flex items-center gap-2 font-bold">{tr("All posts")} <ArrowRight size={18} aria-hidden="true" /></Link></div>
          <ul className="flex flex-col">
            {articles.map((a) => (
              <li key={a.id} className="border-t border-slate-line last:border-b">
                <Link to={`/blog/${a.id}`} className="flex flex-col gap-1 py-5 text-ink no-underline hover:underline">
                  <span className="text-sm text-slate-muted">{a.category} · {a.readTime}</span>
                  <span className="text-xl font-bold leading-snug">{a.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
