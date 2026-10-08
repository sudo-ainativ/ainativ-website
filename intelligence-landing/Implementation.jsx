import { useEffect, useRef } from 'react';
import signalImage from './assets/bg-signal-blue.jpg';
import './implementation.css';

export default function Implementation() {
  const mainRef = useRef(null);

  useEffect(() => {
    const main = mainRef.current;
    const items = [...main.querySelectorAll('.imp-reveal')];
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    main.classList.add('imp-motion');
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('imp-in'); observer.unobserve(entry.target); }
    }), { threshold: 0.1, rootMargin: '0px 0px -6% 0px' });
    items.forEach((el) => observer.observe(el));
    return () => { observer.disconnect(); main.classList.remove('imp-motion'); };
  }, []);

  useEffect(() => {
    const target = window.location.hash && document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
    if (!target) return undefined;
    const go = () => target.scrollIntoView({ behavior: 'instant' });
    go();
    if (document.readyState === 'complete') return undefined;
    window.addEventListener('load', go, { once: true });
    return () => window.removeEventListener('load', go);
  }, []);

  return <main className="implementation-page" id="implementation-top" ref={mainRef}>
    <section className="imp-wrap imp-hero" aria-labelledby="imp-title">
      <h1 id="imp-title">Change the workflow. Prove the value.</h1>
      <p>Take a selected AI opportunity into everyday work, with a clear owner, a bounded intervention and evidence at every decision.</p>
    </section>

    <section className="imp-band" aria-labelledby="imp-approach-title">
      <div className="imp-wrap imp-section imp-layout">
        <article className="imp-prose imp-reveal">
          <h2 id="imp-approach-title">How we implement</h2>
          <p>A decision is only as good as what happens next. AInatiV co-builds with your engineers, operators and owners, so the people who will run the solution are part of building it.</p>

          <h3 id="imp-start-title">A sound starting point</h3>
          <p>Start with an opportunity worth testing, and make the conditions for delivery explicit before committing to a build. That means an accountable owner, a credible view of current effort and cost, approved access to representative inputs, named decision rights and agreed success criteria. Not everything needs to be ready. The gaps do need to be known.</p>

          <h3 id="imp-fund-title">Implementing what you fund</h3>
          <p>The case travels with the build. The baseline, readiness conditions, cost of ownership and success measures agreed at FUND become the implementation brief.</p>
          <p>PROVE applies the same discipline at smaller scale: a defined question, a short measured step and a clear answer that either moves the case to FUND or sets it aside with a reason.</p>

          <h3 id="imp-stages-title">Four stages, with evidence before the next step</h3>
          <p>We begin by scoping the change, mapping the process with the people who do the work and agreeing what must stay under human control. We then prototype and evaluate with representative cases, including difficult and incomplete ones, alongside experienced reviewers.</p>
          <p>If the evidence justifies it, we integrate and govern: connecting approved records, applying access controls and building traceability and human sign-off into the workflow. Finally, we adopt and measure, introducing the work to an agreed group and comparing what we observe with the original baseline.</p>
          <p>Each stage ends with a decision, and the owner chooses whether to scale, adjust or stop. To talk through a workflow of your own, <a href="/contact">get in touch</a>.</p>
        </article>

        <img className="imp-image imp-reveal" src={signalImage} alt="" width="1920" height="1080" loading="lazy" decoding="async" />
      </div>
    </section>
  </main>;
}
