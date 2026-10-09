import { useEffect, useRef, useState } from 'react';
import contactImage from './assets/bg-signal-blue.jpg';
import './contact.css';

export default function Contact() {
  const intent = new URLSearchParams(window.location.search).get('intent');
  const procurement = intent === 'procurement';
  const governance = intent === 'governance';
  const [email, setEmail] = useState('');
  const [reviewing, setReviewing] = useState(false);
  const [copyStatus, setCopyStatus] = useState('');
  const [copying, setCopying] = useState(false);
  const mainRef = useRef(null);
  const reviewHeading = useRef(null);
  const emailInput = useRef(null);
  const previousReviewing = useRef(false);

  useEffect(() => {
    if (reviewing) reviewHeading.current?.focus();
    else if (previousReviewing.current) emailInput.current?.focus();
    previousReviewing.current = reviewing;
  }, [reviewing]);

  useEffect(() => {
    const main = mainRef.current;
    const items = [...main.querySelectorAll('.contact-reveal')];
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    main.classList.add('contact-motion');
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('contact-in'); observer.unobserve(entry.target); }
    }), { threshold: 0.1, rootMargin: '0px 0px -6% 0px' });
    items.forEach((el) => observer.observe(el));
    return () => { observer.disconnect(); main.classList.remove('contact-motion'); };
  }, []);

  async function copyEmail() {
    setCopying(true);
    setCopyStatus('');
    try {
      await navigator.clipboard.writeText(email.trim());
      setCopyStatus('Copied to your clipboard.');
    } catch {
      setCopyStatus('Copy was unavailable. Select and copy the email manually.');
    } finally {
      setCopying(false);
    }
  }

  return <main className="contact-page" id="contact-top" ref={mainRef}>
    <section className="contact-wrap contact-hero" aria-labelledby="contact-title">
      <h1 id="contact-title">{procurement ? 'Ask a procurement question.' : governance ? 'Discuss governance.' : 'Bring us the AI decision you need to make.'}</h1>
      <p>{procurement ? 'Tell us what information you need to assess AI natiV as a supplier.' : governance ? 'Start with the initiative, ownership and evidence needed for a reviewable decision.' : 'A new opportunity, a stalled pilot or a backlog that needs prioritising. Tell us what the business is trying to change.'}</p>
    </section>

    <div className="contact-wrap contact-layout">
      <aside className="contact-next contact-reveal">
        <img className="contact-image" src={contactImage} alt="" width="1920" height="1080" loading="lazy" decoding="async" />
      </aside>

      <section className="contact-brief contact-reveal" aria-label="Contact">
        <form hidden={reviewing} autoComplete="off" aria-describedby="contact-form-note" onSubmit={(event) => {
          event.preventDefault();
          setCopyStatus('');
          setReviewing(true);
        }}>
          <div className="contact-field">
            <label htmlFor="contact-email">Work email</label>
            <input id="contact-email" name="email" type="email" autoComplete="email" required value={email} ref={emailInput} onChange={(event) => setEmail(event.target.value)} />
          </div>
          <p className="contact-form-note" id="contact-form-note">This form lets you review and copy your email; it does not send an enquiry.</p>
          <button className="contact-primary" type="submit">Review email <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 6l6 6-6 6" /></svg></button>
        </form>

        {reviewing && <div className="contact-review">
          <h2 id="contact-review-title" ref={reviewHeading} tabIndex={-1}>Not sent yet</h2>
          <p className="contact-intro">This page cannot send your email. You are about to share <strong>{email.trim()}</strong>; copy it to pass on, or edit it.</p>
          <div className="contact-review-buttons">
            <button className="contact-primary" type="button" onClick={copyEmail} disabled={copying}>{copying ? 'Copying...' : 'Copy email'}</button>
            <button className="contact-secondary" type="button" disabled={copying} onClick={() => { setCopyStatus(''); setReviewing(false); }}>Edit</button>
          </div>
          <p className="contact-copy-status" role="status" aria-live="polite" aria-atomic="true">{copyStatus}</p>
        </div>}
      </section>
    </div>
  </main>;
}
