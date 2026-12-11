import { Link } from 'react-router-dom';

export default function HireCta() {
  return (
    <section className="bg-ink pb-24 pt-28 text-white">
      <div className="wrap flex flex-col gap-8">
        <p className="kicker text-berry-light">Ready when you are</p>
        <h2 className="h-display max-w-5xl text-[44px] md:text-[72px] lg:text-[104px]">
          Let's build something that <em className="font-medium italic text-berry-light">works.</em>
        </h2>
        <p className="max-w-2xl text-xl text-slate-night">Hiring for a role or dreaming up a project? Send me a note. I reply within a day, and I love a good brief.</p>
        <div className="flex flex-wrap gap-3">
          <Link to="/contact?type=role" className="btn-white">Hire me!</Link>
          <Link to="/contact?type=project" className="btn-berry">Start a project</Link>
        </div>
      </div>
    </section>
  );
}
