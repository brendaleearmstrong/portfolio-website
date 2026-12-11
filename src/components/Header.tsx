import { useEffect, useState } from 'react';
import { useLang, LangToggle } from '../i18n';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const nav = [
  { to: '/work', label: 'My work' },
  { to: '/employers', label: 'Hire me' },
  { to: '/clients', label: 'Work with me' },
  { to: '/resources', label: 'Guides & blog' },
  { to: '/about', label: 'About me' },
];

export default function Header() {
  const { tr } = useLang();
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-rule bg-ink text-white">
      <div className="wrap flex items-center justify-between gap-6 py-4">
        <Link to="/" className="whitespace-nowrap text-[20px] font-extrabold tracking-tight text-white sm:text-[26px]">
          Brenda Armstrong<span className="text-berry-light">.</span>
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-8 text-[15px] font-medium lg:flex">
          {nav.map((n) => (
            <NavLink key={n.to} to={n.to} className={({ isActive }) => `py-2 hover:text-white ${isActive ? 'text-white underline decoration-berry-light decoration-2 underline-offset-8' : 'text-white/85'}`}>
              {tr(n.label)}
            </NavLink>
          ))}
          <LangToggle />
          <Link to="/contact" className="btn-berry min-h-[44px] px-5">{tr("Say hi!")}</Link>
        </nav>
        <div className="flex items-center gap-2 lg:hidden"><LangToggle />
        <button type="button" className="inline-flex h-11 w-11 items-center justify-center rounded-md lg:hidden" aria-label={open ? tr('Close menu') : tr('Open menu')} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
        </div>
      </div>
      {open && (
        <nav aria-label="Mobile" className="border-t border-slate-rule lg:hidden">
          <div className="wrap flex flex-col py-4">
            {nav.map((n) => (
              <NavLink key={n.to} to={n.to} className="py-3 text-lg font-semibold text-white">{tr(n.label)}</NavLink>
            ))}
            <Link to="/contact" className="btn-berry mt-4">{tr("Say hi!")}</Link>
          </div>
        </nav>
      )}
    </header>
  );
}
