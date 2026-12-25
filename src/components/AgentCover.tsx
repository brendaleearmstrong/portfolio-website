import { ArrowDown, Bot, Database, MessageCircle, Sparkles, Zap } from 'lucide-react';
import { useLang } from '../i18n';

function Chat({ large }: { large: boolean }) {
  const { tr } = useLang();
  const text = large ? 'text-base md:text-lg' : 'text-[12px]';
  return (
    <div className="flex flex-1 flex-col justify-end gap-2.5">
      <p className={`max-w-[85%] self-end rounded-2xl rounded-br-sm bg-white px-3.5 py-2 text-[#0D1430] ${text}`}>{tr("I'm a pharmacist. Is there AI work for me?")}</p>
      <p className={`max-w-[90%] self-start rounded-2xl rounded-bl-sm bg-white/10 px-3.5 py-2 ${text}`}>{tr("Yes! Pharmacology roles come up often. Here's what's open right now, and how the pay works.")}</p>
      <p className={`self-start text-white/60 ${large ? 'text-sm' : 'text-[10px]'}`}>{tr('Answer drawn from the jobs board in Notion')}</p>
    </div>
  );
}

function Node({ icon, title, sub, tone }: { icon: JSX.Element; title: string; sub: string; tone: string }) {
  return (
    <div className="flex items-center gap-3 rounded-xl bg-white/[0.06] p-3.5 ring-1 ring-white/15">
      <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${tone}`}>{icon}</span>
      <span className="flex flex-col">
        <span className="font-bold">{title}</span>
        <span className="text-sm text-white/70">{sub}</span>
      </span>
    </div>
  );
}

export default function AgentCover({ large = false }: { large?: boolean }) {
  const { tr } = useLang();
  return (
    <div className="flex h-full w-full flex-col bg-[#2A2350] p-4 text-white md:p-6" role="img" aria-label={tr('Example conversation with Ask Scout')}>
      <div className="mb-3 flex items-center justify-between">
        <span className="flex items-center gap-2 font-bold">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#F2A7BF] text-[#2A2350]"><Bot size={16} aria-hidden="true" /></span>
          <span className={large ? 'text-xl' : 'text-sm'}>Ask Scout</span>
        </span>
        <span className={`kicker flex items-center gap-1 text-[#F2A7BF] ${large ? 'text-xs' : 'text-[10px]'}`}><Sparkles size={12} aria-hidden="true" />{tr('AI agent')}</span>
      </div>

      {large ? (
        <div className="grid flex-1 gap-8 md:grid-cols-[1.2fr_1fr] md:items-center">
          <Chat large />
          <div className="hidden flex-col gap-2 md:flex" aria-hidden="true">
            <Node icon={<MessageCircle size={20} />} title={tr('A candidate asks')} sub="AISubjectMatterExperts.com" tone="bg-white text-[#2A2350]" />
            <ArrowDown size={18} className="mx-auto text-white/50" />
            <Node icon={<Zap size={20} />} title={tr('Zapier AI agent')} sub={tr('Works out what they need')} tone="bg-[#FF4F00] text-white" />
            <ArrowDown size={18} className="mx-auto text-white/50" />
            <Node icon={<Database size={20} />} title="Notion" sub={tr('Knowledge base and jobs board')} tone="bg-white text-[#0D1430]" />
          </div>
        </div>
      ) : (
        <Chat large={false} />
      )}

      <div className={`mt-4 flex items-center gap-2 border-t border-white/15 pt-3 font-semibold ${large ? 'text-sm' : 'text-[11px]'}`}>
        <span className="text-white/60">{tr('Powered by')}</span>
        <span className="rounded-full bg-[#FF4F00] px-2.5 py-0.5 text-white">Zapier</span>
        <span aria-hidden="true" className="text-white/60">↔</span>
        <span className="rounded-full bg-white px-2.5 py-0.5 text-[#0D1430]">Notion</span>
      </div>
    </div>
  );
}
