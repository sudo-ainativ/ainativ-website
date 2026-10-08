import { Braces, ClipboardCheck, FileText, GitBranch, Headset, Receipt, type LucideIcon } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

type Feature = {
  icon: LucideIcon;
  title: string;
  description: string;
  sector: string;
  call: 'FUND' | 'PROVE' | 'Non-fund';
  measure: string;
  evidence: string;
};

const features: Feature[] = [
  { icon: Receipt, title: 'Invoice exception handling', sector: 'Finance operations', call: 'FUND', description: 'We draft resolutions for recurring matching exceptions, with specialist review for judgement cases.', measure: 'Handling time and rework against the discovery baseline.', evidence: 'Structured finance records, repeat patterns, tracked outcomes and an AP owner support the call. Hours freed remain estimated until measured live.' },
  { icon: Headset, title: 'Service-desk ticket triage', sector: 'IT operations', call: 'PROVE', description: 'We test whether better routing can reduce tickets bouncing between queues before recommending a wider build.', measure: 'Routing accuracy on a labelled sample of recent tickets.', evidence: 'Reassignment is visible, but inconsistent categories leave an evidence gap. We test destinations agreed with the service-desk lead, then reassess for FUND.' },
  { icon: ClipboardCheck, title: 'NCR / CAPA first-draft assist', sector: 'Manufacturing quality', call: 'FUND', description: 'We assist with quality-record drafts for recurring defect codes, keeping human sign-off mandatory.', measure: 'Draft-to-approval cycle time and reopen rate.', evidence: 'QMS and MES records establish the baseline. Stable containment patterns support drafting assistance, not an unproven claim of fewer quality escapes.' },
  { icon: GitBranch, title: 'Repeat-contact triage', sector: 'Telecom care', call: 'PROVE', description: 'We test the right billing, network or device journey before recommending investment in an AI routing layer.', measure: 'Journey-assignment accuracy against an agreed bar.', evidence: 'CRM records show repeat contacts, but inconsistent disposition codes obscure the cause. We label a defined sample with the care lead before scaling capital.' },
  { icon: Headset, title: 'Customer-facing assistant', sector: 'Customer operations', call: 'Non-fund', description: 'Contact volume looks attractive, but there is no record of which answers actually resolve an issue.', measure: 'Reliable resolution outcomes for the main contact reasons.', evidence: 'Deflection alone could hide repeat contacts. We recommend capturing resolution outcomes before reassessing the opportunity.' },
  { icon: FileText, title: 'Contract clause review', sector: 'Legal operations', call: 'Non-fund', description: 'Drafting routine clause checks could save time, but permission to use sensitive documents is not yet confirmed.', measure: 'A confirmed lawful basis, agreed scope and a named governance owner.', evidence: 'Value does not override data permission. We keep the case blocked until legal and governance conditions are resolved.' },
];

const TABS = [
  { value: 'fund', label: 'FUND', title: 'Ready to build.', description: 'Value and evidence support investment. Usable data, an accountable owner, measurable success and understood ownership costs are in place.', next: 'We help implement with your engineers and operators, carrying the baseline, controls and success measures into delivery. FUND does not bypass production approval.', features: features.filter(feature => feature.call === 'FUND') },
  { value: 'prove', label: 'PROVE', title: 'Promising, with a gap to close.', description: 'The opportunity looks real, but a material question remains about volume, data quality or how success will be measured.', next: 'We run the smallest measured test with your team: a sample, a bounded pilot or a system-owner check. We then reassess the call on new evidence; FUND is not automatic.', features: features.filter(feature => feature.call === 'PROVE') },
  { value: 'non-fund', label: 'Non-fund', title: 'Wait or decline, with a reason.', description: 'Not every opportunity deserves capital this cycle. Unclear data permission, weak value, missing ownership or an unmeasurable outcome can block the case.', next: 'We record the reason, identify who can resolve the blocker and state what would change the decision.', features: features.filter(feature => feature.call === 'Non-fund') },
];

export default function FeaturesBlock() {
  return (
    <section id="ascent-decide" aria-labelledby="ap-projects-title" className="ap-features-4 ap-section flex w-full items-center justify-center px-6 text-foreground">
      <div id="ascent-projects" className="ap-combined-decide mx-auto w-full">
        <div className="ap-features-heading flex flex-col items-center text-center">
          <Badge variant="secondary" className="gap-1.5"><Braces aria-hidden="true" className="size-3.5" />02 / Decide & use cases in practice</Badge>
          <h2 id="ap-projects-title" className="mt-4 text-balance">Understand the call.<br /><em>See it in the work.</em></h2>
        </div>
        <div className="ap-decision-method"><div><span className="ap-eyebrow">How we decide</span><h3>Evidence behind every call.</h3></div><p>We assess value, evidence, readiness and the full cost of the change. Each opportunity gets a clear decision, an accountable owner and a reason your teams can challenge.</p></div>
        <Tabs defaultValue="fund" className="ap-feature-tabs mt-10 flex w-full flex-col items-center">
          <TabsList aria-label="Use case decisions" className="h-auto flex-wrap gap-1 rounded-lg p-1">
            {TABS.map(tab => <TabsTrigger key={tab.value} value={tab.value} className="min-h-11 rounded-md px-4 py-1.5 text-sm">{tab.label}</TabsTrigger>)}
          </TabsList>
          {TABS.map(tab => (
            <TabsContent key={tab.value} value={tab.value} className="mt-8 w-full">
              <div className="ap-call-explanation ap-call-definition"><h3>{tab.title}</h3><p>{tab.description}</p></div>
              <p className="ap-example-disclosure">Illustrative use cases, not client results.</p>
              <div className="ap-call-examples grid gap-4 sm:grid-cols-2">
                {tab.features.map(feature => {
                  const Icon = feature.icon;
                  return <Card key={feature.title} className="ap-feature-card group flex h-full flex-col gap-4 p-6 transition-colors hover:border-primary/40">
                    <div className="flex items-center justify-between gap-3">
                      <div className="ap-feature-icon flex size-11 items-center justify-center rounded-md bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground"><Icon aria-hidden="true" className="size-5" /></div>
                      <Badge variant="outline" className={`ap-badge ap-${feature.call === 'Non-fund' ? 'hold' : feature.call.toLowerCase()}`}>{feature.call}</Badge>
                    </div>
                    <div className="space-y-1.5"><p className="ap-feature-sector">{feature.sector}</p><h3 className="text-base font-medium">{feature.title}</h3><p className="text-sm/relaxed text-muted-foreground">{feature.description}</p></div>
                    <div className="ap-feature-measure mt-auto text-sm"><span className="ap-eyebrow">{feature.call === 'FUND' ? 'How we measure it' : feature.call === 'PROVE' ? 'What we test' : 'What must change'}</span><p>{feature.measure}</p></div>
                    <details className="ap-feature-evidence"><summary>Why this call <span aria-hidden="true">+</span></summary><p>{feature.evidence}</p></details>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground"><FileText aria-hidden="true" className="size-3.5" />Illustrative opportunity</div>
                  </Card>;
                })}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}
