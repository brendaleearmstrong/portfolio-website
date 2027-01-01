import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useLang } from '../i18n';
import { articles } from '../data/portfolio';
import Newsletter from '../components/Newsletter';
import { fmtDate } from '../lib/format';

export default function ArticleDetail() {
  const { id } = useParams<{ id: string }>();
  const { t, lang } = useLang();
  const article = articles.find((a) => a.id === id);
  if (!article) return <Navigate to="/blog" replace />;

  return (
    <>
      <section className="bg-navy text-white">
        <div className="wrap py-12 lg:py-16 max-w-4xl flex flex-col gap-5">
          <Link to="/blog" className="inline-flex items-center gap-2 text-fog hover:text-white font-bold self-start">
            <ArrowLeft size={18} aria-hidden="true" /> {t.backToBlog}
          </Link>
          <span className="font-mono text-sm text-berry-soft">{article.category} · {article.readTime} · {fmtDate(article.date, lang)}</span>
          <h1 className="text-4xl sm:text-5xl font-black leading-tight">{article.title}</h1>
          <p className="text-lg leading-relaxed text-fog">{article.excerpt}</p>
          {lang === 'no' && <p lang="nb" className="text-sm font-bold text-berry-soft">{t.inEnglish}</p>}
        </div>
      </section>
      <article lang="en" className="wrap max-w-4xl py-12">
        <img src={article.image} alt="" className="w-full aspect-[16/8] object-cover border border-navy mb-10" />
        {typeof article.content === 'string' && (
          <div className="article-content text-lg text-navy" dangerouslySetInnerHTML={{ __html: article.content }} />
        )}
      </article>
      <section className="wrap max-w-4xl pb-16">
        <Newsletter />
      </section>
    </>
  );
}
