import data from "./learn-content.json";
import knowledge from "./assets/learn/knowledge.jpg";
import operations from "./assets/learn/operations.jpg";
import documents from "./assets/learn/documents.jpg";
import research from "./assets/learn/research.jpg";
import service from "./assets/learn/service.jpg";
import decision_path from "./assets/learn/decision-path.svg";
import finance from "./assets/learn/finance.jpg";
import signalVideo from "./assets/bg-signal-blue.mp4";
const assetURLs = {"knowledge.jpg": knowledge, "operations.jpg": operations, "documents.jpg": documents, "research.jpg": research, "service.jpg": service, "decision-path.svg": decision_path, "finance.jpg": finance, "bg-signal-blue.mp4": signalVideo};

// The reviewed editorial renderer owns only this host. React owns the shared shell.
export function mountLearn(host, pathname) {
const controller = new AbortController();
let resizeObserver, caseObserver;
const frames = new Set(), timers = new Set();
const listen = (target, event, callback) => target.addEventListener(event, callback, { signal: controller.signal });
const frame = callback => { const id = requestAnimationFrame(() => { frames.delete(id); if (!controller.signal.aborted) callback(); }); frames.add(id); };
const wait = ms => new Promise(resolve => { const id = setTimeout(() => { timers.delete(id); resolve(); }, ms); timers.add(id); });
const params = new URLSearchParams(location.search);
const path = pathname.replace(/\/+$/, "");
const page = path === "/learn/blog" ? "blog" : path === "/learn/case-studies" ? "cases" : path.startsWith("/learn/blog/") ? "article" : "case";
if (["article", "case"].includes(page)) {
  try { params.set("id", decodeURIComponent(path.split("/").pop())); } catch { params.set("id", ""); }
}
document.title = `${isListingTitle(page)} | AInatiV`;
function isListingTitle(value) { return value === "cases" || value === "case" ? "Case studies" : "Blog"; }
const isCase = ["cases", "case"].includes(page);
const detailVariants = ["text-editorial", "text-chapters", "images-inline", "images-split"];
const contentEntry = (page === "article" ? data.articles : data.cases).find(entry => entry.slug === params.get("id"));
const defaultVariant = contentEntry?.layout || (page === "article" && params.get("id")?.includes("-excerpt-") ? "text-editorial" : "images-inline");
const requestedVariant = params.get("layout");
let detailVariant = detailVariants.includes(requestedVariant) ? requestedVariant : defaultVariant;
let hasDetailImages = detailVariant.startsWith("images-");
host.className = `learn-page site-surface${isCase ? "" : " blog-surface"}${page === "case" ? " case-detail" : ""}`;
if (["article", "case"].includes(page)) host.dataset.detailVariant = detailVariant;
else delete host.dataset.detailVariant;
const icon = (name) =>
  `<svg viewBox="0 0 24 24" aria-hidden="true">${{ arrow: '<path d="M5 12h14m-6-6 6 6-6 6"/>', back: '<path d="M19 12H5m6-6-6 6 6 6"/>', search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>', filter: '<path d="M4 6h16M4 12h16M4 18h16"/><circle cx="8" cy="6" r="2" fill="currentColor"/><circle cx="16" cy="12" r="2" fill="currentColor"/><circle cx="10" cy="18" r="2" fill="currentColor"/>', file: '<path d="M6 3h8l4 4v14H6zM14 3v5h4M9 12h6M9 16h6"/>', chevron: '<path d="m8 5 7 7-7 7"/>', down: '<path d="m5 9 7 7 7-7"/>', play: '<path d="m9 5 11 7-11 7z" fill="currentColor"/>', pause: '<path d="M8 5v14M16 5v14" stroke-width="4"/>', link: '<path d="m10 14 4-4M8 16l-1 1a4 4 0 0 1-6-6l4-4a4 4 0 0 1 6 0m2 0 1-1a4 4 0 0 1 6 6l-4 4a4 4 0 0 1-6 0"/>' }[name] || ""}</svg>`;
const esc = (s) =>
  String(s).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const publicationDate = (article) => {
  const label = new Intl.DateTimeFormat("en", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" }).format(new Date(`${article.publishedAt}T12:00:00Z`));
  return `<time datetime="${article.publishedAt}" title="${article.dateIsSample ? "Example publication date" : "Publication date"}">${label}</time>`;
};
const route = (p, id) => `/learn/${["cases", "case"].includes(p) ? "case-studies" : "blog"}${id ? `/${encodeURIComponent(id)}` : ""}`;
const articles = [...data.articles];
for (const [i, a] of data.articles.entries())
  for (const [j, [title, text]] of a.sections.slice(0, 3).entries())
    articles.push({
      ...a,
      slug: `${a.slug}-excerpt-${j}`,
      title,
      summary: text.split(". ").slice(0, 2).join(". ") + ".",
      sections: [[title, text]],
      excerpt: true,
      media: [],
      baseSlug: a.slug,
      layout: j % 2 ? "text-chapters" : "text-editorial",
    });
const imagery = [
  "documents",
  "finance",
  "knowledge",
  "operations",
  "service",
  "research",
];
const caseNames = [
  [
    "Evidence before sign-off: rethinking document review",
    "Source-linked preparation for a professional services team.",
  ],
  [
    "Making finance exceptions easier to investigate",
    "Bring the right records together. Keep the decision with finance.",
  ],
  [
    "Finding an answer you can trace back to its source",
    "An approved knowledge base, with a clear route when evidence runs out.",
  ],
  [
    "Turning a review checklist into a source-linked working brief",
    "An illustrative review preparation workflow.",
  ],
  [
    "Putting the human decision back at the centre of triage",
    "An illustrative finance exception workflow.",
  ],
  [
    "Helping teams find approved knowledge at the moment of need",
    "An illustrative knowledge retrieval workflow.",
  ],
  [
    "Designing the manual route before the assisted one",
    "An illustrative document exception workflow.",
  ],
  [
    "Testing the business case against the whole workflow",
    "An illustrative finance assessment workflow.",
  ],
  [
    "Making access, evidence and escalation work together",
    "An illustrative source governance workflow.",
  ],
];
const cases = caseNames.map(([title, summary], i) => ({
  ...data.cases[i % 3],
  id: i < 3 ? data.cases[i].slug : `${data.cases[i % 3].slug}-${Math.floor(i / 3) + 1}`,
  layout: i < 3 ? data.cases[i].layout : detailVariants[i % 4],
  title,
  summary,
  image: imagery[i % imagery.length],
  shape: ["", "tall", "square", "short"][i % 4],
}));
const selectedEntry = page === "article" ? articles.find(entry => entry.slug === params.get("id")) : page === "case" ? cases.find(entry => entry.id === params.get("id")) : null;
if (["article", "case"].includes(page) && !selectedEntry) {
  host.innerHTML = `<main class="learn-not-found"><h1>This page is not in the library.</h1><p>Explore the editorial notes and illustrative workflows.</p><a href="/learn">Return to Learn</a></main>`;
  document.title = "Page not found | AInatiV";
  return () => host.replaceChildren();
}
if (selectedEntry && !detailVariants.includes(requestedVariant)) detailVariant = selectedEntry.layout || defaultVariant;
hasDetailImages = detailVariant.startsWith("images-");
if (selectedEntry) host.dataset.detailVariant = detailVariant;
const art = (type = 0) =>
  `<svg viewBox="0 0 360 270" role="img" aria-label="Illustration of evidence becoming a decision">${type % 3 === 0 ? '<path d="M30 30h130v175H30zM55 60h80M55 82h80M55 104h52M55 152h64M55 175h40"/><path d="M160 118h65m-12-12 12 12-12 12"/><circle cx="283" cy="118" r="48"/><path d="m262 118 15 15 28-32M185 218h142"/>' : type % 3 === 1 ? '<path d="M30 220h300M55 220V150h45v70M135 220V110h45v110M215 220V55h45v165M35 105l60-45 65 24 105-60"/><circle cx="282" cy="165" r="43"/><path d="m259 165 14 14 30-32"/>' : '<circle cx="180" cy="135" r="55"/><path d="M50 45h55v45H50zM260 45h55v45h-55zM50 185h55v45H50zM260 185h55v45h-55zM105 68l39 34M260 68l-39 34M105 206l39-36M260 206l-39-36M158 135l15 15 32-34"/>'}</svg>`;
const header = () => `<div class="subnav"><a href="/learn">AInatiV Learn</a><nav aria-label="Learn"><a href="/learn">Home</a><a href="/learn/blog" class="${!isCase ? "active" : ""}"${!isCase ? ' aria-current="page"' : ""}>Blog</a><a href="/learn/case-studies" class="${isCase ? "active" : ""}"${isCase ? ' aria-current="page"' : ""}>Case studies</a></nav></div>`;
const newsletter = () =>
  `<aside class="newsletter"><h2>Perspectives from AInatiV</h2><p>Practical notes on assessment, implementation and governance.</p><p><a href="/contact?intent=updates">Ask about future updates ${icon("arrow")}</a></p><p>For updates, start a conversation with AInatiV.</p></aside>`;
const card = (a, i = 0, wide = false) =>
  `<a class="article-card ${wide ? "wide" : ""}" href="${route("article", a.slug)}"><div class="card-meta"><span>${icon("file")} ${a.excerpt ? "Editorial excerpt" : "Article"}</span>${publicationDate(a)}</div><div class="card-body"><h2>${esc(a.title)}</h2><p>${esc(a.summary)}</p><span class="card-topic">${icon("file")}${esc(a.category)}</span></div>${wide ? `<div class="mini-art">${art(i)}</div>` : ""}</a>`;
const caseCard = (c) =>
  `<a class="case-card" href="${route("case", c.id)}"><div class="case-image ${c.shape}"><img src="./assets/${c.image}.jpg" alt="" loading="lazy" width="1200" height="800"></div><h2>${esc(c.title)}${icon("chevron")}</h2><p>${esc(c.industry)} | ${esc(c.problem)}</p><p>Illustrative workflow</p></a>`;
function featuredCard(a, index) {
  return `<a class="feature-card" href="${route("article", a.slug)}"><div class="card-meta"><span>${icon("file")} Article</span>${publicationDate(a)}</div><div class="feature-body"><div class="feature-copy"><h2>${esc(a.title)}</h2><p>${esc(a.summary)}</p><span class="card-topic">${icon("file")} ${esc(a.category)}</span></div><div class="feature-art">${art(index)}</div></div></a>`;
}
function blog() {
  return `<main id="main" class="blog-layout"><div class="blog-sidebar"><button class="sidebar-select" id="library-select" aria-expanded="false">${icon("file")} Blog ${icon("down")}</button><div id="library-links" hidden><p><a href="${route("blog")}">Blog</a></p><p><a href="${route("cases")}">Case studies</a></p></div>${newsletter()}</div><div class="blog-content"><h1 class="listing-title">Blog</h1><p class="listing-intro">Perspectives, practical frameworks and stories about turning AI opportunities into governed value.</p><section class="feature-wrap" aria-label="Featured perspectives"><div class="feature-scene">${data.articles.map((a, i) => `<div class="feature-slot${i === 0 ? " active" : ""}" data-slot="${i}"><button class="feature-spine" data-spine="${i}" aria-label="Show featured article ${i + 1}: ${esc(a.title)}" tabindex="${i === 0 ? -1 : 0}"></button><div class="feature-panel"${i === 0 ? "" : ' inert aria-hidden="true"'}>${featuredCard(a, i)}</div></div>`).join("")}</div><div class="carousel-controls"><button id="previous" aria-label="Previous featured article">${icon("back")}</button><div class="carousel-dots">${data.articles.map((a, i) => `<button aria-label="Show featured article ${i + 1}" aria-pressed="${i === 0}" data-slide="${i}"></button>`).join("")}</div><button id="next" aria-label="Next featured article">${icon("arrow")}</button></div><p id="feature-status" class="sr-only" aria-live="polite"></p></section><div class="search-row"><label class="search-field">${icon("search")}<input type="search" id="search" placeholder="Search resources" aria-label="Search blog"></label><button class="filter-toggle" aria-controls="filters" aria-expanded="false">${icon("filter")}Advanced filters</button></div><div id="filters" class="filters" hidden><label>Topic<select id="topic"><option value="All">All topics</option>${data.articles.map((a) => `<option>${esc(a.category)}</option>`).join("")}</select></label><label>Content<select id="kind"><option value="All">All editorial content</option><option value="article">Full articles</option><option value="excerpt">Editorial excerpts</option></select></label><button id="reset">Reset filters</button></div><p class="result-count" id="result-count" role="status"></p><section class="article-grid" id="article-grid" aria-label="Blog articles"></section><div class="view-more"><button id="more">View more</button></div></div></main>`;
}
function caseListing() {
  const groups = [
    cases.filter((_, i) => i % 3 === 0),
    cases.filter((_, i) => i % 3 === 1),
    cases.filter((_, i) => i % 3 === 2),
  ];
  return `<main id="main" class="cases-layout"><h1 class="cases-title">Case studies</h1><div class="cases-intro"><div><p>Explore how AI could change the work. From preparing a document review to resolving a finance exception, start with the evidence, the decision and the people who own it.</p></div><div class="intro-media"><video id="intro-video" muted loop playsinline preload="metadata" poster="./assets/research.jpg"><source src="../../assets/bg-signal-blue.mp4" type="video/mp4"></video><button id="video-toggle" aria-label="Play AInatiV film" aria-pressed="false">${icon("play")}</button></div></div><section class="cases-columns" aria-label="Illustrative case studies">${groups.map((g) => `<div class="case-column">${g.map(caseCard).join("")}</div>`).join("")}</section><p class="cases-disclosure">Illustrative workflows, not completed client engagements. No achieved outcomes are represented. Images are illustrative stock photographs.</p></main>`;
}
const chapterRail = (chapters) => `<nav class="chapter-rail" aria-label="On this page"><h2>On this page</h2>${chapters.map(([id, title]) => `<a href="#${id}">${esc(title)}</a>`).join("")}</nav>`;
const mediaFigure = (media, className = "article-figure") => `<figure class="${className}"><img src="${esc(media.src)}" alt="${esc(media.alt)}" loading="lazy" decoding="async" width="${media.src.endsWith(".svg") ? 960 : 1200}" height="${media.src.endsWith(".svg") ? 540 : 800}"><figcaption>${esc(media.caption)}</figcaption></figure>`;
function articleDetail() {
  const a = articles.find(a => a.slug === params.get("id")) || articles[0];
  document.title = `${a.title} — AInatiV`;
  const media = a.media?.length ? [...a.media] : [
    { afterSection: 0, src: "./assets/knowledge.jpg", alt: "A shared workspace for reviewing information.", caption: "Illustrative stock photograph: a setting for reviewing evidence together." },
    { afterSection: 2, src: "./assets/decision-path.svg", alt: "Evidence leads to a decision to fund, prove or hold.", caption: "AInatiV decision path: evidence supports the next commitment." },
  ];
  if (detailVariant === "images-split" && media.length === 1) media.push({ afterSection: 2, src: "./assets/decision-path.svg", alt: "Evidence supports a decision to fund, prove or hold.", caption: "AInatiV decision path: evidence supports the next commitment." });
  const metadata = `<aside class="article-metadata" aria-label="Article information"><dl><dt>Category</dt><dd>${esc(a.category)}</dd><dt>Author</dt><dd>AInatiV</dd><dt>Content</dt><dd>${a.excerpt ? "Editorial excerpt" : "Editorial note"}</dd><dt>Publication date</dt><dd>${publicationDate(a)}${a.dateIsSample ? '<small class="sample-date">Example date</small>' : ""}</dd><dt>Reading time</dt><dd>${Math.max(1, Math.ceil(a.sections.flat().join(" ").split(/\s+/).length / 200))} min</dd><dt>Share</dt><dd><button id="copy-link">${icon("link")} Copy link</button><span role="status" id="copy-status"></span></dd></dl></aside>`;
  const intro = `<h1>${esc(a.title)}</h1><p class="summary">${esc(a.summary)}</p>`;
  const sections = a.sections.map(([title, text], i) => {
    const sectionMedia = !hasDetailImages ? "" : detailVariant === "images-inline" ? media.filter(m => m.afterSection === i).map(m => mediaFigure(m)).join("") : i === Math.min(2, a.sections.length - 1) && media[1] ? mediaFigure(media[1]) : "";
    return `<section id="article-section-${i}" class="${detailVariant === "images-split" && sectionMedia ? "split-section" : ""}"><div class="section-copy"><h2>${esc(title)}</h2><p>${esc(text)}</p></div>${sectionMedia}</section>`;
  }).join("");
  const body = `<div class="article-body"><blockquote>${esc(a.principle)}</blockquote>${sections}<p class="evidence">${esc(a.evidence)}</p>${a.excerpt ? `<p><a class="solid" href="${route("article", a.baseSlug)}">Read the complete note ${icon("arrow")}</a></p>` : ""}</div>`;
  return `<main id="main" class="detail-preview">${detailVariant === "images-inline" ? `<div class="story-cover">${art(data.articles.findIndex(x => x.category === a.category))}</div>` : ""}<article class="article-detail">${detailVariant === "images-split" ? `<div class="editorial-intro"><div>${intro}</div>${mediaFigure(media[0], "article-figure editorial-cover")}</div>` : intro}${metadata}${detailVariant === "text-chapters" ? `<div class="article-reading">${chapterRail(a.sections.map(([title], i) => [`article-section-${i}`, title]))}${body}</div>` : body}</article><section class="related"><h2>More perspectives</h2><div class="article-grid">${data.articles.filter(x => x.category !== a.category).map((a, i) => card(a, i)).join("")}</div></section></main>`;
}
function caseDetail() {
  const c = cases.find(c => c.id === params.get("id")) || cases[0];
  document.title = `${c.title} — AInatiV`;
  const chapters = [["challenge", "The challenge"], ["approach", "The approach"], ["human-review", "Human review"], ["evidence", "Evaluation"], ["next-step", "Next step"]];
  const photo = { src: `./assets/${c.image}.jpg`, alt: "A workplace setting illustrating the workflow.", caption: "Illustrative stock photograph; no client engagement is represented." };
  const teamwork = { src: "./assets/service.jpg", alt: "Colleagues reviewing work together.", caption: "Illustrative stock photograph: assistance prepares; an authorised person decides." };
  const intro = `<div class="case-heading-content"><h1>${esc(c.title)}</h1><p class="case-deck">${esc(c.summary)}</p><p class="disclosure">Illustrative workflow · ${esc(c.industry)} · 4-minute read · No client engagement or achieved result is represented.</p></div>`;
  const context = `<aside class="case-context"><h2>Workflow context</h2><p>${esc(c.industry)}</p><h3>Decision owner</h3><p>An authorised reviewer</p><h3>Focus</h3><p>${esc(c.problem)}</p></aside>`;
  const story = `<article class="case-story"><section class="case-section" id="challenge"><h2>Understand the work.<br>Expose the risk.</h2><div><p>${esc(c.situation)}</p><p>${esc(c.challenge)}</p></div></section><section class="case-section ${detailVariant === "images-split" ? "split-section" : ""}" id="approach"><div class="section-copy"><h2>Bound the assistance.<br>Keep the judgement.</h2><p>${esc(c.approach)}</p>${c.steps.slice(0, 2).map(([t, p]) => `<h3>${esc(t)}</h3><p>${esc(p)}</p>`).join("")}</div>${detailVariant === "images-split" ? mediaFigure(teamwork, "case-figure") : ""}</section><div class="case-interlude">${detailVariant === "images-inline" ? mediaFigure(teamwork, "case-figure") : ""}<blockquote>Assistance prepares.<br>An authorised person decides.<small>AInatiV operating principle · Not a client testimonial</small></blockquote></div><section class="case-section" id="human-review"><h2>Human review is a decision boundary.</h2><div>${c.steps.slice(2).map(([t, p]) => `<h3>${esc(t)}</h3><p>${esc(p)}</p>`).join("")}</div></section><section class="case-section" id="evidence"><h2>What would justify the next step?</h2><div><p>These are evaluation questions, not measured results.</p><ul>${c.evidence.map(e => `<li>${esc(e)}</li>`).join("")}</ul></div></section><section class="case-section" id="next-step"><h2>A decision needs evidence.</h2><div><p>${esc(c.next)}</p><a href="/contact">Discuss a priority ${icon("arrow")}</a></div></section><section class="case-related"><h2>More workflows to explore</h2><div class="${hasDetailImages ? "cases-columns" : "related-text-links"}">${cases.filter(x => x.industry !== c.industry).slice(0, 2).map(x => hasDetailImages ? caseCard(x) : `<a href="${route("case", x.id)}"><h3>${esc(x.title)} ${icon("arrow")}</h3><p>${esc(x.summary)}</p></a>`).join("")}</div></section></article>`;
  return `<main id="main" class="detail-preview"><header class="case-hero"><nav class="breadcrumb" aria-label="Breadcrumb"><a href="${route("cases")}">Case studies</a><span>/</span><span>${esc(c.industry)}</span></nav>${detailVariant === "text-chapters" ? "" : `<nav class="case-chapters" aria-label="Case study chapters">${[chapters[0], chapters[1], chapters[3]].map(([id, title]) => `<a href="#${id}">${title}</a>`).join("")}</nav>`}${detailVariant === "images-split" ? `<div class="editorial-intro">${intro}${mediaFigure(photo, "case-figure editorial-cover")}</div>` : intro}${context}</header>${detailVariant === "images-inline" ? mediaFigure(photo, "case-figure case-lead-image") : ""}${detailVariant === "text-chapters" ? `<div class="case-reading">${chapterRail(chapters)}${story}</div>` : story}</main>`;
}
const markup = header() + ({ blog, article: articleDetail, cases: caseListing, case: caseDetail }[page])() + '<div class="page-transition" data-phase="idle" aria-hidden="true"></div>';
// Resolve imported production assets before attaching images, avoiding relative-path requests.
host.innerHTML = markup.replace(/(?:\.\.\/\.\.\/|\.\/)assets\/([^"<> ]+)/g, (src, filename) => assetURLs[filename] || src);
if (page === "blog") {
  let slide = 0,
    limit = 11;
  const scene = host.querySelector(".feature-scene");
  const slots = [...scene.querySelectorAll(".feature-slot")];
  const sizeCards = () => {
    const mobile = matchMedia("(max-width: 800px)").matches;
    const styles = getComputedStyle(scene);
    const gutter = parseFloat(styles.paddingLeft) + parseFloat(styles.paddingRight);
    const gap = parseFloat(styles.columnGap) || 0;
    const width = scene.clientWidth - gutter - (mobile ? 0 : (slots.length - 1) * (16 + gap));
    scene.style.setProperty("--feature-card-width", `${width}px`);
  };
  resizeObserver = new ResizeObserver(sizeCards);
  resizeObserver.observe(scene);
  sizeCards();
  function showSlide(animate = false) {
    if (animate) scene.dataset.switched = "true";
    slots.forEach((slot, index) => {
      const active = index === slide;
      slot.classList.toggle("active", active);
      const panel = slot.querySelector(".feature-panel");
      panel.inert = !active;
      panel.setAttribute("aria-hidden", String(!active));
      slot.querySelector(".feature-spine").tabIndex = active ? -1 : 0;
      const link = slot.querySelector(".feature-card");
      if (active) link.id = "feature-card"; else link.removeAttribute("id");
    });
    host.querySelectorAll("[data-slide]").forEach(button => button.setAttribute("aria-pressed", Number(button.dataset.slide) === slide));
    host.querySelector("#feature-status").textContent = `Featured article ${slide + 1} of ${data.articles.length}: ${data.articles[slide].title}`;
  }
  host.querySelectorAll("[data-spine]").forEach(button => button.addEventListener("click", () => { slide = Number(button.dataset.spine); showSlide(true); }));
  showSlide();
  host.querySelector("#previous").onclick = () => {
    slide = (slide + data.articles.length - 1) % data.articles.length;
    showSlide(true);
  };
  host.querySelector("#next").onclick = () => {
    slide = (slide + 1) % data.articles.length;
    showSlide(true);
  };
  host.querySelectorAll("[data-slide]").forEach(
    (b) =>
      (b.onclick = () => {
        slide = Number(b.dataset.slide);
        showSlide(true);
      }),
  );
  const search = host.querySelector("#search"),
    topic = host.querySelector("#topic"),
    kind = host.querySelector("#kind");
  function render() {
    const query = search.value.toLowerCase().trim();
    const matches = articles.filter(
      (a) =>
        (topic.value === "All" || a.category === topic.value) &&
        (kind.value === "All" ||
          Boolean(a.excerpt) === (kind.value === "excerpt")) &&
        `${a.title} ${a.summary} ${a.category}`.toLowerCase().includes(query),
    );
    const visible = matches.slice(0, limit);
    host.querySelector("#article-grid").innerHTML = visible.length
      ? visible.map((a, i) => card(a, i, i === 0)).join("")
      : `<div class="empty"><h2>No perspectives found.</h2><p>Try a different search or reset the filters.</p><button id="empty-reset">Reset filters</button></div>`;
    host.querySelector("#result-count").textContent =
      `Showing ${visible.length} of ${matches.length} resources${articles.length !== matches.length ? ` · ${articles.length} total` : ""}`;
    host.querySelector("#more").hidden = limit >= matches.length;
    host.querySelector("#empty-reset")?.addEventListener("click", reset);
  }
  function reset() {
    search.value = "";
    topic.value = "All";
    kind.value = "All";
    limit = 11;
    render();
  }
  search.oninput = () => {
    limit = 11;
    render();
  };
  topic.onchange = kind.onchange = () => {
    limit = 11;
    render();
  };
  host.querySelector("#reset").onclick = reset;
  host.querySelector("#more").onclick = () => {
    limit += 6;
    render();
  };
  host.querySelector(".filter-toggle").onclick = (e) => {
    const open = e.currentTarget.getAttribute("aria-expanded") !== "true";
    e.currentTarget.setAttribute("aria-expanded", open);
    host.querySelector("#filters").hidden = !open;
  };
  host.querySelector("#library-select").onclick = (e) => {
    const open = e.currentTarget.getAttribute("aria-expanded") !== "true";
    e.currentTarget.setAttribute("aria-expanded", open);
    host.querySelector("#library-links").hidden = !open;
  };
  render();
}
if (page === "article")
  host.querySelector("#copy-link").onclick = async () => {
    const status = host.querySelector("#copy-status");
    try {
      if (!navigator.clipboard) throw new Error("unavailable");
      await navigator.clipboard.writeText(location.href);
      status.textContent = "Link copied.";
    } catch {
      status.innerHTML = `<label>Copy this URL <input aria-label="Article URL" value="${esc(location.href)}" readonly></label>`;
      status.querySelector("input").select();
    }
  };
if (page === "cases") {
  const video = host.querySelector("#intro-video"),
    b = host.querySelector("#video-toggle");
  b.onclick = async () => {
    if (video.paused) {
      try {
        await video.play();
        b.innerHTML = icon("pause");
        b.setAttribute("aria-label", "Pause AInatiV film");
        b.setAttribute("aria-pressed", "true");
      } catch {
        b.setAttribute("aria-label", "Retry film playback");
      }
    } else {
      video.pause();
      b.innerHTML = icon("play");
      b.setAttribute("aria-label", "Play AInatiV film");
      b.setAttribute("aria-pressed", "false");
    }
  };
}

if (["blog", "article", "cases", "case"].includes(page)) {
  const overlay = host.querySelector(".page-transition");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const finishEntry = () => {
    try { sessionStorage.removeItem("ainativ-learn-entry"); } catch {}
    host.removeAttribute("data-blog-entry");
    overlay.dataset.phase = "idle";
  };
  let entering = false;
  try { entering = sessionStorage.getItem("ainativ-learn-entry") === "1"; } catch {}
  if (entering && !reducedMotion.matches) {
    overlay.dataset.phase = "entering";
    frame(() => frame(finishEntry));
  }
  let navigating = false;
  listen(document, "click", async event => {
    const link = event.target.closest("a[href]");
    if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || link.target || link.hasAttribute("download") || reducedMotion.matches) return;
    const target = new URL(link.href, location.href);
    if (target.origin !== location.origin || !/^\/learn(?:\/|$)/.test(target.pathname) || target.href === location.href || (target.pathname === location.pathname && target.search === location.search && target.hash)) return;
    event.preventDefault();
    if (navigating) return;
    navigating = true;
    overlay.dataset.phase = "leaving";
    try { sessionStorage.setItem("ainativ-learn-entry", "1"); } catch {}
    await wait(400);
    if (controller.signal.aborted) return;
    location.assign(target.href);
  });
  listen(window, "pageshow", event => {
    if (event.persisted) { navigating = false; finishEntry(); }
  });
}

// Native observer: image-led reveals once, headings only in the reading flow.
if (isCase && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  caseObserver = new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) {
      entry.target.classList.add("motion-entered");
      caseObserver.unobserve(entry.target);
    }
  }, { threshold: 0.12 });
  host.querySelectorAll(".case-image, .case-figure img, .case-section h2").forEach(element => caseObserver.observe(element));
}

return () => {
  controller.abort(); resizeObserver?.disconnect(); caseObserver?.disconnect();
  frames.forEach(cancelAnimationFrame); timers.forEach(clearTimeout);
  host.querySelector("video")?.pause(); host.replaceChildren();
};
}
