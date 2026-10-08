import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import contactImage from './assets/bg-signal-blue.jpg';
import './contact.css';

const defaultFields = [
  { name: 'name', label: 'Name', autoComplete: 'name' },
  { name: 'email', label: 'Work email', type: 'email', autoComplete: 'email' },
  { name: 'company', label: 'Company', autoComplete: 'organization' },
  { name: 'decision', label: 'What is the AI decision you need to make?', multiline: true },
];

export default function Contact() {
  const intent = new URLSearchParams(window.location.search).get('intent');
  const procurement = intent === 'procurement';
  const governance = intent === 'governance';
  const fields = defaultFields.map((field) => field.name === 'decision' && (procurement || governance) ? {
    ...field,
    label: procurement ? 'What procurement information do you need?' : 'Which governance decision needs attention?',
  } : field);
  const [brief, setBrief] = useState(() => Object.fromEntries(fields.map(({ name }) => [name, ''])));
  const [reviewing, setReviewing] = useState(false);
  const [copyStatus, setCopyStatus] = useState('');
  const [copying, setCopying] = useState(false);
  const mainRef = useRef(null);
  const reviewHeading = useRef(null);
  const firstInput = useRef(null);
  const previousReviewing = useRef(false);

  useEffect(() => {
    if (reviewing) reviewHeading.current?.focus();
    else if (previousReviewing.current) firstInput.current?.focus();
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

  async function copyEnquiry() {
    setCopying(true);
    setCopyStatus('');
    const text = ['AInatiV enquiry brief', 'Your enquiry has not been sent.', '',
      ...fields.map(({ name, label }) => `${label}\n${brief[name].trim() || 'Not provided'}`),
    ].join('\n\n');
    try {
      await navigator.clipboard.writeText(text);
      setCopyStatus('Brief copied to your clipboard.');
    } catch {
      setCopyStatus('Copy was unavailable. Select and copy the details below manually.');
    } finally {
      setCopying(false);
    }
  }

  return <main className="contact-page" id="contact-top" ref={mainRef}>
    <section className="contact-wrap contact-hero" aria-labelledby="contact-title">
      <h1 id="contact-title">{procurement ? 'Ask a procurement question.' : governance ? 'Discuss governance.' : 'Bring us the AI decision you need to make.'}</h1>
      <p>{procurement ? 'Tell us what information you need to assess AInatiV as a supplier.' : governance ? 'Start with the initiative, ownership and evidence needed for a reviewable decision.' : 'A new opportunity, a stalled pilot or a backlog that needs prioritising. Tell us what the business is trying to change.'}</p>
    </section>

    <div className="contact-wrap contact-layout">
      <aside className="contact-next contact-reveal">
        <img className="contact-image" src={contactImage} alt="" width="1920" height="1080" loading="lazy" decoding="async" />
      </aside>

      <section className="contact-brief contact-reveal" aria-labelledby={reviewing ? 'contact-review-title' : 'contact-form-title'}>
        <div hidden={reviewing}>
          <h2 id="contact-form-title">Share your brief</h2>
          <p className="contact-intro" id="contact-form-note">All fields are required. This form prepares a brief for you to copy; it does not send an enquiry.</p>
          <div className="contact-dots" aria-hidden="true" />
          <form autoComplete="off" aria-describedby="contact-form-note" onSubmit={(event) => {
            event.preventDefault();
            setCopyStatus('');
            setReviewing(true);
          }}>
            {fields.map(({ name, label, type, autoComplete, multiline }) => {
              const props = {
                id: `contact-${name}`, name, required: true, value: brief[name],
                autoComplete: autoComplete || 'off',
                onChange: (event) => setBrief((current) => ({ ...current, [name]: event.target.value })),
              };
              return <div className="contact-field" key={name}>
                <label htmlFor={props.id}>{label}</label>
                {multiline ? <textarea {...props} rows={5} /> : <input {...props} type={type || 'text'} ref={name === 'name' ? firstInput : undefined} />}
              </div>;
            })}
            <div className="contact-actions">
              <button className="contact-primary" type="submit">Review enquiry <ArrowRight aria-hidden="true" size={18} /></button>
            </div>
          </form>
        </div>

        {reviewing && <div className="contact-review">
          <h2 id="contact-review-title" ref={reviewHeading} tabIndex={-1}>Review your enquiry</h2>
          <p className="contact-unsent">Your enquiry has not been sent.</p>
          <p className="contact-intro">Check the details below. You can edit your brief or copy it for sharing separately.</p>
          <div className="contact-dots" aria-hidden="true" />
          <dl className="contact-review-details">{fields.map(({ name, label }) => <div key={name}>
            <dt>{label}</dt><dd>{brief[name].trim() || 'Not provided'}</dd>
          </div>)}</dl>
          <div className="contact-actions">
            <div className="contact-review-buttons">
              <button className="contact-primary" type="button" onClick={copyEnquiry} disabled={copying}>{copying ? 'Copying...' : 'Copy enquiry'}</button>
              <button className="contact-secondary" type="button" disabled={copying} onClick={() => { setCopyStatus(''); setReviewing(false); }}>Edit details</button>
            </div>
            <p className="contact-copy-status" role="status" aria-live="polite" aria-atomic="true">{copyStatus}</p>
          </div>
        </div>}
      </section>
    </div>

  </main>;
}
