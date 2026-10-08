import { Files, GitBranch, ScanSearch, FileCheck2, FlaskConical, PauseCircle } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
  question: string;
  tone: string;
  meaning?: string;
}

const outcomes: Feature[] = [
  {
    icon: FileCheck2, title: 'FUND', tone: 'green',
    meaning: 'Ready to build.',
    description: 'Value and evidence are strong enough. Usable data, an accountable owner, measurable success and understood ownership costs support delivery.',
    question: 'Move into implementation with AInatiV and your team, carrying the approved conditions forward.',
  },
  {
    icon: FlaskConical, title: 'PROVE', tone: 'blue',
    meaning: 'Promising, with a gap to close.',
    description: 'Volume, data quality or measurement is not yet supported strongly enough to scale capital.',
    question: 'Define the smallest measured step: a record sample, a bounded pilot or confirmation from a system owner. Then make the call again.',
  },
  {
    icon: PauseCircle, title: 'Non-fund', tone: 'navy',
    meaning: 'Wait or decline, with a reason.',
    description: 'No owner, insufficient value, an unmeasurable result or data that cannot lawfully be used can prevent funding.',
    question: 'Name the blocker and who can resolve it, rather than recycling the same idea each budget cycle.',
  },
];

const features: Feature[] = [
  {
    icon: ScanSearch,
    title: 'Discover',
    description: 'Capture people, process and system evidence. Find candidates in actual handoffs, exceptions and repetitive judgements.',
    question: 'What work would this change?',
    tone: 'blue',
  },
  {
    icon: Files,
    title: 'Decide',
    description: 'Rank FUND, PROVE and Non-fund calls with evidence strength, ownership, readiness and full ownership costs.',
    question: 'What justifies the investment?',
    tone: 'green',
  },
  {
    icon: GitBranch,
    title: 'Deliver & prove',
    description: 'Co-build funded priorities and keep the approved baseline visible through release and review.',
    question: 'What changed, and what comes next?',
    tone: 'blue',
  },
];

export default function Features({ variant = 'pillars' }: { variant?: 'pillars' | 'outcomes' }) {
  const isOutcomes = variant === 'outcomes';
  const cards = isOutcomes ? outcomes : features;
  return <div className="asc-features">
    <div className="asc-features-heading mx-auto max-w-3xl text-center">
      <h2 id={isOutcomes ? 'asc-outcomes-title' : 'asc-problem-title'}>{isOutcomes ? <>Fund the case.<br />Not the enthusiasm.</> : <>Ideas are abundant.<br />Defensible decisions are not.</>}</h2>
      <p className="mt-6 text-pretty text-lg text-muted-foreground">{isOutcomes ? 'Every call has a reason, an owner and a next step. These are decisions, not maturity levels.' : 'Pilots start on enthusiasm, Finance gets incomparable assumptions, Risk arrives late and workflow owners cannot confirm the baseline. Ascent connects interviews, systems and leadership intent into decisions the whole buying group can stand behind.'}</p>
    </div>
    <div className="mx-auto mt-10 grid max-w-6xl gap-6 lg:mt-16 lg:grid-cols-3">
      {cards.map((feature) => <article className="asc-feature-card flex flex-col rounded-xl border border-border bg-card p-6 sm:p-8" key={feature.title}>
        <div className={`asc-feature-icon asc-feature-icon-${feature.tone} mb-5 flex h-10 w-10 items-center justify-center rounded-full`}>
          <feature.icon className="size-5" aria-hidden="true" strokeWidth={1.6} />
        </div>
        <h3 className="text-lg font-medium">{feature.title}</h3>
        {feature.meaning && <p className="asc-feature-meaning">{feature.meaning}</p>}
        <p className="mt-3 text-[15px] text-muted-foreground">{feature.description}</p>
        <p className="asc-feature-question mt-auto pt-6 text-sm">{isOutcomes && <strong className="asc-feature-action">Next action</strong>}{feature.question}</p>
      </article>)}
    </div>
  </div>;
}
