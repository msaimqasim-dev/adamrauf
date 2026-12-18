export const organizations: ReadonlyArray<{ name: string; logo: string; darkBackground?: boolean }> = [
  // Official website header wordmark, supplied in white for a dark surface.
  { name: 'Grow Therapy', logo: '/billing-logos/grow-therapy.svg', darkBackground: true },
  // https://lifestance.com/icons/logo.svg
  { name: 'LifeStance Health', logo: '/billing-logos/lifestance-health.svg' },
  // https://www.lifebulb.com/assets22/img/logo.png
  { name: 'Lifebulb', logo: '/billing-logos/lifebulb.png' },
];

export const highlights = [
  { label: 'CPT & ICD-10-CM Coding', href: '#coding' },
  { label: 'Behavioral Health Claims', href: '#workflow' },
  { label: 'A/R Management', href: '#accounts-receivable' },
  { label: 'Denial Resolution', href: '#denials' },
];

export const services = [
  {
    title: 'Individual Therapy Billing',
    description: 'Claims management for individual psychotherapy sessions and associated documentation.',
    icon: 'M4 5h16v11H9l-5 4V5Zm4 4h8m-8 3h5',
  },
  {
    title: 'Psychiatry Billing',
    description: 'Billing support for psychiatric assessments and medication management services.',
    icon: 'M12 3v6m-3-3h6M7 13l6-6a4 4 0 0 1 6 6l-6 6a4 4 0 0 1-6-6Zm3-3 6 6',
  },
  {
    title: 'Group & Family Therapy Billing',
    description: 'Coding and reimbursement considerations for group and family psychotherapy.',
    icon: 'M9 10a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm-6 9v-2a5 5 0 0 1 5-5h2a5 5 0 0 1 5 5v2m1-15a3 3 0 0 1 0 6m2 3a5 5 0 0 1 3 4v2',
  },
  {
    title: 'Telehealth Billing',
    description: 'Verification of applicable telehealth requirements, modifiers, and place-of-service codes.',
    icon: 'M3 5h18v12H3zM8 21h8m-4-4v4m-4-10h3l2-3 2 5 1-2h2',
  },
  {
    title: 'Insurance Verification',
    description: 'Review of behavioral health benefits, eligibility, authorization requirements, copayments, and deductibles.',
    icon: 'M12 3 4 6v5c0 5 3 8 8 10 5-2 8-5 8-10V6l-8-3Zm-3 9 2 2 4-4',
  },
  {
    title: 'Denial & Revenue Recovery',
    description: 'Review of rejected, denied, underpaid, and outstanding behavioral health claims.',
    icon: 'M20 11a8 8 0 1 0-2 6m2-10v4h-4m-4-4v5l-3 3',
  },
];

export const codingExamples = [
  ['90791', 'Psychiatric assessment without medical services'],
  ['90792', 'Psychiatric assessment with medical services'],
  ['90832', 'Individual therapy — 30 minutes'],
  ['90834', 'Individual therapy — 45 minutes'],
  ['90837', 'Individual therapy — 60 minutes'],
  ['90846', 'Family therapy without the patient'],
  ['90847', 'Family therapy with the patient'],
  ['90853', 'Group therapy'],
];

export const codingChecks = [
  'ICD-10-CM diagnosis coding',
  'Documentation and session duration',
  'Payer-specific coding requirements',
  'Telehealth modifiers and place of service',
  'Medical necessity documentation',
];

export const agingBuckets = [
  ['0–30', 'Monitor claim status'],
  ['31–60', 'Follow up with payers'],
  ['61–90', 'Investigate outstanding balances'],
  ['91–120', 'Escalate unresolved claims'],
  ['Over 120', 'Review recovery options and filing deadlines'],
];

export const receivablesChecks = [
  'Insurance A/R follow-up',
  'Underpayment identification',
  'Payment reconciliation',
  'Timely filing monitoring',
  'Outstanding balance review',
  'Payer communication',
];

export const denialReviews = [
  ['Eligibility Issues', 'Review coverage and benefits.'],
  ['Authorization Issues', 'Check payer requirements and authorization records.'],
  ['Coding Errors', 'Review service codes and supporting documentation.'],
  ['Duplicate Claims', 'Review submission and payment history.'],
  ['Timely Filing', 'Check payer deadlines and submission records.'],
  ['Underpayments', 'Compare reimbursements against applicable contractual rates.'],
];

export const workflow = [
  'Verify behavioral health benefits.',
  'Review authorization requirements.',
  'Validate service coding and documentation.',
  'Submit and monitor claims.',
  'Review payments and denials.',
  'Follow up on outstanding receivables.',
];

export const cmsReference = 'https://www.cms.gov/files/document/mln1986542-medicare-mental-health-coverage.pdf';
