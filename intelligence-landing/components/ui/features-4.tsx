import { ArrowUpRight, Braces, ClipboardCheck, FileText, GitBranch, Headset, Receipt, type LucideIcon } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { cn } from '@/lib/utils';

type Feature = {
  icon: LucideIcon;
  title: string;
  description: string;
  sector: string;
  call: 'FUND' | 'PROVE';
  measure: string;
  evidence: string;
};

const features: Feature[] = [
  { icon: Receipt, title: 'Invoice exception handling', sector: 'Finance operations', call: 'FUND', description: 'We draft resolutions for recurring matching exceptions, with specialist review for judgement cases.', measure: 'Handling time and rework against the discovery baseline.', evidence: 'Structured finance records, repeat patterns, tracked outcomes and an AP owner support the call. Hours freed remain estimated until measured live.' },
  { icon: Headset, title: 'Service-desk ticket triage', sector: 'IT operations', call: 'PROVE', description: 'We test whether better routing can reduce tickets bouncing between queues before recommending a wider build.', measure: 'Routing accuracy on a labelled sample of recent tickets.', evidence: 'Reassignment is visible, but inconsistent categories leave an evidence gap. We test destinations agreed with the service-desk lead, then reassess for FUND.' },
  { icon: ClipboardCheck, title: 'NCR / CAPA first-draft assist', sector: 'Manufacturing quality', call: 'FUND', description: 'We assist with quality-record drafts for recurring defect codes, keeping human sign-off mandatory.', measure: 'Draft-to-approval cycle time and reopen rate.', evidence: 'QMS and MES records establish the baseline. Stable containment patterns support drafting assistance, not an unproven claim of fewer quality escapes.' },
  { icon: GitBranch, title: 'Repeat-contact triage', sector: 'Telecom care', call: 'PROVE', description: 'We test the right billing, network or device journey before recommending investment in an AI routing layer.', measure: 'Journey-assignment accuracy against an agreed bar.', evidence: 'CRM records show repeat contacts, but inconsistent disposition codes obscure the cause. We label a defined sample with the care lead before scaling capital.' },
];

const TABS = [
  { value: 'all', label: 'All use cases', features },
  { value: 'fund', label: 'FUND', features: features.filter(feature => feature.call === 'FUND') },
  { value: 'prove', label: 'PROVE', features: features.filter(feature => feature.call === 'PROVE') },
];

export default function FeaturesBlock() {
  return (
    <section id="ascent-projects" aria-labelledby="ap-projects-title" className="ap-features-4 ap-section flex w-full items-center justify-center px-6 text-foreground">
      <div className="mx-auto w-full max-w-5xl">
        <div className="ap-features-heading flex flex-col items-center text-center">
          <Badge variant="secondary" className="gap-1.5"><Braces aria-hidden="true" className="size-3.5" />Use cases in practice</Badge>
          <h2 id="ap-projects-title" className="mt-4 text-balance">Real work.<br /><em>Different investment calls.</em></h2>
          <p className="mt-3 max-w-xl text-pretty text-muted-foreground">See what we would fund and where we would gather more evidence first. These illustrative scenarios explain our approach, not completed client projects or proven ROI.</p>
        </div>
        <Tabs defaultValue="all" className="ap-feature-tabs mt-10 flex w-full flex-col items-center">
          <TabsList aria-label="Use case decisions" className="h-auto flex-wrap gap-1 rounded-lg p-1">
            {TABS.map(tab => <TabsTrigger key={tab.value} value={tab.value} className="min-h-11 rounded-md px-4 py-1.5 text-sm">{tab.label}</TabsTrigger>)}
          </TabsList>
          {TABS.map(tab => (
            <TabsContent key={tab.value} value={tab.value} className="mt-8 w-full">
              <div className={cn('grid gap-4 sm:grid-cols-2', tab.value === 'all' && 'lg:grid-cols-3')}>
                {tab.features.map(feature => {
                  const Icon = feature.icon;
                  return <Card key={feature.title} className="ap-feature-card group flex h-full flex-col gap-4 p-6 transition-colors hover:border-primary/40">
                    <div className="flex items-center justify-between gap-3">
                      <div className="ap-feature-icon flex size-11 items-center justify-center rounded-md bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground"><Icon aria-hidden="true" className="size-5" /></div>
                      <Badge variant="outline" className={`ap-badge ap-${feature.call.toLowerCase()}`}>{feature.call}</Badge>
                    </div>
                    <div className="space-y-1.5"><p className="ap-feature-sector">{feature.sector}</p><h3 className="text-base font-medium">{feature.title}</h3><p className="text-sm/relaxed text-muted-foreground">{feature.description}</p></div>
                    <div className="ap-feature-measure mt-auto text-sm"><span className="ap-eyebrow">{feature.call === 'FUND' ? 'How we measure it' : 'What we test'}</span><p>{feature.measure}</p></div>
                    <details className="ap-feature-evidence"><summary>Why this call <span aria-hidden="true">+</span></summary><p>{feature.evidence}</p></details>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground"><FileText aria-hidden="true" className="size-3.5" />Illustrative opportunity</div>
                  </Card>;
                })}
              </div>
            </TabsContent>
          ))}
        </Tabs>
        <div className="ap-project-footer"><p>Explore more of the thinking behind the work.</p><a className="ap-link" href="/learn/case-studies">Explore case studies<ArrowUpRight size={18} aria-hidden="true" /></a></div>
      </div>
    </section>
  );
}
