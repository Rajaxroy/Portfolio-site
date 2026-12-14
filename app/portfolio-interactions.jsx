'use client';

import { useRef, useState } from 'react';
import { Tags } from './tags';

export function Experience({ jobs }) {
  const [active, setActive] = useState(0);
  const tabs = useRef([]);

  function handleTabs(event, index) {
    const last = jobs.length - 1;
    const nextIndex = {
      ArrowRight: index === last ? 0 : index + 1,
      ArrowLeft: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    }[event.key];

    if (nextIndex === undefined) return;
    event.preventDefault();
    setActive(nextIndex);
    tabs.current[nextIndex]?.focus();
  }

  return (
    <div className="experience">
      <div className="experience-tabs" role="tablist" aria-label="Employers">
        {jobs.map((job, index) => (
          <button
            key={job.company}
            ref={node => { tabs.current[index] = node; }}
            className="experience-tab"
            type="button"
            role="tab"
            id={'employer-' + index}
            aria-selected={active === index}
            aria-controls={'role-' + index}
            tabIndex={active === index ? 0 : -1}
            onClick={() => setActive(index)}
            onKeyDown={event => handleTabs(event, index)}
          >
            <span>{job.company}</span>
            <span className="tab-area">{job.area}</span>
          </button>
        ))}
      </div>
      {jobs.map((job, index) => (
        <article
          key={job.company}
          className="experience-panel"
          role="tabpanel"
          id={'role-' + index}
          aria-labelledby={'employer-' + index}
          tabIndex={0}
          hidden={active !== index}
        >
          <p className="job-date">{job.dates}{job.current ? ' · Current' : ''}</p>
          <h3>{job.role}</h3>
          <p>{job.intro}</p>
          <ul className="highlights">{job.highlights.map(item => <li key={item}>{item}</li>)}</ul>
          <Tags items={job.tags} />
        </article>
      ))}
      <noscript>
        <p className="fallback-note">For the complete employment history, open the résumé above.</p>
      </noscript>
    </div>
  );
}

export function ContactActions({ email }) {
  const [message, setMessage] = useState('');
  const emailLink = useRef(null);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setMessage('Email address copied.');
    } catch {
      const range = document.createRange();
      range.selectNodeContents(emailLink.current);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      setMessage('Select Copy in your browser to copy the highlighted email address.');
    }
  }

  return (
    <>
      <div className="email-row">
        <a ref={emailLink} href={'mailto:' + email}>{email}</a>
        <button type="button" className="button secondary" onClick={copyEmail}>Copy email</button>
      </div>
      <p className="copy-status" role="status">{message}</p>
      <a className="button primary" href={'mailto:' + email + '?subject=Hello%20Raja'}>Send an email</a>
    </>
  );
}
