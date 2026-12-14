import { notFound } from 'next/navigation';
import { caseStudies, studyPath } from '../../../content/case-studies';
import { SiteFooter, SiteHeader } from '../../site-shell';
import { Tags } from '../../tags';

export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const study = caseStudies.find(item => item.slug === slug);
  if (!study) return {};

  return {
    title: study.cardTitle + ' — Raja Roy',
    description: study.cardSummary,
  };
}

export default async function StudyPage({ params }) {
  const { slug } = await params;
  const study = caseStudies.find(item => item.slug === slug);
  if (!study) notFound();

  const related = caseStudies.find(item => item.slug !== slug);
  return (
    <>
      <SiteHeader />
      <main id="main" className="shell">
        <article className="study">
          <header className="study-hero">
            <div>
              <a className="study-back" href="/#projects">All case studies</a>
              <p className="eyebrow study-category">{study.category}</p>
              <h1>{study.title}</h1>
              <p className="study-summary">{study.summary}</p>
              <dl className="study-context">
                <div><dt>Role</dt><dd>{study.context}</dd></div>
                <div><dt>Scope</dt><dd>{study.scope}</dd></div>
              </dl>
              <Tags items={study.technologies} />
            </div>
            <aside className="study-facts" aria-label="Project highlights">
              <dl>
                {study.facts.map(([label, value]) => (
                  <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
                ))}
              </dl>
            </aside>
          </header>
          <div className="study-layout">
            <nav className="study-toc" aria-label="On this page">
              <a href="#problem">The problem</a>
              <a href="#requirements">Requirements</a>
              <a href="#workflow">The workflow</a>
              <a href="#decisions">Engineering decisions</a>
              <a href="#outcome">{study.resultHeading}</a>
            </nav>
            <div className="study-body">
              <section id="problem" className="study-prose" aria-labelledby="problem-title">
                <h2 id="problem-title">The problem</h2>
                {study.problem.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
              </section>
              <section id="requirements" aria-labelledby="requirements-title">
                <h2 id="requirements-title">Requirements</h2>
                <dl className="study-requirements">
                  {study.requirements.map(([title, explanation]) => (
                    <div key={title}><dt>{title}</dt><dd>{explanation}</dd></div>
                  ))}
                </dl>
              </section>
              <section id="workflow" aria-labelledby="workflow-title">
                <h2 id="workflow-title">The workflow</h2>
                <ol className="study-flow">
                  {study.steps.map(([title, description]) => (
                    <li key={title}><h3>{title}</h3><p>{description}</p></li>
                  ))}
                </ol>
              </section>
              <section id="decisions" aria-labelledby="decisions-title">
                <h2 id="decisions-title">Engineering decisions</h2>
                {study.decisions.map(([title, explanation]) => (
                  <div className="decision" key={title}><h3>{title}</h3><p>{explanation}</p></div>
                ))}
                <aside className="study-example">
                  <h3>{study.example.heading}</h3>
                  <p>{study.example.text}</p>
                </aside>
              </section>
              <section className="study-outcome" id="outcome" aria-labelledby="outcome-title">
                <h2 id="outcome-title">{study.resultHeading}</h2>
                <dl className="study-results">
                  {study.outcomes.map(([title, result]) => (
                    <div key={title}><dt>{title}</dt><dd>{result}</dd></div>
                  ))}
                </dl>
                {study.links && (
                  <div className="actions">
                    {study.links.map(([label, href], index) => (
                      <a className={index === 0 ? 'button primary' : 'text-link'} href={href} key={href} target="_blank" rel="noopener noreferrer">{label}</a>
                    ))}
                  </div>
                )}
              </section>
            </div>
          </div>
          <aside className="related-study" aria-label="Another case study">
            <a href={studyPath(related)}>{related.cardTitle}</a>
            <span>{related.category}</span>
          </aside>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
