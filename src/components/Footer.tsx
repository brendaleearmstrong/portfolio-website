import { Link } from 'react-router-dom';
import { Github, Linkedin } from 'lucide-react';
import { personalInfo } from '../data/portfolio';
import { useLang } from '../i18n';

export default function Footer() {
  const { t } = useLang();
  return (
    <footer className="bg-navy text-fog">
      <div className="wrap py-14 grid gap-10 md:grid-cols-3">
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-3 text-white">
            <span className="w-10 h-10 bg-berry flex items-center justify-center font-black">BA</span>
            <span className="font-extrabold text-lg">Brenda Armstrong</span>
          </div>
          <p className="text-sm leading-relaxed max-w-xs">
            {t.h1a} {t.h1b}
          </p>
        </div>
        <nav aria-label="Footer" className="flex flex-col gap-2 text-sm">
          <Link to="/work" className="hover:text-white">{t.navWork}</Link>
          <Link to="/#services" className="hover:text-white">{t.navServices}</Link>
          <Link to="/blog" className="hover:text-white">{t.navBlog}</Link>
          <Link to="/#tools" className="hover:text-white">{t.navTools}</Link>
          <Link to="/about" className="hover:text-white">{t.navAbout}</Link>
          <Link to="/contact" className="hover:text-white">{t.navCta}</Link>
        </nav>
        <div className="flex flex-col gap-3 text-sm">
          <a href={`https://${personalInfo.linkedin}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-white">
            <Linkedin size={18} aria-hidden="true" /> LinkedIn
          </a>
          <a href={`https://${personalInfo.github}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-white">
            <Github size={18} aria-hidden="true" /> GitHub
          </a>
          <a href="https://livera-labs.com" target="_blank" rel="noopener noreferrer" className="hover:text-white">
            Livera Labs Inc.
          </a>
        </div>
      </div>
      <div className="border-t border-navy-2">
        <div className="wrap py-5 flex flex-col sm:flex-row justify-between gap-2 text-sm">
          <span>
            © {new Date().getFullYear()} Brenda Armstrong · BrendaArmstrong.ca · {t.rights}
          </span>
          <span>{t.footer}</span>
        </div>
      </div>
    </footer>
  );
}
