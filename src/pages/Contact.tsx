import { useState, FormEvent, ChangeEvent } from 'react';
import { useLang } from '../i18n';
import { useSearchParams } from 'react-router-dom';
import { Github, Linkedin, Mail, Phone } from 'lucide-react';
import { personalInfo } from '../data/portfolio';

const subjects: Record<string, string> = {
  role: 'Full-time role',
  project: 'New project',
  guides: 'eBooks & Guides',
};

export default function Contact() {
  const { tr } = useLang();
  const [params] = useSearchParams();
  const type = params.get('type') || '';
  const [formData, setFormData] = useState({ name: '', email: '', subject: subjects[type] || '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');
    try {
      const response = await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/send-contact-email`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ error: 'Unknown error' }));
        throw new Error(errorData.error || 'Failed to send message');
      }
      setSubmitStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      console.error('Error sending message:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const field = 'w-full rounded-md border-[1.5px] border-[#C9C6D0] bg-white px-4 py-3.5 text-base text-ink placeholder:text-slate-soft focus:border-ink focus:outline-none';

  return (
    <>
      <section className="border-b border-slate-line bg-mist">
        <div className="wrap flex flex-col gap-6 pb-16 pt-16 lg:pb-20 lg:pt-20">
          <p className="kicker text-berry">{tr("Say hi!")}</p>
          <h1 className="h-display max-w-4xl text-[44px] md:text-[72px]">{tr("Let's chat. I'd love to hear from you.")}</h1>
          <p className="max-w-2xl text-xl text-slate-body">{tr("Tell me about the role or the project, big or small. I reply within one working day, usually with a few ideas already.")}</p>
        </div>
      </section>

      <section className="wrap grid gap-16 py-20 lg:grid-cols-[1fr_1.4fr] lg:py-24">
        <div className="flex flex-col gap-8">
          <div className="grid gap-4">
            <div className="rounded-xl bg-ink p-7 text-white">
              <p className="kicker text-berry-light">{tr("Full-time")}</p>
              <p className="mt-2 text-2xl font-extrabold tracking-tight">{tr("Hire me onto your team")}</p>
              <p className="mt-2 text-slate-night">{tr("Product, digital, e-commerce and AI roles. Remote or Norway.")}</p>
            </div>
            <div className="rounded-xl border-[1.5px] border-ink p-7">
              <p className="kicker text-berry">{tr("Projects")}</p>
              <p className="mt-2 text-2xl font-extrabold tracking-tight">{tr("Bring me in for a project")}</p>
              <p className="mt-2 text-slate-body">{tr("Fixed-scope builds, launches and rebrands, or a monthly retainer.")}</p>
            </div>
          </div>
          <ul className="flex flex-col gap-3 text-[17px]">
            <li><a href={`mailto:${personalInfo.email}`} className="inline-flex items-center gap-3 font-semibold hover:underline"><Mail size={20} aria-hidden="true" />{personalInfo.email}</a></li>
            <li><a href={`tel:${personalInfo.phone.replace(/\s/g, '')}`} className="inline-flex items-center gap-3 font-semibold hover:underline"><Phone size={20} aria-hidden="true" />{personalInfo.phone}</a></li>
            <li><a href={`https://${personalInfo.linkedin}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 font-semibold hover:underline"><Linkedin size={20} aria-hidden="true" />LinkedIn</a></li>
            <li><a href={`https://${personalInfo.github}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 font-semibold hover:underline"><Github size={20} aria-hidden="true" />GitHub</a></li>
          </ul>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-6 rounded-xl bg-mist p-7 md:p-10">
          <h2 className="text-[30px] font-extrabold tracking-tight">{tr("Send a message")}</h2>
          {submitStatus === 'success' && <p role="status" className="rounded-md bg-[#E3F4EB] p-4 font-semibold text-[#1B5E3B]">{tr("Thank you. Your message is on its way and I'll reply soon.")}</p>}
          {submitStatus === 'error' && <p role="alert" className="rounded-md bg-berry-pale p-4 font-semibold text-berry">{tr('Something went wrong. Please email me directly at')} {personalInfo.email}.</p>}
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="flex flex-col gap-2"><label htmlFor="name" className="text-[15px] font-semibold">{tr("Your name")}</label><input id="name" name="name" required value={formData.name} onChange={handleChange} className={field} autoComplete="name" /></div>
            <div className="flex flex-col gap-2"><label htmlFor="email" className="text-[15px] font-semibold">{tr("Email")}</label><input id="email" name="email" type="email" required value={formData.email} onChange={handleChange} className={field} autoComplete="email" /></div>
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="subject" className="text-[15px] font-semibold">{tr("What's it about?")}</label>
            <select id="subject" name="subject" required value={formData.subject} onChange={handleChange} className={field}>
              <option value="" disabled>{tr("Choose one")}</option>
              <option value="Full-time role">{tr("Full-time role")}</option>
              <option value="New project">{tr("New project")}</option>
              <option value="Retainer">{tr("Retainer")}</option>
              <option value="eBooks & Guides">{tr("eBooks & Guides")}</option>
              <option value="Something else">{tr("Something else")}</option>
            </select>
          </div>
          <div className="flex flex-col gap-2"><label htmlFor="message" className="text-[15px] font-semibold">{tr("Message")}</label><textarea id="message" name="message" required rows={7} value={formData.message} onChange={handleChange} className={field} placeholder={tr("Tell me about the role or the project")} /></div>
          <button type="submit" disabled={isSubmitting} className="btn-berry self-start disabled:opacity-60">{isSubmitting ? tr('Sending…') : tr('Send a message')}</button>
        </form>
      </section>
    </>
  );
}
