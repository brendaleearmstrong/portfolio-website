import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { useLang } from '../i18n';
import { work } from '../data/work';
import { StatusTag, WorkTile } from '../components/WorkCard';

export default function WorkDetail() {
  const { id } = useParams<{ id: string }>();
  const { t, pick } = useLang();
  const item = work.find((w) => w.id === id);
  if (!item) return <Navigate to="/work" replace />;

  const idx = work.indexOf(item);
  const next = work[(idx + 1) % work.length];

  return (
    <>
      <section className="bg-navy text-white">
        <div className="wrap py-12 lg:py-16 flex flex-col gap-6">
          <Link to="/work" className="inline-flex items-center gap-2 text-fog hover:text-white font-bold self-start">
            <ArrowLeft size={18} aria-hidden="true" /> {t.backToWork}
          </Link>
          <div className="flex flex-wrap items-center gap-3">
            <StatusTag status={item.status} />
            <span className="font-mono text-sm text-fog">{pick(item.type)} · {item.year}</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-black leading-[1.02] max-w-4xl break-words">{item.name}</h1>
          <p className="text-lg sm:text-xl leading-relaxed text-fog max-w-3xl">{pick(item.summary)}</p>
          {item.links[0] && item.status === 'live' && (
            <a href={item.links[0].url} target="_blank" rel="noopener noreferrer" className="btn-berry self-start min-h-[52px]">
              {t.visitSite} <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          )}
        </div>
      </section>

      <section className="wrap py-14 flex flex-col gap-12">
        {item.videoUrl ? (
          <div className="aspect-video border border-navy bg-navy">
            <iframe src={item.videoUrl} title={`${item.name} demo`} className="w-full h-full" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
          </div>
        ) : item.image ? (
          <img src={item.image} alt={`${item.name} screenshot`} className="w-full border border-navy" />
        ) : (
          <div className="aspect-[16/6] border border-navy">
            <WorkTile item={item} />
          </div>
        )}

        <div className="flex flex-col lg:flex-row gap-10">
          <div className="lg:flex-[1.6] text-lg leading-relaxed text-navy">
            <p>{pick(item.body)}</p>
          </div>
          <dl className="lg:flex-1 border-t-2 border-navy flex flex-col">
            <div className="py-4 border-b border-line">
              <dt className="kicker mb-1">{t.myRole}</dt>
              <dd className="font-medium">{pick(item.role)}</dd>
            </div>
            <div className="py-4 border-b border-line">
              <dt className="kicker mb-2">{t.stack}</dt>
              <dd className="flex flex-wrap gap-2">
                {item.stack.map((s) => (
                  <span key={s} className="border border-navy px-2.5 py-1 text-sm font-medium">{s}</span>
                ))}
              </dd>
            </div>
            {item.links.length > 0 && (
              <div className="py-4 border-b border-line">
                <dt className="kicker mb-2">{t.links}</dt>
                <dd className="flex flex-col gap-2">
                  {item.links.map((l) => (
                    <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-bold text-berry hover:text-berry-dark">
                      {pick(l.label)} <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  ))}
                </dd>
              </div>
            )}
          </dl>
        </div>

        <Link to={`/work/${next.id}`} className="border-2 border-navy p-6 flex items-center justify-between gap-4 hover:bg-berry-blush">
          <span className="flex flex-col min-w-0">
            <span className="kicker">{t.viewProject}</span>
            <span className="text-2xl font-extrabold break-words">{next.name}</span>
          </span>
          <span aria-hidden="true" className="text-3xl">→</span>
        </Link>
      </section>
    </>
  );
}
