import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { path: '/about', label: 'About' },
    { path: '/portfolio', label: 'Work' },
    { path: '/expertise', label: 'Expertise' },
    { path: '/articles', label: 'Insights' },
    { path: '/contact', label: 'Contact' }
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-black/10">
      <nav className="max-w-[1400px] mx-auto px-8 lg:px-16">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="group flex items-center gap-3">
            <img
              src="/ba-icon copy.png"
              alt="BA"
              className="w-10 h-10 border-2 border-black/10 group-hover:border-black/30 transition-all"
            />
            <div className="flex flex-col">
              <span className="font-display text-xl font-semibold tracking-tight">
                Brenda Armstrong
              </span>
              <span className="text-xs text-black/50 font-medium">
                Digital Experience Architect
              </span>
            </div>
          </Link>

          <div className="hidden lg:flex items-center gap-12">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`relative text-sm font-medium transition-colors ${
                  isActive(link.path)
                    ? 'text-black'
                    : 'text-black/50 hover:text-black'
                }`}
              >
                {link.label}
                {isActive(link.path) && (
                  <span className="absolute -bottom-5 left-0 right-0 h-[2px] bg-black"></span>
                )}
              </Link>
            ))}
          </div>

          <button
            className="lg:hidden p-2 hover:bg-black/5 transition-colors"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isOpen && (
          <div className="lg:hidden py-8 space-y-6 border-t border-black/10">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`block text-lg font-medium transition-colors ${
                  isActive(link.path)
                    ? 'text-black'
                    : 'text-black/50'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </nav>
    </header>
  );
}
