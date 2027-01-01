import { useLang, Lang } from '../i18n';

export default function LangToggle() {
  const { lang, setLang, t } = useLang();
  const opts: Lang[] = ['en', 'no'];
  return (
    <div role="group" aria-label={`${t.langLabel} / Language`} className="flex border border-navy-3">
      {opts.map((o) => (
        <button
          key={o}
          type="button"
          aria-pressed={lang === o}
          onClick={() => setLang(o)}
          className={`min-w-[44px] min-h-[44px] text-sm font-bold ${lang === o ? 'bg-white text-navy' : 'text-white hover:bg-navy-2'}`}
        >
          {o.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
