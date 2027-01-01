import { useState } from 'react';
import { useLang } from '../i18n';
import { work, WorkCat } from '../data/work';
import WorkCard from '../components/WorkCard';

type Filter = 'all' | WorkCat;

export default function Work() {
  const { t } = useLang();
  const [filter, setFilter] = useState<Filter>('all');
  const filters: [Filter, string][] = [
    ['all', t.fAll],
    ['apps', t.fApps],
    ['ai', t.fAi],
    ['websites', t.fWeb],
    ['ecommerce', t.fEcom],
    ['brand', t.fBrand],
    ['leadership', t.fLead],
  ];
  const items = work.filter((w) => filter === 'all' || w.cats.includes(filter));

  return (
    <>
      <section className="bg-navy text-white">
        <div className="wrap py-16 lg:py-20 flex flex-col gap-4">
          <span className="font-mono text-[13px] text-berry-soft">{t.workKicker}</span>
          <h1 className="text-5xl sm:text-6xl font-black leading-none">{t.workTitle}</h1>
          <p className="text-lg leading-relaxed text-fog max-w-2xl">{t.workSub}</p>
        </div>
      </section>
      <section className="bg-mist">
        <div className="wrap py-14 flex flex-col gap-8">
          <div role="group" aria-label={t.filterLabel} className="flex flex-wrap self-start border border-navy bg-white">
            {filters.map(([id, label]) => (
              <button
                key={id}
                type="button"
                aria-pressed={filter === id}
                onClick={() => setFilter(id)}
                className={`min-h-[44px] px-4 text-sm font-bold ${filter === id ? 'bg-navy text-white' : 'text-navy hover:bg-berry-blush'}`}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {items.map((w) => (
              <WorkCard key={w.id} item={w} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
