import { Link } from 'react-router-dom';
import { useLang } from '../i18n';

export default function NotFound() {
  const { t } = useLang();
  return (
    <section className="wrap py-24 flex flex-col gap-6 items-start">
      <span className="kicker">404</span>
      <h1 className="text-5xl font-black">{t.notFound}</h1>
      <Link to="/" className="btn-navy">{t.goHome}</Link>
    </section>
  );
}
