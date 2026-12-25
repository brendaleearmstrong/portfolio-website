import { Link } from 'react-router-dom';
import { useLang } from '../i18n';
import { ArrowRight, Check } from 'lucide-react';
import { disciplines, projects } from '../data/portfolio';
import HireCta from '../components/HireCta';

const includes: Record<string, string[]> = {
  ai: ['AI strategy and rollout', 'Assistants, chatbots and AI agents', 'Workflow automation (Zapier, HubSpot, Notion)', 'AI model training and evaluation'],
  brand: ['Naming and identity', 'Brand guidelines and systems', 'Video, photography and signage', 'Campaign and social creative'],
  web: ['React, Node, Express, Postgres (PERN)', 'Java Spring Boot and REST APIs', 'Supabase, AWS and Netlify', 'CI/CD with GitHub Actions'],
  ecom: ['Shopify, WooCommerce, BigCommerce', 'Catalogue and inventory set-up', 'Channel partners and marketplaces', 'Conversion optimisation and analytics'],
  product: ['Discovery and user research', 'Roadmaps and prioritisation', 'Pricing and subscription models', 'Launch on web and app stores'],
  project: ['Agency briefing and management', 'Budgets up to $3.8M a year', 'Stakeholder and executive reporting', 'Funded and grant programmes'],
};

const ways = [
  { k: 'Full-time', t: 'Hire me onto your team', d: 'Product, digital, e-commerce and AI roles, where marketing and engineering need to work as one. Remote, or based in Norway.', cta: 'Hire me!', to: '/contact?type=role', dark: true },
  { k: 'Project', t: 'A defined piece of work', d: 'A build, a launch, a rebrand or an AI rollout, scoped with a clear outcome, timeline and price.', cta: 'Start a project', to: '/contact?type=project' },
  { k: 'Retainer', t: 'Ongoing support', d: 'A set number of days each month for development, marketing or product work, so you have senior help on call.', cta: 'Ask about a retainer', to: '/contact?type=project' },
];

export default function Services() {
  const { tr } = useLang();
  return (
    <>
      <section className="border-b border-slate-line bg-mist">
        <div className="wrap flex flex-col gap-6 pb-16 pt-16 lg:pb-20 lg:pt-20">
          <p className="kicker text-berry">{tr("Work with me")}</p>
          <h1 className="h-display max-w-4xl text-[44px] md:text-[72px]">{tr("Got an idea? Let's make it real.")}</h1>
          <p className="max-w-2xl text-xl text-slate-body">{tr("Most projects stall in the hand-offs: strategy to design, design to code, code to launch. I do all of it, so nothing gets lost in between, and you only have one person to call.")}</p>
        </div>
      </section>

      <section className="wrap py-20 lg:py-24">
        {disciplines.map((d, i) => {
          const count = projects.filter((p) => p.disciplines.includes(d.id)).length;
          return (
            <article key={d.id} id={d.id} className="grid gap-x-12 gap-y-5 border-t border-slate-line py-12 first:border-t-2 first:border-ink lg:grid-cols-[1.1fr_1.3fr_1fr]">
              <div className="flex flex-col gap-2">
                <span className="text-berry font-extrabold">{String(i + 1).padStart(2, '0')}</span>
                <h2 className="text-[30px] font-extrabold leading-tight tracking-tight">{tr(d.label)}</h2>
                <p className="text-[15px] text-slate-muted">{tr(d.forWho)}</p>
              </div>
              <div className="flex flex-col gap-5">
                <p className="text-lg text-slate-body">{tr(d.description)}</p>
                {count > 0 && <Link to={`/work?filter=${d.id}`} className="inline-flex items-center gap-2 self-start font-bold">{tr('See')} {count} {tr(count === 1 ? 'project' : 'projects')} <ArrowRight size={18} aria-hidden="true" /></Link>}
              </div>
              <ul className="flex flex-col gap-2.5 text-[15px]">
                {includes[d.id].map((x) => <li key={x} className="flex gap-2.5"><Check size={18} className="mt-0.5 shrink-0 text-berry" aria-hidden="true" />{tr(x)}</li>)}
              </ul>
            </article>
          );
        })}
      </section>

      <section className="bg-mist py-24">
        <div className="wrap">
          <div className="mb-12 flex flex-col gap-3.5"><p className="kicker text-berry">{tr("Ways to work with me")}</p><h2 className="h-section">{tr("Full-time, project or retainer")}</h2></div>
          <div className="grid gap-5 lg:grid-cols-3">
            {ways.map((w) => (
              <div key={w.k} className={`flex flex-col gap-4 rounded-xl p-9 ${w.dark ? 'bg-ink text-white' : 'border-[1.5px] border-ink bg-white'}`}>
                <p className={`kicker ${w.dark ? 'text-berry-light' : 'text-berry'}`}>{tr(w.k)}</p>
                <h3 className="text-[30px] font-extrabold leading-tight tracking-tight">{tr(w.t)}</h3>
                <p className={w.dark ? 'text-slate-night' : 'text-slate-body'}>{tr(w.d)}</p>
                <Link to={w.to} className={`${w.dark ? 'btn-white' : 'btn-berry'} mt-auto self-start`}>{tr(w.cta)}</Link>
              </div>
            ))}
          </div>
        </div>
      </section>
      <HireCta />
    </>
  );
}
