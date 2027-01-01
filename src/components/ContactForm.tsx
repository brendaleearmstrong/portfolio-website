import { FormEvent, useState } from 'react';
import { useLang } from '../i18n';
import { submitMessage } from '../lib/submit';

export default function ContactForm() {
  const { t } = useLang();
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [form, setForm] = useState({ name: '', email: '', topic: 'project', message: '' });

  const topics: Record<string, string> = { role: t.o1, project: t.o2, hello: t.o3 };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setState('sending');
    try {
      await submitMessage({
        name: form.name,
        email: form.email,
        subject: `Portfolio: ${topics[form.topic]}`,
        message: form.message,
      });
      setState('sent');
      setForm({ name: '', email: '', topic: 'project', message: '' });
    } catch {
      setState('error');
    }
  };

  return (
    <form onSubmit={onSubmit} className="bg-white text-navy p-6 sm:p-8 grid gap-5 sm:grid-cols-2">
      <label className="flex flex-col gap-1.5 text-sm font-bold">
        {t.fName}
        <input className="field" name="name" autoComplete="name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
      </label>
      <label className="flex flex-col gap-1.5 text-sm font-bold">
        {t.fEmail}
        <input className="field" type="email" name="email" autoComplete="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
      </label>
      <label className="sm:col-span-2 flex flex-col gap-1.5 text-sm font-bold">
        {t.fTopic}
        <select className="field" name="topic" value={form.topic} onChange={(e) => setForm({ ...form, topic: e.target.value })}>
          <option value="role">{t.o1}</option>
          <option value="project">{t.o2}</option>
          <option value="hello">{t.o3}</option>
        </select>
      </label>
      <label className="sm:col-span-2 flex flex-col gap-1.5 text-sm font-bold">
        {t.fMsg}
        <textarea className="field py-3 resize-y" name="message" rows={5} required value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
      </label>
      <button type="submit" disabled={state === 'sending'} className="sm:col-span-2 btn-navy min-h-[52px] disabled:opacity-60">
        {state === 'sending' ? t.fSending : t.fSend}
      </button>
      <p role="status" aria-live="polite" className="sm:col-span-2 text-sm">
        {state === 'sent' && <span className="font-bold text-[#1F7A4D]">{t.fThanks}</span>}
        {state === 'error' && <span className="font-bold text-berry">{t.fError}</span>}
        {(state === 'idle' || state === 'sending') && <span className="text-muted">{t.fNote}</span>}
      </p>
    </form>
  );
}
