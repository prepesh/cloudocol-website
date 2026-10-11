export interface Service {
  id: string;
  slug: string;
  title: string;
  summary: string;
  points: string[];
  icon: string;
  visual: 'saas' | 'custom' | 'ai' | 'integration' | 'ux' | 'transform';
  /** Detail page content */
  tagline: string;
  overview: string[];
  signs: string[];
  deliverables: { title: string; body: string }[];
  approach: { title: string; body: string }[];
  faqs: { q: string; a: string }[];
  /** Related product concept ids (see products.ts). */
  solutions: string[];
}

export const services: Service[] = [
  {
    id: 'saas',
    slug: 'saas-product-development',
    title: 'SaaS Product Development',
    summary: 'Scalable cloud-based platforms and subscription software, from first release to multi-tenant scale.',
    points: ['Multi-tenant architecture', 'Subscription & billing', 'Admin & analytics'],
    icon: 'layers',
    visual: 'saas',
    tagline: 'From a validated idea to a subscription platform that scales with every new customer.',
    overview: [
      'Building a SaaS product means building two things at once: the experience your customers pay for, and the foundations — accounts, tenants, billing, permissions, analytics — that let the business run and grow.',
      'We help founders and established companies scope a focused first release, design a multi-tenant architecture that will not need rebuilding later, and ship iteratively so real customer feedback shapes what comes next.',
    ],
    signs: [
      'You have a product idea or internal tool you want to offer to other businesses.',
      'Your current product struggles as customer numbers grow.',
      'Billing, onboarding, or account management is handled manually.',
      'You need clear usage and revenue insight to make product decisions.',
    ],
    deliverables: [
      { title: 'MVP scoping & roadmap', body: 'A focused first release, prioritised around the problem customers will pay to solve.' },
      { title: 'Multi-tenant architecture', body: 'Secure data separation, roles, and permissions designed in from day one.' },
      { title: 'Subscription & billing', body: 'Plans, trials, upgrades, invoices, and payment-provider integration.' },
      { title: 'Customer onboarding', body: 'Sign-up, workspace setup, and in-product guidance that reduces time-to-value.' },
      { title: 'Admin & analytics', body: 'Internal tools to manage customers, plus dashboards for usage and revenue.' },
      { title: 'Cloud infrastructure', body: 'Automated deployments, monitoring, backups, and environments ready to scale.' },
    ],
    approach: [
      { title: 'Validate the core problem', body: 'Clarify who the customer is, what they pay for, and what the first release must prove.' },
      { title: 'Design the foundations', body: 'Define tenancy, data model, permissions, and billing before building features on top.' },
      { title: 'Ship in increments', body: 'Release early to real users, measure adoption, and prioritise the next iteration.' },
      { title: 'Scale and evolve', body: 'Harden performance, add integrations, and support the product as it grows.' },
    ],
    faqs: [
      { q: 'Can you work with an existing product?', a: 'Yes. We can review an existing codebase, recommend what to keep or refactor, and continue development from there.' },
      { q: 'How long does a first release take?', a: 'It depends on scope. After a short discovery phase we provide a scoped plan and estimate for a focused first release.' },
      { q: 'Who owns the code?', a: 'Ownership terms are agreed in the project contract before work begins.' },
    ],
    solutions: ['business', 'crm', 'workflow'],
  },
  {
    id: 'custom',
    slug: 'custom-software-engineering',
    title: 'Custom Software Engineering',
    summary: 'Tailored applications, enterprise systems, and business dashboards built around how you operate.',
    points: ['Web & internal tools', 'Enterprise systems', 'Reporting dashboards'],
    icon: 'code-xml',
    visual: 'custom',
    tagline: 'Software shaped around your workflows — not the other way around.',
    overview: [
      'Off-the-shelf tools are a great start, until your processes outgrow them. Teams end up with workarounds, duplicated data, and spreadsheets that quietly become critical systems.',
      'We design and build custom applications that fit the way your organisation actually works — from internal tools and portals to enterprise systems and reporting dashboards — with clean, maintainable code your team can build on.',
    ],
    signs: [
      'Critical work depends on spreadsheets or manual workarounds.',
      'Off-the-shelf software forces your team into awkward processes.',
      'Leaders lack a reliable, up-to-date view of operations.',
      'A legacy system is becoming hard to maintain or extend.',
    ],
    deliverables: [
      { title: 'Web applications', body: 'Responsive, secure applications for staff, partners, or customers.' },
      { title: 'Internal tools', body: 'Purpose-built tools that remove repetitive admin and manual hand-offs.' },
      { title: 'Customer & partner portals', body: 'Self-service access to orders, documents, requests, and status updates.' },
      { title: 'Business dashboards', body: 'Live reporting that turns operational data into clear decisions.' },
      { title: 'Enterprise systems', body: 'Role-based systems for core processes such as operations, finance, or HR.' },
      { title: 'Maintenance & support', body: 'Ongoing improvements, updates, and support after launch.' },
    ],
    approach: [
      { title: 'Map the workflow', body: 'Understand how work flows today, who is involved, and where it breaks down.' },
      { title: 'Design the experience', body: 'Prototype key screens with real users before committing to development.' },
      { title: 'Build iteratively', body: 'Deliver working software in short cycles with regular demos and feedback.' },
      { title: 'Launch and support', body: 'Roll out carefully, train users, and keep improving based on usage.' },
    ],
    faqs: [
      { q: 'Should we build custom software or buy a product?', a: 'Often a mix is best. We will tell you honestly when an existing product fits and focus custom work where it creates real advantage.' },
      { q: 'Can the new system work with our existing tools?', a: 'Usually, yes. Integration with your current systems is planned as part of the design.' },
      { q: 'Do you provide support after launch?', a: 'Yes. Ongoing support and improvement can be arranged as part of the engagement.' },
    ],
    solutions: ['business', 'inventory', 'accounting'],
  },
  {
    id: 'ai',
    slug: 'ai-intelligent-automation',
    title: 'AI & Intelligent Automation',
    summary: 'Document processing, intelligent search, workflow automation, and AI-powered assistants.',
    points: ['Document extraction', 'Semantic search', 'AI assistants'],
    icon: 'sparkles',
    visual: 'ai',
    tagline: 'Practical AI that removes repetitive work — with people in control where it matters.',
    overview: [
      'AI is most valuable when it is pointed at a specific, measurable problem: reading documents, finding information, routing requests, or drafting responses. Applied without that focus, it adds cost and risk instead of value.',
      'We help you identify the workflows where AI genuinely pays off, design automation with confidence checks and human review, and integrate it into the systems your team already uses.',
    ],
    signs: [
      'Staff re-type information from invoices, forms, or emails.',
      'Knowledge is scattered across documents nobody can search effectively.',
      'Requests and tickets are triaged manually.',
      'You want to explore AI but are unsure where to start safely.',
    ],
    deliverables: [
      { title: 'Document processing', body: 'Extract and validate data from invoices, forms, contracts, and statements.' },
      { title: 'Intelligent search', body: 'Search internal knowledge by meaning, not just keywords, with cited sources.' },
      { title: 'AI assistants', body: 'Assistants that answer questions and draft responses using your own content.' },
      { title: 'Workflow automation', body: 'Automatic routing, classification, and follow-ups across your tools.' },
      { title: 'Human-in-the-loop review', body: 'Confidence scoring and review queues that keep accuracy high.' },
      { title: 'AI readiness assessment', body: 'A practical review of where AI fits, what data is needed, and the risks.' },
    ],
    approach: [
      { title: 'Pick the right workflow', body: 'Start with frequent, rules-heavy work where mistakes are easy to catch.' },
      { title: 'Measure a baseline', body: 'Record current time, volume, and error rates so impact can be measured honestly.' },
      { title: 'Pilot with review', body: 'Launch with human review for low-confidence results and refine with real data.' },
      { title: 'Expand carefully', body: 'Scale what works and apply the same approach to the next workflow.' },
    ],
    faqs: [
      { q: 'Is our data safe?', a: 'Data handling is designed up front: what is sent where, how long it is kept, and who can access it. Sensitive data may call for redaction or private deployment.' },
      { q: 'What if the AI gets something wrong?', a: 'We design for it. Low-confidence results go to a person for review, and every decision can be traced.' },
      { q: 'Do we need a lot of data to start?', a: 'Not always. Many document and search use cases can start with a modest, representative sample.' },
    ],
    solutions: ['workflow', 'accounting', 'crm'],
  },
  {
    id: 'integration',
    slug: 'system-integration',
    title: 'System Integration',
    summary: 'Connect APIs, databases, payment services, and disconnected business systems into one flow.',
    points: ['API design', 'Payment gateways', 'Data synchronisation'],
    icon: 'plug',
    visual: 'integration',
    tagline: 'One reliable flow of data across the systems your business already depends on.',
    overview: [
      'Most businesses run on several systems chosen for good reasons — accounting, sales, e-commerce, operations. The gaps between them are where data gets re-typed, numbers disagree, and time disappears.',
      'We connect those systems with reliable, well-monitored integrations, define a clear source of truth for each type of data, and migrate in safe, incremental steps.',
    ],
    signs: [
      'The same data is entered into more than one system.',
      'Reports from different tools never quite match.',
      'Payments, orders, or inventory updates arrive late or out of sync.',
      'You need to connect a new platform without disrupting operations.',
    ],
    deliverables: [
      { title: 'API design & development', body: 'Well-documented APIs that let your systems and partners exchange data securely.' },
      { title: 'Third-party integrations', body: 'Connections to CRMs, ERPs, accounting, e-commerce, and communication tools.' },
      { title: 'Payment gateways', body: 'Secure payment collection, reconciliation, and webhook handling.' },
      { title: 'Data synchronisation', body: 'Event-driven sync with retries, replay, and duplicate protection.' },
      { title: 'Data migration', body: 'Planned, validated moves from legacy systems with minimal downtime.' },
      { title: 'Monitoring & alerting', body: 'Visibility into every integration, with alerts when attention is needed.' },
    ],
    approach: [
      { title: 'Audit the landscape', body: 'Map each system, its data, its API, and who depends on it.' },
      { title: 'Define ownership', body: 'Agree the source of truth for every type of data before connecting anything.' },
      { title: 'Integrate in slices', body: 'Connect one flow at a time, running old and new paths side by side where possible.' },
      { title: 'Monitor and harden', body: 'Add observability, alerting, and recovery so integrations stay reliable.' },
    ],
    faqs: [
      { q: 'What if a system has no API?', a: 'There are usually options — file exchange, database access, or a lightweight adapter. We assess them during discovery.' },
      { q: 'Will integration disrupt our operations?', a: 'We plan phased cut-overs and parallel runs to minimise disruption.' },
      { q: 'Can you integrate with our partners’ systems?', a: 'Yes, subject to their APIs and access policies. We can design secure partner-facing APIs too.' },
    ],
    solutions: ['inventory', 'accounting', 'workflow'],
  },
  {
    id: 'ux',
    slug: 'ui-ux-product-strategy',
    title: 'UI/UX & Product Strategy',
    summary: 'Research, workflow mapping, prototyping, and product planning before a line of code is written.',
    points: ['User research', 'Workflow mapping', 'Interactive prototypes'],
    icon: 'pen-tool',
    visual: 'ux',
    tagline: 'Clarity before code — so you build the right thing, the right way.',
    overview: [
      'The most expensive mistakes in software happen before development starts: unclear goals, unvalidated assumptions, and journeys designed around the system instead of the people using it.',
      'We combine business analysis, user research, and interface design to define what should be built, how it should work, and how it should feel — then turn it into a prototype and roadmap your team can act on.',
    ],
    signs: [
      'Stakeholders disagree on what the product should do first.',
      'Users find your current software confusing or slow.',
      'You need to secure buy-in or funding with a clear, tangible concept.',
      'Requirements exist, but nobody has tested them with real users.',
    ],
    deliverables: [
      { title: 'Discovery workshops', body: 'Structured sessions to align goals, users, constraints, and success criteria.' },
      { title: 'User research', body: 'Interviews and observation to understand real needs and pain points.' },
      { title: 'Workflow & journey maps', body: 'Clear maps of how work flows today and how it should flow tomorrow.' },
      { title: 'Interactive prototypes', body: 'Clickable prototypes to test ideas with users before development.' },
      { title: 'UI design systems', body: 'Consistent, accessible interface components ready for engineering.' },
      { title: 'Product roadmap', body: 'A prioritised plan that sequences delivery around business value.' },
    ],
    approach: [
      { title: 'Align on outcomes', body: 'Agree what success looks like and how it will be measured.' },
      { title: 'Understand users', body: 'Learn how people work today and where the friction really is.' },
      { title: 'Prototype and test', body: 'Make ideas tangible quickly and refine them with real feedback.' },
      { title: 'Plan delivery', body: 'Turn validated designs into a practical, prioritised roadmap.' },
    ],
    faqs: [
      { q: 'Can we start with strategy only?', a: 'Yes. Strategy and design can be a standalone engagement, and the outputs are yours to take forward.' },
      { q: 'Do you design for accessibility?', a: 'Yes. Accessible contrast, keyboard support, and clear structure are part of our standard design practice.' },
      { q: 'How involved does our team need to be?', a: 'Regular access to key stakeholders and a few users makes the biggest difference. We keep sessions focused.' },
    ],
    solutions: ['business', 'property', 'crm'],
  },
  {
    id: 'transform',
    slug: 'digital-transformation',
    title: 'Digital Transformation',
    summary: 'Modernise manual processes and legacy tools to improve operational efficiency.',
    points: ['Process digitisation', 'Legacy modernisation', 'Change enablement'],
    icon: 'refresh-cw',
    visual: 'transform',
    tagline: 'Modernise how work gets done — one well-chosen process at a time.',
    overview: [
      'Digital transformation is not a single project or a new piece of software. It is the steady replacement of manual, paper-based, and fragmented ways of working with simpler, connected, measurable ones.',
      'We help you find the processes where modernisation will have the greatest impact, digitise them carefully, and support your team through the change so new tools are actually adopted.',
    ],
    signs: [
      'Paper forms, email approvals, or spreadsheets drive core processes.',
      'Legacy systems are costly to run and difficult to change.',
      'Teams spend more time on admin than on the work that matters.',
      'Previous technology projects struggled with adoption.',
    ],
    deliverables: [
      { title: 'Process assessment', body: 'A clear view of current processes, costs, and modernisation opportunities.' },
      { title: 'Process digitisation', body: 'Digital forms, approvals, and records that replace paper and email.' },
      { title: 'Legacy modernisation', body: 'Incremental replacement or re-platforming of ageing systems.' },
      { title: 'Data & reporting', body: 'Consolidated data and dashboards that make performance visible.' },
      { title: 'Change enablement', body: 'Training, documentation, and rollout plans that support adoption.' },
      { title: 'Transformation roadmap', body: 'A phased plan that balances quick wins with long-term change.' },
    ],
    approach: [
      { title: 'Assess and prioritise', body: 'Identify processes with the highest impact and lowest risk to start with.' },
      { title: 'Redesign the process', body: 'Simplify the process first — then decide what technology it needs.' },
      { title: 'Digitise in phases', body: 'Deliver change in manageable steps that each create visible value.' },
      { title: 'Enable adoption', body: 'Train, support, and measure so new ways of working stick.' },
    ],
    faqs: [
      { q: 'Where should we start?', a: 'Usually with one high-friction, high-volume process. Early, visible wins build momentum for the rest.' },
      { q: 'Do we have to replace all our systems?', a: 'Rarely. Many improvements come from integrating and extending what you already have.' },
      { q: 'How do you handle staff adoption?', a: 'Users are involved early, and rollout includes training and support — adoption is planned, not assumed.' },
    ],
    solutions: ['workflow', 'business', 'property'],
  },
];

export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug);
export const serviceById = (id: string) => services.find((s) => s.id === id);
