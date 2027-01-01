import { FormEvent, useState } from 'react';
import { useLang } from '../i18n';
import { submitMessage } from '../lib/submit';

export default function Newsletter() {
  const { t, lang } = useLang();
  const [email, setEmail] = useState('');
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setState('sending');
    try {
      await submitMessage({
        name: 'Newsletter subscriber',
        email,
        subject: 'Newsletter signup: Build & Market letter',
        message: `Please add this address to the Build & Market letter. Language: ${lang.toUpperCase()}.`,
      });
      setState('sent');
      setEmail('');
    } catch {
      setState('error');
    }
  };

  return (
    <div className="border-2 border-navy bg-white p-6 sm:p-8 flex flex-col lg:flex-row gap-6 lg:items-center">
      <div className="lg:flex-1 flex flex-col gap-2">
        <h3 className="text-2xl font-extrabold">{t.nlTitle}</h3>
        <p className="text-muted leading-relaxed">{t.nlSub}</p>
      </div>
      <form onSubmit={onSubmit} className="lg:flex-1 flex flex-col gap-2">
        <div className="flex flex-col sm:flex-row sm:items-end">
          <label className="flex-1 flex flex-col gap-1.5 text-sm font-bold">
            {t.fEmail}
            <input className="field min-h-[52px]" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
          </label>
          <button type="submit" disabled={state === 'sending'} className="btn-berry min-h-[52px] disabled:opacity-60">
            {t.nlBtn}
          </button>
        </div>
        <p role="status" aria-live="polite" className="text-sm font-bold min-h-[1.25rem]">
          {state === 'sent' && <span className="text-[#1F7A4D]">{t.nlThanks}</span>}
          {state === 'error' && <span className="text-berry">{t.nlError}</span>}
        </p>
      </form>
    </div>
  );
}
