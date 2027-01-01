export function fmtDate(d: string, lang: string) {
  return new Date(d).toLocaleDateString(lang === 'no' ? 'nb-NO' : 'en-CA', { year: 'numeric', month: 'short', day: 'numeric' });
}
