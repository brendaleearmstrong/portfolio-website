import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useLang } from '../i18n';
import LangToggle from './LangToggle';

export default function Header() {
  const [open, setOpen] = useState(false);
  const { t } = useLang();

  const links = [
    { to: '/work', label: t.navWork },
    { to: '/#services', label: t.navServices },
    { to: '/blog', label: t.navBlog },
    { to: '/#tools', label: t.navTools },
    { to: '/about', label: t.navAbout },
  ];

  return (
    <header className="sticky top-0 z-50 bg-navy text-white border-b border-navy-2">
      <nav aria-label="Main" className="wrap flex items-center justify-between gap-4 py-3">
        <Link to="/" className="flex items-center gap-3 text-white no-underline" onClick={() => setOpen(false)}>
          <span className="w-10 h-10 bg-berry flex items-center justify-center font-black text-base tracking-wide">BA</span>
          <span className="font-extrabold text-lg">Brenda Armstrong</span>
        </Link>

        <div className="hidden lg:flex items-center gap-6 text-[15px] font-medium">
          {links.map((l) =>
            l.to.includes('#') ? (
              <Link key={l.to} to={l.to} className="hover:text-berry-soft">
                {l.label}
              </Link>
            ) : (
              <NavLink key={l.to} to={l.to} className={({ isActive }) => (isActive ? 'text-berry-soft' : 'hover:text-berry-soft')}>
                {l.label}
              </NavLink>
            )
          )}
          <LangToggle />
          <Link to="/contact" className="btn-berry min-h-[44px] px-5">
            {t.navCta}
          </Link>
        </div>

        <div className="flex lg:hidden items-center gap-3">
          <LangToggle />
          <button
            type="button"
            className="w-11 h-11 flex items-center justify-center border border-navy-3"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label={t.menu}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="lg:hidden border-t border-navy-2">
          <div className="wrap py-4 flex flex-col">
            {links.map((l) => (
              <Link key={l.to} to={l.to} onClick={() => setOpen(false)} className="py-3 text-lg font-bold border-b border-navy-2">
                {l.label}
              </Link>
            ))}
            <Link to="/contact" onClick={() => setOpen(false)} className="btn-berry mt-4">
              {t.navCta}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
