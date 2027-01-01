import { Link } from 'react-router-dom';
import { useLang } from '../i18n';
import { articles } from '../data/portfolio';
import Newsletter from '../components/Newsletter';
import { fmtDate } from '../lib/format';

export default function Blog() {
  const { t, lang } = useLang();
  return (
    <>
      <section className="bg-navy text-white">
        <div className="wrap py-16 lg:py-20 flex flex-col gap-4 max-w-4xl">
          <span className="font-mono text-[13px] text-berry-soft">{t.blogKicker}</span>
          <h1 className="text-5xl sm:text-6xl font-black leading-none">{t.blogTitle}</h1>
          <p className="text-lg leading-relaxed text-fog max-w-2xl">{t.blogSub}</p>
        </div>
      </section>
      <section className="wrap py-14 flex flex-col gap-10">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((a) => (
            <Link key={a.id} to={`/blog/${a.id}`} className="group border border-navy flex flex-col">
              <div className="aspect-[16/10] overflow-hidden border-b border-navy bg-mist">
                <img src={a.image} alt="" loading="lazy" className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500" />
              </div>
              <div className="p-6 flex flex-col gap-3 flex-grow">
                <span className="font-mono text-xs text-berry">{a.category} · {a.readTime} · {fmtDate(a.date, lang)}</span>
                <h2 className="text-xl font-extrabold leading-snug group-hover:text-berry">{a.title}</h2>
                <p className="text-[15px] leading-relaxed text-muted">{a.excerpt}</p>
                <span className="mt-auto font-bold text-berry">{t.readMore} →</span>
              </div>
            </Link>
          ))}
        </div>
        <Newsletter />
      </section>
    </>
  );
}
