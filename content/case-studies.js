import profile from './profile.json';

const roleos = profile.project;

export const payroll = {
  slug: 'payroll-reliability',
  category: 'Razorpay · Payments engineering',
  title: 'Making payroll payments recoverable',
  cardTitle: 'Payroll payment reliability',
  cardSummary: 'Tracked payment batch state and made failed workflow steps recoverable. Automated Provident Fund payment success rose from roughly 40–50% to 99%.',
  summary: 'I worked on the payroll backend at Razorpay, where calculation, integration, and recovery failures interrupted automated Provident Fund (PF) payments. My work focused on making each batch traceable and easier to recover.',
  context: 'Software Engineer · Payroll & Compliance',
  technologies: ['Temporal', 'Python', 'Pandas'],
  facts: [
    ['PF payment success', '~40–50% to 99%'],
    ['Organizations covered', '1,500+'],
    ['Monthly workflows', '3,000+'],
  ],
  steps: [
    ['Track the batch', 'Record payment batch state in the Master Transaction Record.'],
    ['Recover the workflow', 'Use Temporal to resume processing after a failed activity.'],
    ['Reconcile the records', 'Match bank statements against payroll compliance records.'],
  ],
  decisions: [
    ['Track state at the batch level', 'I designed the Master Transaction Record to track the state of each payment batch. This prevented conflicting updates and resubmissions while the batch was being processed.'],
    ['Recover from the failed activity', 'I used Temporal to resume processing from failed activities. I also fixed calculation and integration failures in the payment workflow.'],
    ['Replace manual reconciliation', 'I built a Python and Pandas engine to match bank statements against Provident Fund, professional tax, tax deducted at source, and Employees’ State Insurance records.'],
  ],
  resultHeading: 'What changed',
  result: 'Automated PF payment success rose to 99% across 1,500+ organizations and 3,000+ monthly workflows. The reconciliation engine replaced manual matching for more than 100,000 employee-level transactions per month.',
};

export const roleosStudy = {
  slug: 'roleos',
  category: 'Personal project · Job search',
  title: 'Making job matches explainable with RoleOS',
  cardTitle: roleos.name,
  cardSummary: 'A job search platform that turns résumé evidence into explainable matches, highlights gaps, and helps applicants plan what to do next.',
  summary: 'I built RoleOS around a question: what makes a role a good match for this applicant? It compares a candidate profile with a job description and shows the evidence and gaps behind the result.',
  context: 'Personal project · Built and deployed end to end',
  technologies: ['FastAPI', 'PostgreSQL', 'React', 'TypeScript', 'Google Cloud'],
  facts: [
    ['Scoring', 'Rule-based'],
    ['Analysis history', 'Saved in PostgreSQL'],
    ['Deployment', 'Google Cloud'],
  ],
  steps: [
    ['Extract résumé evidence', 'Turn the résumé into a structured candidate profile.'],
    ['Discover relevant roles', 'Find listings in stages and compare their requirements with the profile.'],
    ['Explain the result', 'Show matches and gaps, then help the applicant prepare or save the application.'],
  ],
  decisions: [
    ['Keep fit scoring rule-based', 'I used explicit scoring rules so the fit assessment could be reproduced from the candidate profile and job description. The analysis shows the underlying matches and gaps alongside the score.'],
    ['Keep AI output grounded in the résumé', 'Model-assisted extraction uses structured output and validation. When extraction fails or returns unsupported claims, the app can fall back to a deterministic extractor and records how the profile was produced.'],
    ['Keep each user’s work separate', 'The API requires authentication and checks ownership of saved records. PostgreSQL stores analyses with their input snapshots, so users can revisit the evidence behind a saved result.'],
  ],
  resultHeading: 'What shipped',
  result: 'I deployed the FastAPI backend and PostgreSQL database on Google Cloud and built the React and TypeScript frontend. The app brings résumé parsing, job discovery, fit analysis, outreach drafts, interview preparation, and application tracking into one workflow.',
  links: [
    ['Open RoleOS', roleos.url],
    ['Source on GitHub', roleos.github],
  ],
};

export const caseStudies = [payroll, roleosStudy];

export function studyPath(study) {
  return '/work/' + study.slug + '/';
}
