export interface Stage {
  n: string;
  slug: string;
  title: string;
  summary: string;
  detail: string[];
  icon: string;
  /** Detail page content */
  goal: string;
  activities: string[];
  deliverables: string[];
  involvement: string;
}

export const process: Stage[] = [
  {
    n: '01',
    slug: 'discover',
    title: 'Discover',
    summary: 'Understand business goals, users, and challenges.',
    detail: ['Stakeholder interviews', 'Current-state workflows', 'Success criteria'],
    icon: 'search',
    goal: 'Build a shared understanding of the business, the people involved, and what success should look like.',
    activities: ['Stakeholder interviews and workshops', 'Observation of current workflows', 'Review of existing systems, data, and documents', 'Definition of goals and success criteria'],
    deliverables: ['Discovery summary', 'Current-state workflow map', 'Agreed goals and success measures'],
    involvement: 'Access to key stakeholders and a few of the people who do the work every day.',
  },
  {
    n: '02',
    slug: 'analyze',
    title: 'Analyze',
    summary: 'Identify root causes, dependencies, constraints, and priorities.',
    detail: ['Root-cause analysis', 'Dependency mapping', 'Prioritised scope'],
    icon: 'git-branch',
    goal: 'Separate symptoms from root causes and decide what to solve first.',
    activities: ['Root-cause analysis of pain points', 'Mapping systems, data, and dependencies', 'Identifying technical, legal, and budget constraints', 'Prioritising by business value and risk'],
    deliverables: ['Problem and opportunity analysis', 'Dependency and constraint map', 'Prioritised scope'],
    involvement: 'Decisions on priorities and trade-offs, informed by our analysis.',
  },
  {
    n: '03',
    slug: 'design',
    title: 'Design',
    summary: 'Create user journeys, prototypes, architecture, and a development roadmap.',
    detail: ['User journeys & prototypes', 'Solution architecture', 'Delivery roadmap'],
    icon: 'pen-tool',
    goal: 'Make the solution tangible and technically sound before development begins.',
    activities: ['User journeys and interface design', 'Interactive prototypes tested with users', 'Solution architecture and data model', 'Delivery planning and estimation'],
    deliverables: ['Validated prototype', 'Solution architecture', 'Delivery roadmap and estimate'],
    involvement: 'Feedback on prototypes and sign-off on the roadmap.',
  },
  {
    n: '04',
    slug: 'develop',
    title: 'Develop',
    summary: 'Build reliable software through iterative implementation.',
    detail: ['Iterative sprints', 'Code review & CI', 'Regular demos'],
    icon: 'code-xml',
    goal: 'Deliver working software in short, visible increments.',
    activities: ['Iterative development cycles', 'Code review and automated checks', 'Regular demos of working software', 'Continuous refinement of the backlog'],
    deliverables: ['Working software each cycle', 'Progress updates and demos', 'Technical documentation'],
    involvement: 'Attending demos and giving timely feedback on what has been built.',
  },
  {
    n: '05',
    slug: 'validate',
    title: 'Validate',
    summary: 'Test functionality, usability, security, performance, and business rules.',
    detail: ['Automated & manual QA', 'Security & performance checks', 'User acceptance'],
    icon: 'shield-check',
    goal: 'Confirm the software is correct, usable, secure, and ready for real users.',
    activities: ['Automated and manual testing', 'Usability testing with real users', 'Security and performance checks', 'Verification of business rules'],
    deliverables: ['Test results and fixes', 'User acceptance sign-off', 'Launch readiness checklist'],
    involvement: 'User acceptance testing by the people who will use the system.',
  },
  {
    n: '06',
    slug: 'deploy-evolve',
    title: 'Deploy & Evolve',
    summary: 'Launch, monitor, collect feedback, and improve continuously.',
    detail: ['Managed release', 'Monitoring & support', 'Continuous improvement'],
    icon: 'rocket',
    goal: 'Launch smoothly, then keep improving based on real usage.',
    activities: ['Planned release and data migration', 'User training and documentation', 'Monitoring, support, and maintenance', 'Feedback collection and improvement cycles'],
    deliverables: ['Live production system', 'Training and documentation', 'Ongoing improvement plan'],
    involvement: 'Championing adoption internally and sharing feedback as the system is used.',
  },
];
