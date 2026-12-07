export type TestimonialDepartment =
  | 'Operations'
  | 'Engineering'
  | 'Design'
  | 'Supply Chain'
  | 'Marketing';

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  location: string;
  department: TestimonialDepartment;
  rating: number;
  headline: string;
  quote: string;
  beforeState: string;
  afterOutcome: string;
  metricValue: string;
  metricLabel: string;
  dateLabel: string;
  isoDate: string;
  helpfulCount: number;
  featured: boolean;
  avatarUrl?: string;
  teamSize: string;
  verifiedCustomer: boolean;
}

export const DEPARTMENTS: TestimonialDepartment[] = [
  'Operations',
  'Engineering',
  'Design',
  'Supply Chain',
  'Marketing',
];

export const INITIAL_TESTIMONIALS: Testimonial[] = [
  {
    id: 'claire-vance',
    name: 'Claire Vance',
    role: 'VP of Operations',
    company: 'Northbridge Logistics',
    location: 'Chicago, IL',
    department: 'Operations',
    rating: 5.0,
    headline: 'Cut weekly vendor reconciliation from 14 hours to 45 minutes.',
    quote:
      'Before moving our regional hubs onto Kestrel, three analysts spent every Thursday cross-checking spreadsheets across six freight partners. Now exceptions surface automatically with clear audit trails, so the entire weekly review wraps before Friday morning.',
    beforeState: 'Manual Thursday spreadsheet merges across 6 freight partners',
    afterOutcome: 'Automated exception routing with single-click sign-off across 14 hubs',
    metricValue: '14h → 45m',
    metricLabel: 'Weekly close cycle across 14 hubs',
    dateLabel: 'Nov 2026',
    isoDate: '2026-11-18',
    helpfulCount: 48,
    featured: true,
    avatarUrl: '/src/assets/images/avatar_claire_vance_1796627272873.jpg',
    teamSize: '180 seats',
    verifiedCustomer: true,
  },
  {
    id: 'marcus-okafor',
    name: 'Marcus Okafor',
    role: 'Head of Engineering',
    company: 'Fieldstone Systems',
    location: 'Austin, TX',
    department: 'Engineering',
    rating: 5.0,
    headline: 'Zero dropped release handoffs across four distributed squads.',
    quote:
      'Our platform and product teams were duplicating status updates in chat, tickets, and release docs. Kestrel gave every squad one shared release ledger linked directly to pull requests, cutting our pre-deploy triage time nearly in half within two sprints.',
    beforeState: 'Fragmented release checklists split between chat threads and docs',
    afterOutcome: 'Unified release readiness ledger synced with CI checks',
    metricValue: '-46%',
    metricLabel: 'Release triage time over 2 quarters',
    dateLabel: 'Nov 2026',
    isoDate: '2026-11-04',
    helpfulCount: 39,
    featured: true,
    avatarUrl: '/src/assets/images/avatar_marcus_okafor_1796627273605.jpg',
    teamSize: '95 seats',
    verifiedCustomer: true,
  },
  {
    id: 'kenji-takahashi',
    name: 'Kenji Takahashi',
    role: 'Principal Product Designer',
    company: 'Koto Instruments',
    location: 'Seattle, WA',
    department: 'Design',
    rating: 5.0,
    headline: 'Design critiques turned from scattered screenshots into clear decisions.',
    quote:
      'Stakeholders used to leave conflicting comments across three different slide decks and chat channels. Having annotated specification threads right beside live prototypes trimmed our revision cycles from four rounds down to two.',
    beforeState: 'Conflicting stakeholder feedback spread across decks and email',
    afterOutcome: 'Structured spec threads tied directly to component sign-offs',
    metricValue: '4 → 2',
    metricLabel: 'Revision rounds per product launch',
    dateLabel: 'Oct 2026',
    isoDate: '2026-10-22',
    helpfulCount: 34,
    featured: true,
    avatarUrl: '/src/assets/images/avatar_kenji_takahashi_1796627274222.jpg',
    teamSize: '42 seats',
    verifiedCustomer: true,
  },
  {
    id: 'elena-rostova',
    name: 'Elena Rostova',
    role: 'Founder & Creative Director',
    company: 'Atelier Nord',
    location: 'Zurich, CH',
    department: 'Design',
    rating: 4.8,
    headline: 'Client onboarding dropped from nine days to under forty-eight hours.',
    quote:
      'When we scaled past twelve active retainers, chasing client asset approvals slowed down every studio kickoff. Kestrel gave our account leads a calm, structured approval portal that clients actually enjoy opening.',
    beforeState: 'Nine-day kickoff delays waiting on scattered client sign-offs',
    afterOutcome: 'Self-serve client milestone approvals in under 48 hours',
    metricValue: '9d → 36h',
    metricLabel: 'Client kickoff approval turnaround',
    dateLabel: 'Oct 2026',
    isoDate: '2026-10-09',
    helpfulCount: 29,
    featured: true,
    avatarUrl: '/src/assets/images/avatar_elena_rostova_1796627274784.jpg',
    teamSize: '28 seats',
    verifiedCustomer: true,
  },
  {
    id: 'david-lindqvist',
    name: 'David Lindqvist',
    role: 'Chief Supply Officer',
    company: 'Bergen Marine & Hardware',
    location: 'Gothenburg, SE',
    department: 'Supply Chain',
    rating: 5.0,
    headline: 'Caught component lead-time drift three weeks earlier every quarter.',
    quote:
      'In precision hardware manufacturing, discovering a delayed sub-assembly two days before assembly is costly. Kestrel connects supplier milestone updates directly to our production calendar so planners rebalance orders weeks in advance.',
    beforeState: 'Late visibility into Tier-2 supplier schedule slippage',
    afterOutcome: 'Automated lead-time variance alerts 21 days prior to build',
    metricValue: '+31%',
    metricLabel: 'On-time assembly readiness in 6 months',
    dateLabel: 'Sep 2026',
    isoDate: '2026-09-27',
    helpfulCount: 41,
    featured: false,
    avatarUrl: '/src/assets/images/avatar_david_lindqvist_1796627274552.jpg',
    teamSize: '210 seats',
    verifiedCustomer: true,
  },
  {
    id: 'priya-nair',
    name: 'Priya Nair',
    role: 'Director of Product Marketing',
    company: 'Caldera Cloud',
    location: 'Toronto, CA',
    department: 'Marketing',
    rating: 4.9,
    headline: 'Shipped six coordinated regional launches without a single missed asset.',
    quote:
      'Coordinating legal review, localization, and enablement briefs across EMEA and North America used to require endless status calls. Everyone now works off the same live launch timeline with crystal-clear ownership.',
    beforeState: 'Twice-weekly status meetings to reconcile regional launch dates',
    afterOutcome: 'Asynchronous launch readiness boards across 3 time zones',
    metricValue: '6 launches',
    metricLabel: 'Zero slipped dates over 2 quarters',
    dateLabel: 'Sep 2026',
    isoDate: '2026-09-14',
    helpfulCount: 26,
    featured: false,
    avatarUrl: '/src/assets/images/avatar_priya_nair_1796627275823.jpg',
    teamSize: '64 seats',
    verifiedCustomer: true,
  },
  {
    id: 'hannah-solberg',
    name: 'Hannah Solberg',
    role: 'Staff Infrastructure Engineer',
    company: 'Veridian Rail Tech',
    location: 'Denver, CO',
    department: 'Engineering',
    rating: 4.7,
    headline: 'Post-incident action items actually get closed within the same sprint.',
    quote:
      'Previously, retrospective follow-ups disappeared into backlog purgatory once the urgent outage passed. Linking remediation owners directly to sprint capacity boosted our 14-day closure rate from 54% to 94%.',
    beforeState: '54% closure rate on post-incident follow-ups after 30 days',
    afterOutcome: '94% remediation closure within 14 days via sprint links',
    metricValue: '94%',
    metricLabel: '14-day action item closure rate',
    dateLabel: 'Aug 2026',
    isoDate: '2026-08-29',
    helpfulCount: 22,
    featured: false,
    teamSize: '120 seats',
    verifiedCustomer: true,
  },
  {
    id: 'tomas-herrera',
    name: 'Tomás Herrera',
    role: 'Director of Fulfilment',
    company: 'Solano Goods',
    location: 'Madrid, ES',
    department: 'Supply Chain',
    rating: 4.9,
    headline: 'Rolled out across three European warehouses in eighteen days.',
    quote:
      'Most operations software demands months of consultant configuration before shift leads can use it. Our warehouse supervisors were logging shift handoffs and carrier exceptions on day three with almost zero training.',
    beforeState: 'Paper shift logs and delayed carrier claim handoffs',
    afterOutcome: 'Full multi-warehouse adoption in 18 days without consultants',
    metricValue: '18 days',
    metricLabel: 'Time to full rollout across 3 sites',
    dateLabel: 'Aug 2026',
    isoDate: '2026-08-11',
    helpfulCount: 19,
    featured: false,
    teamSize: '140 seats',
    verifiedCustomer: true,
  },
  {
    id: 'nina-kaczmarek',
    name: 'Nina Kaczmarek',
    role: 'VP of Revenue Operations',
    company: 'Harborview Health',
    location: 'Boston, MA',
    department: 'Operations',
    rating: 4.6,
    headline: 'Replaced four disconnected trackers during our annual audit.',
    quote:
      'Compliance prep used to stall revenue projects for three weeks every autumn. Because every workflow approval already carries a timestamped record in Kestrel, our external auditors wrapped evidence collection in two afternoons.',
    beforeState: 'Three-week autumn freeze gathering manual compliance evidence',
    afterOutcome: 'Continuous audit trail exported in two afternoons',
    metricValue: '3 wks → 2d',
    metricLabel: 'Annual audit evidence collection',
    dateLabel: 'Jul 2026',
    isoDate: '2026-07-19',
    helpfulCount: 31,
    featured: false,
    teamSize: '310 seats',
    verifiedCustomer: true,
  },
];
