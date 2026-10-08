# AI NatiV Design Guideline
**First draft · 20 September 2026 · Internal**

Sources: Visual Review v2 (16 Sep 2026) and Seven-page Website Brief (agency meeting edition, 16 Sep 2026). This is a working system for designers and the agency — not approved public copy.

---

## 1. Purpose of the brand in the interface

AI NatiV is a **senior enterprise advisory firm**, India first. The site sells a decision: where AI is worth investing, then governed implementation of the right opportunities.

**Flagship:** Ascent — structured assessment → prioritised portfolio with evidence, economics, readiness and ownership.

The visual subject is **the decision system**, not a fictional SaaS platform. Do not imitate a product that does not exist.

When a visual choice conflicts, **favour Skan** (enterprise photography, analytical overlays, large type, readable evidence). **June** is secondary (one recognisable world, one explanatory visual per major idea). Foaster and Ontora inform engagement clarity only.

---

## 2. Creative idea

**The organisation comes into focus.**

Every page starts with a real business situation: people, teams, a workflow or a decision. Fine teal evidence paths and restrained analytical layers reveal what leadership needs to see. Down the page, the picture becomes more precise: scattered opportunities → evaluated choices → a delivery plan with ownership and controls.

Hero earns attention; the next light section makes the offer tangible.

---

## 3. Confirmed vs still open

**Confirmed**
- Cinematic dark opening, then light spacious reading/product sections
- Assessment + implementation as commercial priority
- Skan as primary visual benchmark
- Seven public pages only (no blog, careers, fake case library at launch)
- India-first enterprise buying group

**Open (do not lock in the guideline as final)**
- Exact homepage hero composition (A landscape / **B people-at-work recommended** / C product-first)
- Headline emphasis
- Navigation wording vs “Discuss a priority”
- Governance as standalone service vs trust page emphasis
- Ascent as product vs guided engagement (recommend: **guided assessment powered by the method**)
- Enquiry-first vs calendar booking (recommend: enquiry first)

---

## 4. Colour

Express identity in **navy, blue and teal**. Warm white for reading. Dark reserved for opening, a major decision beat, and closing invitation.

Approximate homepage balance: **~65% light / ~35% dark** (composition guide, not a rigid ratio).

| Token | Hex | Use |
|---|---|---|
| Navy | `#061322` | Heroes, closing, nav chrome, H1 on light |
| Ink | `#142638` / `#122538` | Body text |
| Muted | `#5c6d7c` / `#516578` | Captions, meta |
| Line | `#d9e3e6` | Borders, tables |
| Paper | `#f5f7f7` / `#f4f7f8` | Page ground |
| Warm white | `#ffffff` + slight warmth | Reading sections |
| Teal | `#16a996` | Paths, highlights, live labels |
| Teal dark | `#08685e` / `#06685e` | Accents, H3, focus |
| Blue / cobalt | `#1f74cc` | Secondary emphasis, links `#085f9d` / `#09649f` |
| Focus ring | `#18bba7` | Keyboard focus, 3px offset |

**Do not** import Skan purple, June pastels, or Foaster forest as brand colour.

Contrast: navy-on-white and white-on-navy for primary copy. Teal is emphasis, not body colour.

---

## 5. Typography

- **Primary:** high-quality grotesk sans for UI and most copy (enterprise readability).
- **Optional:** restrained serif only for large editorial statements (About, point-of-view).
- **Mono:** labels for evidence, stages, decision states — small, sparse.
- Scale (from internal docs, to be refined in Figma): H1 ~42–49px / tight tracking; H2 ~29–31px; H3 ~23px teal-dark; body ~16.5–17px / ~1.65–1.68.
- Headlines: direct, commercial, not slogan-y. One H1 per page.

Voice in type: calm, senior, precise. Avoid “revolutionise,” “unlock,” “10x,” “future-proof.”

---

## 6. Layout and composition

| Element | Treatment |
|---|---|
| Hero | Deep navy; large white headline; one substantial visual ~half the frame; generous negative space |
| Reading | Warm white, navy text, large type, one dominant visual per section |
| Product / method | Large, tightly cropped, annotated sample outputs — never tiny laptop mockups |
| Graphic language | Fine paths, evidence markers, layered workflow planes, decision states, subtle grids |
| People | Real team photography; no anonymous stock headshots on About |
| Mobile | Purpose-built crops and stacked chapters; static hero; same content order; do not shrink desktop animation |

**One explanatory visual per major feature.** Each of the seven pages needs its own scene in the same language.

**Do not spend budget on:** generic AI brains, floating decorative dashboards, unrelated stock.

---

## 7. Photography and illustration

**Lead proposal (Skan-aligned):** people at work in real enterprise settings, with subtle evidence / workflow overlays. Indian workplaces and leaders shown naturally, same production quality as global enterprise imagery — no cliché.

**Commission:** one hero scene + derivatives for assessment, implementation, governance.

