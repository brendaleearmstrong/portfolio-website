import { Link } from 'react-router-dom';
import { useLang } from '../i18n';
import { articles } from '../data/portfolio';

const fmt = (d: string) => new Date(d).toLocaleDateString('en-CA', { year: 'numeric', month: 'long', day: 'numeric' });

export default function Blog() {
  const { tr, lang } = useLang();
  const [lead, ...rest] = articles;
  return (
    <>
      <section className="border-b border-slate-line bg-mist">
        <div className="wrap flex flex-col gap-6 pb-16 pt-16 lg:pb-20 lg:pt-20">
          <p className="kicker text-berry">{tr("Blog")}</p>
          <h1 className="h-display max-w-4xl text-[44px] md:text-[72px]">{tr("Notes from the build.")}</h1>
          <p className="max-w-2xl text-xl text-slate-body">{tr("What I'm learning about AI, vibe coding and digital transformation, written for people who have to make it work.")}</p>
        </div>
      </section>
      <section className="wrap py-20 lg:py-24">
        {lang === 'no' && <p className="mb-10 rounded-md bg-mist px-4 py-3 text-[15px] text-slate-body">{tr('Blog posts are in English.')}</p>}
        {lead && (
          <Link to={`/blog/${lead.id}`} className="group grid items-center gap-10 text-ink no-underline lg:grid-cols-[1.3fr_1fr]">
            <div className="aspect-[16/10] overflow-hidden rounded-xl bg-mist"><img src={lead.image} alt="" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]" /></div>
            <div className="flex flex-col gap-4">
              <span className="kicker text-berry">{lead.category} · {lead.readTime}</span>
              <h2 className="text-[34px] font-extrabold leading-tight tracking-tight group-hover:underline md:text-[44px]">{lead.title}</h2>
              <p className="text-lg text-slate-body">{lead.excerpt}</p>
              <span className="text-sm text-slate-muted">{fmt(lead.date)}</span>
            </div>
          </Link>
        )}
        <div className="mt-20 grid gap-x-8 gap-y-14 border-t border-slate-line pt-14 md:grid-cols-2">
          {rest.map((a) => (
            <Link key={a.id} to={`/blog/${a.id}`} className="group flex flex-col gap-3 text-ink no-underline">
              <div className="aspect-[16/10] overflow-hidden rounded-lg bg-mist"><img src={a.image} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]" /></div>
              <span className="kicker text-[12px] text-berry">{a.category} · {a.readTime}</span>
              <h2 className="text-2xl font-bold leading-snug group-hover:underline">{a.title}</h2>
              <p className="text-slate-body">{a.excerpt}</p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
