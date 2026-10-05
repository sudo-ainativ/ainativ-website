import { useEffect, useRef, useState } from 'react';
import './contact.css';

const defaultFields = [
  { name: 'name', label: 'Name', autoComplete: 'name' },
  { name: 'email', label: 'Work email', type: 'email', autoComplete: 'email' },
  { name: 'company', label: 'Company', autoComplete: 'organization' },
  { name: 'role', label: 'Role', autoComplete: 'organization-title' },
  { name: 'decision', label: 'What is the AI decision you need to make?', multiline: true, hint: 'Tell us what the business is trying to change, what is getting in the way and what a useful outcome would look like.' },
  { name: 'workflow', label: 'Which workflow or team is involved?', optional: true },
  { name: 'timing', label: 'Is there a timing or decision milestone?', optional: true },
];

export default function Contact() {
  const intent = new URLSearchParams(window.location.search).get('intent');
  const procurement = intent === 'procurement';
  const governance = intent === 'governance';
  const fields = defaultFields.filter((field) => !procurement || !['role', 'workflow', 'timing'].includes(field.name)).map((field) => field.name === 'decision' && (procurement || governance) ? {
    ...field,
    label: procurement ? 'What procurement information do you need?' : 'Which governance decision needs attention?',
    hint: procurement ? 'Describe the policy, information-handling or procurement questions relevant to your review. Do not include sensitive records.' : 'Tell us about the initiative, its owner, evidence gaps and the review or decision you need to prepare.',
  } : field);
  const [brief, setBrief] = useState(() => Object.fromEntries(fields.map(({ name }) => [name, ''])));
  const [reviewing, setReviewing] = useState(false);
  const [copyStatus, setCopyStatus] = useState('');
  const [copying, setCopying] = useState(false);
  const reviewHeading = useRef(null);
  const firstInput = useRef(null);
  const previousReviewing = useRef(false);

  useEffect(() => {
    if (reviewing) reviewHeading.current?.focus();
    else if (previousReviewing.current) firstInput.current?.focus();
    previousReviewing.current = reviewing;
  }, [reviewing]);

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

  return <main className="contact-page" id="contact-top">
    <div className="contact-wrap">
      <section className="contact-hero" aria-labelledby="contact-title">
        <div>
          <p className="contact-eyebrow">AInatiV / Contact</p>
          <h1 id="contact-title">{procurement ? 'Ask a procurement question.' : governance ? 'Discuss governance.' : 'Bring us the AI decision you need to make.'}</h1>
        </div>
        <div className="contact-hero-copy">
          <p>{procurement ? 'Tell us what information you need to assess AInatiV as a supplier.' : governance ? 'Start with the initiative, ownership and evidence needed for a reviewable decision.' : 'A new opportunity, a stalled pilot or a backlog that needs prioritising — tell us what the business is trying to change.'}</p>
          <span className="contact-caption">Start with the business. Not the technology.</span>
        </div>
      </section>

      <div className="contact-layout">
        <section className="contact-brief" aria-labelledby={reviewing ? 'contact-review-title' : 'contact-form-title'}>
          <div hidden={reviewing}>
            <p className="contact-eyebrow">01 / Your brief</p>
            <h2 id="contact-form-title">A useful place to start.</h2>
            <p className="contact-intro">Prepare a short brief for a conversation with AInatiV.</p>
            <p className="contact-form-note" id="contact-form-note">All fields are required unless marked optional. This form prepares a brief; it does not send an enquiry.</p>
            <form autoComplete="off" aria-describedby="contact-form-note" onSubmit={(event) => {
              event.preventDefault();
              setCopyStatus('');
              setReviewing(true);
            }}>
              {fields.map(({ name, label, type, autoComplete, multiline, hint, optional }) => {
                const props = {
                  id: `contact-${name}`, name, required: !optional, value: brief[name],
                  autoComplete: autoComplete || 'off',
                  'aria-describedby': hint ? `contact-${name}-hint` : undefined,
                  onChange: (event) => setBrief((current) => ({ ...current, [name]: event.target.value })),
                };
                return <div className="contact-field" key={name}>
                  <label htmlFor={props.id}>{label}{optional && <span className="contact-optional"> (optional)</span>}</label>
                  {hint && <p className="contact-field-hint" id={`contact-${name}-hint`}>{hint}</p>}
                  {multiline ? <textarea {...props} rows={6} /> : <input {...props} type={type || 'text'} ref={name === 'name' ? firstInput : undefined} />}
                </div>;
              })}
              <div className="contact-actions">
                <p className="contact-action-note">A moment to check your thinking.</p>
                <button className="contact-primary" type="submit">Review enquiry <span aria-hidden="true">&#8594;</span></button>
                <a href="#contact-details">How this form handles your details</a>
              </div>
            </form>
          </div>

          {reviewing && <div className="contact-review">
            <p className="contact-eyebrow">02 / Check your brief</p>
            <h2 id="contact-review-title" ref={reviewHeading} tabIndex={-1}>Review your enquiry</h2>
            <p className="contact-unsent">Your enquiry has not been sent.</p>
            <p className="contact-intro">Check the details below. You can edit your brief or copy it for sharing separately.</p>
            <dl className="contact-review-details">{fields.map(({ name, label }) => <div key={name}>
              <dt>{label}</dt><dd>{brief[name].trim() || 'Not provided'}</dd>
            </div>)}</dl>
            <div className="contact-actions">
              <div className="contact-review-buttons">
                <button className="contact-primary" type="button" onClick={copyEnquiry} disabled={copying}>{copying ? 'Copying...' : 'Copy enquiry'}<span aria-hidden="true">&#8599;</span></button>
                <button className="contact-secondary" type="button" disabled={copying} onClick={() => { setCopyStatus(''); setReviewing(false); }}>Edit details</button>
              </div>
              <p className="contact-copy-status" role="status" aria-live="polite" aria-atomic="true">{copyStatus}</p>
              <a href="#contact-details">How this form handles your details</a>
            </div>
          </div>}
        </section>

        <aside className="contact-next" aria-labelledby="contact-next-title">
          <p className="contact-eyebrow">The conversation ahead</p>
          <h2 id="contact-next-title">When you share an enquiry</h2>
          <p className="contact-next-intro">A possible path to discuss, not a confirmation of submission or an agreed engagement.</p>
          <ol>
            <li><span className="contact-step" aria-hidden="true">01</span><div><h3>Senior review</h3><p>A senior review would consider the decision, the business context and where support could be useful.</p></div></li>
            <li><span className="contact-step" aria-hidden="true">02</span><div><h3>A conversation about fit</h3><p>If there is a potential fit, a conversation could clarify the problem, your priorities and the kind of support you need.</p></div></li>
            <li><span className="contact-step" aria-hidden="true">03</span><div><h3>Agree a next step</h3><p>If both sides decide to continue, agree a useful next step together, with scope and responsibilities made clear.</p></div></li>
          </ol>
          <p className="contact-aside-note">You do not need a finished business case.<br />A clear question is a useful beginning.</p>
        </aside>
      </div>

      <section className="contact-details" id="contact-details" aria-labelledby="contact-details-title" tabIndex={-1}>
        <p className="contact-eyebrow">About this form</p>
        <div><h2 id="contact-details-title">How this form handles your details</h2>
          <div><p>The brief is held only in this page's temporary memory while you prepare and review it. This form does not send your details over the network or write them to cookies, local storage or a database. Leaving or reloading this page clears the brief.</p>
            <p>Choosing Copy enquiry writes the brief to your device's clipboard. That copy is outside this form and may remain after you leave the page. Only paste it somewhere you intend to share it. Your browser may independently offer autofill or remember entries according to your settings.</p>
            <p>Avoid including confidential, sensitive or personal information about other people. This explanation covers this form's behaviour; it is not a legal privacy policy.</p></div>
        </div>
      </section>
    </div>
  </main>;
}
