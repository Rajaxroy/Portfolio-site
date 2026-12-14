import profile from './profile.json';

const roleos = profile.project;

export const payroll = {
  slug: 'payroll-reliability',
  category: 'Razorpay · Payments engineering',
  title: 'Making payroll payments recoverable',
  cardTitle: 'Payroll payment reliability',
  cardSummary: 'Payment batch tracking and recovery from failed steps helped raise automated Provident Fund payment success from roughly 40–50% to 99%.',
  summary: 'Razorpay’s payroll backend needed to recover from failed Provident Fund payments without resubmitting a batch. Batch-state tracking, Temporal recovery, and automated bank reconciliation addressed different parts of that problem.',
  context: 'Software Engineer · Payroll & Compliance',
  scope: 'Batch-state design, failed workflow recovery, and reconciliation',
  technologies: ['Temporal', 'Python', 'Pandas'],
  facts: [
    ['Automated PF payment success', '~40–50% to 99%'],
    ['Organizations covered', '1,500+'],
    ['Monthly workflows', '3,000+'],
  ],
  problem: [
    'Razorpay Payroll processes Provident Fund (PF) payments for employers. At the start of this work, roughly 40–50% of automated PF payments succeeded. Failures in calculations, integrations, and workflow recovery could leave a payment batch partway through processing.',
    'Getting a batch through processing was only part of the job. The payroll team also needed to match bank statements against compliance records. That matching was manual and covered several types of payroll obligations, including PF.',
  ],
  requirements: [
    ['Keep batch state traceable', 'Track progress at the batch level so updates do not conflict and a batch is not submitted again while it is already being processed.'],
    ['Recover at the point of failure', 'Continue from a failed activity so recovery does not depend on restarting the entire workflow.'],
    ['Automate reconciliation', 'Match bank statements against the corresponding compliance records across the different payment categories.'],
  ],
  steps: [
    ['Track the batch', 'The Master Transaction Record stores the batch’s processing state.'],
    ['Resume processing', 'Temporal resumes the workflow from a failed activity.'],
    ['Reconcile bank records', 'The Python reconciliation engine matches bank statements to compliance records.'],
  ],
  decisions: [
    ['Give each batch an explicit processing state', 'The Master Transaction Record made the batch the unit of tracking. Keeping state at that level addressed conflicting updates and resubmissions, especially when a workflow needed recovery after it had already made progress.'],
    ['Separate recovery from the original failure', 'Temporal was used to resume processing from the failed activity. Calculation and integration errors were fixed in the payment workflow itself. That mattered because resuming work can help after an interruption, but it cannot correct an invalid calculation.'],
    ['Use a separate engine for reconciliation', 'A Python and Pandas engine compared bank statements with Provident Fund, professional tax, tax deducted at source, and Employees’ State Insurance records. This automated the manual matching step independently of the payment workflow’s recovery logic.'],
  ],
  example: {
    heading: 'Recovery example',
    text: 'If an integration activity fails partway through a batch, the batch record shows where processing stands. The workflow can resume at the failed activity while the batch-state checks guard against another submission of the same batch.',
  },
  resultHeading: 'What improved',
  outcomes: [
    ['Payment reliability', 'Automated PF payment success rose from roughly 40–50% to 99% across 1,500+ organizations and 3,000+ monthly workflows. The result reflects fixes to calculation, integration, and recovery failures.'],
    ['Reconciliation workload', 'The reconciliation engine replaced manual matching for 100,000+ employee-level transactions per month across PF and other payroll compliance records.'],
  ],
};

export const roleosStudy = {
  slug: 'roleos',
  category: 'Personal project · Job search',
  title: 'Making job matches explainable with RoleOS',
  cardTitle: roleos.name,
  cardSummary: 'RoleOS finds relevant listings, shows the evidence and gaps behind each match, and keeps the analysis with the application.',
  summary: 'RoleOS helps applicants decide which roles are worth pursuing. It narrows job discovery in stages, then shows how the résumé supports each match, where the gaps are, and what to do next.',
  context: 'Personal project · Built and deployed end to end',
  scope: 'Discovery, matching, résumé extraction, application history, and deployment',
  technologies: ['FastAPI', 'PostgreSQL', 'React', 'TypeScript', 'Google Cloud'],
  facts: [
    ['Match scoring', 'Rule-based'],
    ['Discovery regression test', '40 of 700 listings analyzed in depth'],
    ['Deployment', 'Google Cloud'],
  ],
  problem: [
    'A job seeker has to sort through listings, interpret the job description, and check which requirements the résumé actually supports. A list of keyword matches gives little help when a posting names alternative frameworks, or when a skill appears in a résumé without evidence of hands-on experience.',
    'Discovery also needed to handle large feeds. Sending every listing through detailed analysis would spend time on roles that basic filters could rule out. The product needed a way to narrow the list before generating an in-depth assessment.',
  ],
  requirements: [
    ['Show the evidence behind each match', 'Tie skills and experience to résumé excerpts. Distinguish required qualifications, optional skills, and proficiency gaps.'],
    ['Limit expensive analysis', 'Filter obvious mismatches first, rank the remaining jobs, and run detailed analysis on a bounded shortlist.'],
    ['Keep results repeatable and reviewable', 'Use rules for the score, preserve the inputs and evidence behind each saved result, and restrict access to the account that owns it.'],
  ],
  steps: [
    ['Extract résumé evidence', 'Build a structured candidate profile from validated source excerpts.'],
    ['Filter and rank listings', 'Remove obvious mismatches, then pre-score the jobs that remain.'],
    ['Explain and save the match', 'Run detailed analysis on shortlisted jobs and save the rationale alongside the score.'],
  ],
  decisions: [
    ['Separate discovery into inexpensive and detailed stages', 'Discovery normalizes and deduplicates listings before filtering clear mismatches in role, experience, and configured location. The remaining jobs get a rule-based pre-score. Only the highest-ranked jobs up to a configurable limit enter detailed analysis.'],
    ['Give scoring and AI different jobs', 'Rules compute the score and record the requirement groups, supporting evidence, and proficiency credit. Model-assisted extraction turns the résumé into structured facts. The app checks those facts against the source before saving them and can use a rule-based extractor when model extraction fails.'],
    ['Save the reasoning with the result', 'FastAPI checks account ownership before serving saved records. PostgreSQL stores each assessment with the candidate and job inputs used for that run, so a user can review the original rationale after updating a résumé.'],
  ],
  example: {
    heading: 'Example match',
    text: 'If a posting accepts Flask or Django, résumé evidence for Flask can satisfy that framework requirement. If Kafka is listed as a plus, its absence appears as an optional gap. A missing required skill carries more weight in the score.',
  },
  resultHeading: 'What improved',
  outcomes: [
    ['Less work per discovery run', 'In a documented synthetic regression with 700 listings, 350 clear role mismatches were filtered out and 40 listings proceeded to in-depth analysis under the configured cap. The test shows how the staged design limits detailed analysis as feed size grows.'],
    ['A usable workflow from search to follow-up', 'The deployed app connects job discovery with evidence-backed fit analysis, outreach drafts, interview preparation, and application tracking. The backend and PostgreSQL database run on Google Cloud, with a React and TypeScript frontend.'],
  ],
  links: [
    ['Open RoleOS', roleos.url],
    ['Source on GitHub', roleos.github],
    ['Discovery design and test', roleos.github + '/blob/main/docs/discovery-quality-v2.md'],
  ],
};

export const caseStudies = [payroll, roleosStudy];

export function studyPath(study) {
  return '/work/' + study.slug + '/';
}
