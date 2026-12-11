import { Link } from 'react-router-dom';
import { useLang } from '../i18n';

export default function HireCta() {
  const { tr } = useLang();
  return (
    <section className="bg-ink pb-24 pt-28 text-white">
      <div className="wrap flex flex-col gap-8">
        <p className="kicker text-berry-light">{tr("Ready when you are")}</p>
        <h2 className="h-display max-w-5xl text-[44px] md:text-[72px] lg:text-[104px]">
          {tr("Let's build something that")} <em className="font-medium italic text-berry-light">{tr("works.")}</em>
        </h2>
        <p className="max-w-2xl text-xl text-slate-night">{tr("Hiring for a role or dreaming up a project? Send me a note. I reply within a day, and I love a good brief.")}</p>
        <div className="flex flex-wrap gap-3">
          <Link to="/contact?type=role" className="btn-white">{tr("Hire me!")}</Link>
          <Link to="/contact?type=project" className="btn-berry">{tr("Start a project")}</Link>
        </div>
      </div>
    </section>
  );
}
