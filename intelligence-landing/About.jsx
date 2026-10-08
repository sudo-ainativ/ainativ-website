import { useEffect, useRef } from 'react';
import teamImage from './assets/bg-signal-blue.jpg';
import './about.css';

export default function About() {
  const mainRef = useRef(null);

  useEffect(() => {
    const main = mainRef.current;
    const items = [...main.querySelectorAll('.about-reveal')];
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    main.classList.add('about-motion');
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('about-in'); observer.unobserve(entry.target); }
    }), { threshold: 0.1, rootMargin: '0px 0px -6% 0px' });
    items.forEach((el) => observer.observe(el));
    return () => { observer.disconnect(); main.classList.remove('about-motion'); };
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

  return <main className="about-page" id="about-top" ref={mainRef}>
    <section className="about-wrap about-hero" aria-labelledby="about-title">
      <h1 id="about-title">The people behind the decisions.</h1>
    </section>

    <section className="about-band" aria-labelledby="about-story-title"><article className="about-wrap about-section about-prose about-reveal">
      <h2 id="about-story-title">How we think about AI work</h2>
      <p>Better AI decisions begin with human judgement: people willing to ask the difficult question, examine the evidence and take responsibility for the next move. The technology is part of the answer. It is not a substitute for the thinking.</p>
      <h3>Where AI work goes wrong</h3>
      <p>AI work often loses its way long before delivery. A tool is chosen before the work is understood. A compelling demonstration stands in for a business case. A recommendation leaves the room, but responsibility does not.</p>
      <h3>How we approach it</h3>
      <p>We start with the people who know the workflow, and with what makes the difficult cases difficult. We show our working, distinguishing what is known from what is inferred. We agree who owns each decision before anything moves forward, and we compare the value of a change with its full cost, including a simpler non-AI alternative.</p>
      <p>Pursue, validate and hold are all legitimate decisions when the reasoning supports them. Our job is to keep the problem, the evidence and the responsibility connected until one is made.</p>
      <p>If you would like to talk it through, <a href="/contact">get in touch</a> and bring a real question.</p>
    </article></section>

    <section className="about-wrap about-section about-team" aria-labelledby="about-team-title">
      <div className="about-head about-reveal"><h2 id="about-team-title">The team</h2><p>Small working teams, shaped around the problem and led by senior people.</p></div>
      <img className="about-team-image about-reveal" src={teamImage} alt="" width="1920" height="1080" loading="lazy" decoding="async" />
    </section>
  </main>;
}
