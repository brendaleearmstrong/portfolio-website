import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Work } from '../data/work';
import { useLang } from '../i18n';

export function StatusTag({ status }: { status: Work['status'] }) {
  const { t } = useLang();
  const label = status === 'live' ? t.live : status === 'brand' ? t.brandStatus : status === 'led' ? t.led : t.demo;
  return (
    <span className="inline-flex items-center gap-2 bg-white text-navy text-xs font-bold px-2.5 py-1.5">
      {status === 'live' && <span aria-hidden="true" className="w-2 h-2 bg-[#1F9D63] inline-block" />}
      {label}
    </span>
  );
}

export function WorkTile({ item }: { item: Work }) {
  const { pick } = useLang();
  return (
    <div className="w-full h-full bg-navy text-white flex flex-col justify-end p-6 gap-2">
      <span aria-hidden="true" className="w-10 h-2 bg-berry" />
      <span className="text-2xl sm:text-3xl font-black leading-tight">{item.tile ? pick(item.tile) : item.name}</span>
    </div>
  );
}

export default function WorkCard({ item }: { item: Work }) {
  const { pick, t } = useLang();
  return (
    <article className="group flex flex-col border border-navy bg-white min-w-0">
      <Link to={`/work/${item.id}`} className="block relative aspect-[16/10] overflow-hidden bg-mist border-b border-navy" tabIndex={-1} aria-hidden="true">
        {item.image ? (
          <img src={item.image} alt="" loading="lazy" className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]" />
        ) : (
          <WorkTile item={item} />
        )}
        <span className="absolute left-3 top-3">
          <StatusTag status={item.status} />
        </span>
      </Link>
      <div className="p-6 flex flex-col gap-3 flex-grow">
        <span className="font-mono text-xs text-berry">{pick(item.type)} · {item.year}</span>
        <h3 className="text-2xl font-extrabold leading-tight break-words">
          <Link to={`/work/${item.id}`} className="hover:text-berry">
            {item.name}
          </Link>
        </h3>
        <p className="text-[15px] leading-relaxed text-muted">{pick(item.summary)}</p>
        <Link to={`/work/${item.id}`} className="mt-auto pt-2 inline-flex items-center gap-2 font-bold text-berry hover:text-berry-dark">
          {t.viewProject} <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
