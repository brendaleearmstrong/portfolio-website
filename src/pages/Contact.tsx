import { Github, Linkedin } from 'lucide-react';
import { useLang } from '../i18n';
import { personalInfo } from '../data/portfolio';
import ContactForm from '../components/ContactForm';

export default function Contact() {
  const { t } = useLang();
  return (
    <section className="bg-berry text-white">
      <div className="wrap py-16 lg:py-24 flex flex-col lg:flex-row gap-12">
        <div className="lg:flex-1 flex flex-col gap-5">
          <h1 className="text-5xl sm:text-6xl font-black leading-none">{t.contactTitle}</h1>
          <p className="text-lg leading-relaxed text-[#FBE3EE]">{t.contactSub}</p>
          <div className="flex gap-3 pt-2">
            <a href={`https://${personalInfo.linkedin}`} target="_blank" rel="noopener noreferrer" className="btn-outline-light">
              <Linkedin size={18} aria-hidden="true" /> LinkedIn
            </a>
            <a href={`https://${personalInfo.github}`} target="_blank" rel="noopener noreferrer" className="btn-outline-light">
              <Github size={18} aria-hidden="true" /> GitHub
            </a>
          </div>
        </div>
        <div className="lg:flex-[1.4]">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
