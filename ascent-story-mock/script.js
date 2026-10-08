const decisions = {
  fund: { title: 'The case is strong enough to build.', description: 'Evidence supports the value. Usable data, an accountable owner, appropriate controls and measurable success support implementation.', label: 'FUND', examples: [
    ['Finance operations', 'Invoice exception handling', 'Draft routine resolutions, retain specialist review, and measure handling time and rework.'],
    ['Manufacturing quality', 'Quality-report drafting', 'Assist first drafts for recurring defect codes, with mandatory quality sign-off.'],
  ] },
  prove: { title: 'A promising case, with a gap to close.', description: 'We define and run a bounded test with your team. New evidence determines whether the opportunity moves to FUND, needs further work or should wait.', label: 'PROVE', examples: [
    ['IT operations', 'Service-desk ticket triage', 'Test routing accuracy on a labelled sample before recommending a wider build.'],
    ['Telecom care', 'Repeat-contact routing', 'Check correct journey assignment where inconsistent case data obscures the cause.'],
  ] },
  hold: { title: 'Wait or decline, for a stated reason.', description: 'We do not recommend funding where the value, permission, ownership or measurement is missing. The blocker and the conditions for reconsideration stay visible.', label: 'Non-fund', examples: [
    ['Customer operations', 'Customer-facing assistant', 'Wait until resolution outcomes can distinguish helpful answers from repeat contacts.'],
    ['Legal operations', 'Contract clause review', 'Resolve permission to use sensitive documents before recommending a pilot.'],
  ] },
};
const tabs = [...document.querySelectorAll('[role="tab"]')];
function selectDecision(tab, focus = false) {
  const key = tab.dataset.decision;
  const decision = decisions[key];
  tabs.forEach(button => {
    const selected = button === tab;
    button.setAttribute('aria-selected', String(selected));
    button.tabIndex = selected ? 0 : -1;
  });
  document.querySelector('#decision-panel').setAttribute('aria-labelledby', tab.id);
  document.querySelector('#decision-title').textContent = decision.title;
  document.querySelector('#decision-description').textContent = decision.description;
  document.querySelector('#portfolio').replaceChildren(...decision.examples.map(([sector, title, text]) => {
    const article = document.createElement('article');
    const heading = document.createElement('div');
    const domain = document.createElement('p'); domain.className = 'sector'; domain.textContent = sector;
    const name = document.createElement('h4'); name.textContent = title;
    heading.append(domain, name);
    const body = document.createElement('p'); body.textContent = text;
    const badge = document.createElement('span'); badge.className = `badge ${key}`; badge.textContent = decision.label;
    article.append(heading, body, badge);
    return article;
  }));
  if (focus) tab.focus();
}
tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => selectDecision(tab));
  tab.addEventListener('keydown', event => {
    const keys = { ArrowRight: (index + 1) % tabs.length, ArrowLeft: (index + tabs.length - 1) % tabs.length, Home: 0, End: tabs.length - 1 };
    if (event.key in keys) { event.preventDefault(); selectDecision(tabs[keys[event.key]], true); }
  });
});
selectDecision(tabs[0]);
const links = [...document.querySelectorAll('.chapter-rail nav a')];
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const record = document.querySelector('.travelling-record');
    record.dataset.phase = entry.target.id;
    const states = { discover: ['EVIDENCE', 'A problem takes shape.'], decide: ['FUND', 'A case earns investment.'], vertex: ['MEASURE', 'The original case meets reality.'] };
    const state = states[entry.target.id];
    record.querySelector('.paper-stamp').textContent = state[0];
    document.querySelector('#record-caption').textContent = state[1];
    links.forEach(link => {
      if (link.hash === `#${entry.target.id}`) link.setAttribute('aria-current', 'step');
      else link.removeAttribute('aria-current');
    });
  });
}, { rootMargin: '-10% 0px -65% 0px' });
document.querySelectorAll('.chapter').forEach(chapter => observer.observe(chapter));
const dialog = document.querySelector('#contact-dialog');
document.querySelector('#contact-button').addEventListener('click', () => dialog.showModal());
document.querySelectorAll('.close-dialog').forEach(button => button.addEventListener('click', () => dialog.close()));

const visualObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      visualObserver.unobserve(entry.target);
    }
  });
}, { threshold: .18 });
document.querySelectorAll('.evidence-visual, .case-record').forEach(visual => visualObserver.observe(visual));
document.querySelector('#replay-map').addEventListener('click', () => {
  const map = document.querySelector('.signal-map');
  map.getAnimations({ subtree: true }).forEach(animation => { animation.currentTime = 0; animation.play(); });
});
document.querySelectorAll('.workflow-demo button').forEach(button => {
  button.addEventListener('click', () => {
    const after = button.dataset.mode === 'after';
    document.querySelector('.workflow-demo').dataset.mode = button.dataset.mode;
    document.querySelectorAll('.workflow-demo button').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    document.querySelector('#workflow-icon').textContent = after ? '✧' : '◎';
    document.querySelector('#workflow-action').textContent = after ? 'AI drafts routine cases' : 'Specialist investigates';
    document.querySelector('#workflow-detail').textContent = after ? 'Judgement cases go to specialists' : 'Every case starts manually';
    document.querySelector('#workflow-caption').textContent = after ? 'With AI: routine drafting is assisted. Specialists review the result and retain judgement.' : 'Before: specialists investigate and draft every resolution.';
  });
});
