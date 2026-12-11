import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="wrap flex min-h-[60vh] flex-col items-start justify-center gap-6 py-24">
      <p className="kicker text-berry">404</p>
      <h1 className="h-display text-[48px] md:text-[72px]">That page has moved.</h1>
      <p className="max-w-xl text-xl text-slate-body">The site has a new layout. Everything is still here.</p>
      <div className="flex flex-wrap gap-3"><Link to="/work" className="btn-berry">See my work</Link><Link to="/" className="btn-ghost">Go home</Link></div>
    </section>
  );
}
