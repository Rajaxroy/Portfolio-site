import { caseStudies, payroll, studyPath } from '../content/case-studies';
import profile from '../content/profile.json';
import { ContactActions, Experience } from './portfolio-interactions';
import { Tags } from './tags';

import { SiteHeader, SiteFooter } from './site-shell';

function Impact() {
  return (
    <aside className="impact" aria-labelledby="impact-title">
      <div className="impact-content">
        <p className="eyebrow impact-company">Razorpay</p>
        <h2 id="impact-title">Automated PF payment success</h2>
        <p className="impact-value">99<span>%</span></p>
        <div className="comparison">
          <div className="comparison-label"><span>Before</span><strong>~40–50%</strong></div>
          <div className="bar before" aria-hidden="true"><span /></div>
          <div className="comparison-label"><span>After</span><strong>99%</strong></div>
          <div className="bar after" aria-hidden="true"><span /></div>
        </div>
      </div>
      <div className="impact-note">
        <p>Across 1,500+ organizations and 3,000+ monthly workflows</p>
        <a href={studyPath(payroll)}>Read the Razorpay case study</a>
      </div>
    </aside>
  );
}

function StudyCard({ study }) {
  const isPayroll = study.slug === payroll.slug;

  return (
    <article className="study-card">
      <div className={'study-card-feature ' + (isPayroll ? 'study-card-payroll' : 'study-card-roleos')}>
        <p className="eyebrow">{study.category}</p>
        {isPayroll ? (
          <p className="study-card-stat">~40–50% <span aria-hidden="true">→</span><span className="visually-hidden">to</span> 99%</p>
        ) : (
          <ol className="project-flow" aria-label="How RoleOS matches jobs">
            <li>Parse résumé</li>
            <li>Discover jobs</li>
            <li>Match by rules</li>
          </ol>
        )}
      </div>
      <div className="study-card-body">
        <h3>{study.cardTitle}</h3>
        <p>{study.cardSummary}</p>
        <div className="actions">
          <a className="button secondary" href={studyPath(study)} aria-label={'Read case study: ' + study.cardTitle}>Read case study</a>
          {study.links && <a className="text-link" href={study.links[0][1]} target="_blank" rel="noopener noreferrer">View project</a>}
        </div>
      </div>
    </article>
  );
}

export default function Portfolio() {
  return (
    <>
      <SiteHeader home />
      <main id="main" className="shell">
        <section className="hero" aria-labelledby="hero-title">
          <div className="intro">
            <p className="eyebrow role">{profile.title}</p>
            <h1 id="hero-title">{profile.name}</h1>
            <p className="summary">{profile.summary}</p>
            <p className="hero-meta">{profile.location}<span aria-hidden="true">·</span>Python, Go and TypeScript</p>
            <div className="actions">
              <a className="button primary" href="#experience">View experience</a>
              <a className="button secondary" href={profile.resume} target="_blank" rel="noopener">View résumé</a>
            </div>
          </div>
          <Impact />
        </section>
        <dl className="highlights-strip" aria-label="Additional career highlights">
          <div><dt>Employee-level transactions reconciled monthly</dt><dd>100,000+</dd></div>
          <div><dt>Daily loan eligibility requests at Kinara Capital</dt><dd>2,000+</dd></div>
        </dl>
        <section id="experience" className="section" aria-labelledby="experience-title">
          <h2 id="experience-title" className="section-title">Experience</h2>
          <Experience jobs={profile.experience} />
        </section>
        <section id="projects" className="section" aria-labelledby="projects-title">
          <h2 id="projects-title" className="section-title">Case studies</h2>
          <div className="study-grid">
            {caseStudies.map(study => <StudyCard key={study.slug} study={study} />)}
          </div>
        </section>
        <section id="skills" className="section" aria-labelledby="skills-title">
          <h2 id="skills-title" className="section-title">Technical skills</h2>
          <div className="skills-grid">
            {profile.skills.map(group => (
              <article key={group.name} className="skill-group">
                <h3>{group.name}</h3>
                <Tags items={group.items} />
              </article>
            ))}
          </div>
          <div className="familiarity"><p>Working knowledge</p><Tags items={profile.familiarity} /></div>
        </section>
        <section id="education" className="section" aria-labelledby="education-title">
          <h2 id="education-title" className="section-title">Education</h2>
          <article className="education">
            <div><h3>{profile.education.degree}</h3><p>{profile.education.institution}</p></div>
            <p className="job-date">{profile.education.dates}</p>
          </article>
        </section>
        <section id="contact" className="section contact" aria-labelledby="contact-title">
          <div>
            <h2 id="contact-title" className="section-title">Let’s talk</h2>
            <p>Reach out about backend engineering roles or a project you’d like to discuss.</p>
            <p className="location">{profile.location} · UTC+5:30</p>
          </div>
          <div>
            <ContactActions email={profile.email} />
            <div className="contact-links">
              <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a href={profile.resume} target="_blank" rel="noopener">Résumé</a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