**Deck particle treatment:** sparingly as texture or reveal only.

**About:** real founders and delivery leaders in working settings.

Competitor screenshots are **internal references only** — never public assets.

---

## 8. How to show “product” without a platform

Build **illustrative consulting deliverables** from the real Ascent method. Label **“Illustrative Ascent output”** or **“Example assessment view”** until anonymised client material is approved.

### Six-piece visual kit

1. **Opportunity portfolio** — opportunity, owner, evidence strength, expected value, cost/readiness, next decision  
2. **Use-case dossier** — current workflow, proposed intervention, inputs, human review, risk questions  
3. **Evidence panel** — source, assumption, strength, gap, required validation  
4. **Economics view** — baseline, benefit hypothesis, full cost, horizon, sensitivity — **never a guaranteed return**  
5. **Readiness map** — data, workflow, technology, people, governance  
6. **Decision roadmap** — pursue / validate / hold, each with owner and next action  

Fields must be approved by the product/consulting lead. Prefer real informational interaction (expand a row) over decorative animated tables.

Input story: **asynchronous organisational capture** — do not imply Skan-style desktop observation.

---

## 9. Motion (three systems only)

Reuse these; do not invent a new effect per section.

1. **Cinematic resolve (Home)** — enterprise scene + scattered evidence; 6–8s; three paths resolve to pursue / validate / hold; stop on a stable frame; optional play/replay. Message must be clear **without** waiting.
2. **Pinned decision chapters (Ascent)** — one pinned visual; four chapters: context, evidence, economics, decision; progress rail on desktop; stacked sections on mobile.
3. **Layered governance reveal** — ownership / evidence / review cards rise into place; every card available without motion.

Rules: `prefers-reduced-motion`; transform/opacity; no layout shift; no autoplay sound; all information in HTML without animation. Mobile: static composition, same reading order.

---

## 10. Components (first pass)

**Navigation:** Ascent · Implementation · Governance & Trust · Use Cases · About · **Discuss a priority** (primary action).

**CTAs:** one primary + one useful secondary per page. Preserve which service led the visitor into contact.

**Buttons:** solid teal or navy on light; white outline or teal on dark. Never pastel June-style chips as primary.

**Decision states:** pursue / validate / hold — always with a reason, never colour-only.

**Forms (Contact):** single column; name, work email, company, role, decision/workflow, optional timing. Success/error keep entered text. Three “what happens next” steps beside the form.

**Focus:** visible 3px teal ring.

**Diagrams:** fine lines, navy structure, teal for the path that resolves. Annotate in plain language.

---

## 11. Page jobs (visual character)

| Page | Job | Visual character |
|---|---|---|
| Home | Earn the shortlist in ~1 minute | Cinematic hero → light evidence → navy close |
| Ascent | Make the offer shareable internally | Most concrete page; compact dark open → large labelled outputs |
| Implementation | Prove delivery beyond a report | Predominantly light; workflow, prototype, human review |
| Governance & Trust | Route risk/procurement; separate **client service** vs **our controls** | Calm, light, registers and roles; no fake badges / ISO 42001 as our cert |
| Use Cases | Recognition of real work | Same process-diagram language; illustrative until client proof |
| About | Named senior judgement | Real photography, editorial type, no values tiles |
| Contact | Low-friction serious conversation | Quiet, light; form first; small artwork |

Homepage target ~600–800 words; visuals carry part of the explanation.

**Hero copy (brief, for lock later):**  
Home — “Make the AI investment decision your business can defend.”  
Primary CTA: Explore Ascent · Secondary: Discuss an AI priority.

---

## 12. Content and credibility rules

- Global consulting quality with local relevance. India is market, not a “cost-effective delivery” slogan.
- UK/Indian English; financial units appropriate to the buyer; no gratuitous counters.
- Separate observed results, estimates, illustrative examples, hypotheses.
- No invented logos, results, certifications, platform screens or technical controls.
- Fox IT heritage only in dual-approved attributed wording.
- Governance service ≠ AI NatiV’s own security facts.
- Advocacy kit: one-page Ascent overview, sample output, engagement outline, trust factsheet.

---

## 13. Accessibility, performance, SEO (design implications)

- Contrast, headings, keyboard, alt text that actually describe diagrams.
- Core Web Vitals: LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1 (75th percentile).
- One distinct search intent per page; explanations as real text, not motion-only.
- Plain URLs, complete metadata, internal links along the buying journey.

---

## 14. What to produce next

Agency first gate (before all seven pages):
1. Final sitemap + content hierarchy  
2. One complete homepage wireframe  
3. Two hero art-direction frames (one must be Skan-inspired cinematic enterprise)  
4. Working prototype of one pinned Ascent chapter + mobile fallback  

Then: full type/colour/spacing tokens in Figma, the six-deliverable kit, three motion prototypes.

---

*Draft 1 synthesises the two 16 Sep 2026 planning documents. Hero option B remains the recommended default until the founder chooses A, B or C.*
