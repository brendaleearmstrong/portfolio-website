import { useParams, Link } from 'react-router-dom';
import { useLang } from '../i18n';
import { ArrowLeft } from 'lucide-react';
import { articles } from '../data/portfolio';
import NotFound from './NotFound';
import HireCta from '../components/HireCta';

const fmt = (d: string) => new Date(d).toLocaleDateString('en-CA', { year: 'numeric', month: 'long', day: 'numeric' });

export default function ArticleDetail() {
  const { tr } = useLang();
  const { id } = useParams<{ id: string }>();
  const article = articles.find((a) => a.id === id);
  if (!article) return <NotFound />;
  const more = articles.filter((a) => a.id !== article.id).slice(0, 2);

  return (
    <>
      <article>
        <header className="border-b border-slate-line bg-mist">
          <div className="wrap flex max-w-[900px] flex-col gap-6 pb-16 pt-10">
            <Link to="/blog" className="inline-flex items-center gap-2 self-start text-[15px] font-semibold text-slate-muted hover:text-ink"><ArrowLeft size={18} aria-hidden="true" /> {tr("All posts")}</Link>
            <span className="kicker text-berry">{article.category} · {article.readTime}</span>
            <h1 className="text-[38px] font-extrabold leading-[1.05] tracking-tight md:text-[56px]">{article.title}</h1>
            <p className="text-xl text-slate-body">{article.excerpt}</p>
            <p className="text-[15px] text-slate-body">{tr('By Brenda Armstrong')} · {fmt(article.date)}</p>
          </div>
        </header>
        <div className="wrap max-w-[900px]">
          <img src={article.image} alt="" className="-mt-px aspect-[16/8] w-full rounded-b-xl object-cover" />
          <div className="article-content py-14 text-lg text-slate-body" dangerouslySetInnerHTML={{ __html: (article.content as string) || '' }} />
        </div>
      </article>
      {more.length > 0 && (
        <section className="border-t border-slate-line">
          <div className="wrap grid gap-8 py-16 md:grid-cols-2">
            {more.map((a) => (
              <Link key={a.id} to={`/blog/${a.id}`} className="group flex flex-col gap-2 text-ink no-underline">
                <span className="kicker text-[12px] text-berry">{tr("Read next")}</span>
                <span className="text-2xl font-bold leading-snug group-hover:underline">{a.title}</span>
              </Link>
            ))}
          </div>
        </section>
      )}
      <HireCta />
    </>
  );
}
