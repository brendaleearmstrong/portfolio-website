import { Link } from 'react-router-dom';
import { useLang } from '../i18n';
import { Github, Linkedin, MessageCircle } from 'lucide-react';
import { personalInfo } from '../data/portfolio';

export default function Footer() {
  const { tr } = useLang();
  return (
    <footer className="bg-ink text-slate-night">
      <div className="wrap grid gap-10 border-t border-slate-rule py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="flex flex-col gap-3">
          <Link to="/" className="text-xl font-extrabold text-white">Brenda Armstrong<span className="text-berry-light">.</span></Link>
          <p className="max-w-sm text-[15px]">{tr("Digital Architect. Part marketer, part developer, happiest when an idea turns into something people actually use. Based in Norway, working with teams anywhere.")}</p>
        </div>
        <nav aria-label="Footer" className="flex flex-col gap-2 text-[15px]">
          <Link to="/work" className="text-white hover:underline">{tr("My work")}</Link>
          <Link to="/employers" className="text-white hover:underline">{tr("Hire me")}</Link>
          <Link to="/clients" className="text-white hover:underline">{tr("Work with me")}</Link>
          <Link to="/resources" className="text-white hover:underline">{tr("Guides & blog")}</Link>
          <Link to="/about" className="text-white hover:underline">{tr("About me")}</Link>
        </nav>
        <div className="flex flex-col gap-3 text-[15px]">
          <Link to="/contact" className="inline-flex items-center gap-2 text-white hover:underline"><MessageCircle size={18} aria-hidden="true" />{tr("Send a message")}</Link>
          <a href={`https://${personalInfo.linkedin}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-white hover:underline"><Linkedin size={18} aria-hidden="true" />LinkedIn</a>
          <a href={`https://${personalInfo.github}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-white hover:underline"><Github size={18} aria-hidden="true" />GitHub</a>
        </div>
      </div>
      <div className="wrap pb-10 text-sm">© {new Date().getFullYear()} Brenda Armstrong · BrendaArmstrong.ca</div>
    </footer>
  );
}
