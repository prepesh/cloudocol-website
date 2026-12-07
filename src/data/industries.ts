export interface Industry {
  slug: string;
  name: string;
  icon: string;
  /** Short problem statement used on cards. */
  problem: string;
  help: string[];
  /** Detail page content */
  tagline: string;
  overview: string;
  challenges: { title: string; body: string }[];
  applications: { title: string; body: string }[];
  /** Service ids (see services.ts). */
  services: string[];
  /** Product concept ids (see products.ts). */
  solutions: string[];
}

export const industries: Industry[] = [
  {
    slug: 'startups-saas',
    name: 'Startups & SaaS',
    icon: 'rocket',
    problem: 'Turning an idea into a reliable product without over-building the first release.',
    help: ['MVP scoping', 'Scalable foundations', 'Subscription billing'],
    tagline: 'Launch focused, learn fast, and scale on foundations that will not need rebuilding.',
    overview:
      'Early-stage teams have limited time and budget, and every week spent building the wrong feature is costly. The challenge is shipping something valuable quickly — without creating technical debt that slows growth later.',
    challenges: [
      { title: 'Scoping the first release', body: 'Deciding what to build first — and what to leave out — under pressure to launch.' },
      { title: 'Foundations that scale', body: 'Tenancy, permissions, and billing that keep working as customer numbers grow.' },
      { title: 'Learning from users', body: 'Getting product analytics and feedback loops in place from day one.' },
    ],
    applications: [
      { title: 'MVP development', body: 'A focused first release designed to validate the core value proposition.' },
      { title: 'Subscription platforms', body: 'Plans, trials, billing, and customer self-service.' },
      { title: 'Admin & analytics', body: 'Internal tools and dashboards to run the business behind the product.' },
      { title: 'AI-powered features', body: 'Practical AI capabilities that differentiate the product.' },
    ],
    services: ['saas', 'ux', 'ai'],
    solutions: ['crm', 'business'],
  },
  {
    slug: 'real-estate',
    name: 'Real Estate',
    icon: 'building-2',
    problem: 'Leases, maintenance, tenants, and payments tracked across spreadsheets and inboxes.',
    help: ['Property portals', 'Rent & lease tracking', 'Maintenance workflows'],
    tagline: 'Run portfolios with clear visibility into units, leases, payments, and maintenance.',
    overview:
      'Property managers and owners coordinate many moving parts — tenants, leases, rent, vendors, and maintenance. When that information lives in spreadsheets and inboxes, renewals are missed, arrears grow, and tenants wait.',
    challenges: [
      { title: 'Fragmented records', body: 'Units, leases, and tenant details spread across disconnected files.' },
      { title: 'Manual collections', body: 'Rent reminders and reconciliation handled by hand each month.' },
      { title: 'Slow maintenance', body: 'Requests arriving by phone and email with no clear status or ownership.' },
    ],
    applications: [
      { title: 'Property management platforms', body: 'Portfolio, lease, and payment management in one system.' },
      { title: 'Tenant portals', body: 'Self-service payments, documents, and maintenance requests.' },
      { title: 'Maintenance workflows', body: 'Request intake, vendor assignment, and status tracking.' },
      { title: 'Owner reporting', body: 'Automated statements and portfolio performance dashboards.' },
    ],
    services: ['saas', 'custom', 'integration'],
    solutions: ['property', 'accounting'],
  },
  {
    slug: 'retail-ecommerce',
    name: 'Retail & E-commerce',
    icon: 'shopping-bag',
    problem: 'Stock, orders, and channels that drift out of sync and erode margins.',
    help: ['Inventory sync', 'Order management', 'Storefront integrations'],
    tagline: 'Keep stock, orders, and channels aligned — so every sale is one you can fulfil.',
    overview:
      'Selling across a storefront, marketplaces, and physical locations multiplies operational complexity. Without integration, stock drifts out of sync, orders are oversold, and teams spend their time reconciling instead of selling.',
    challenges: [
      { title: 'Channel sprawl', body: 'Stock and orders managed separately in every sales channel.' },
      { title: 'Overselling & stock-outs', body: 'Inaccurate stock levels that disappoint customers and tie up cash.' },
      { title: 'Manual fulfilment', body: 'Orders, returns, and shipping coordinated by hand.' },
    ],
    applications: [
      { title: 'Inventory synchronisation', body: 'A single source of truth for stock across channels.' },
      { title: 'Order management', body: 'Orders, returns, and exceptions handled in one place.' },
      { title: 'Storefront integrations', body: 'Connections between e-commerce, accounting, and shipping.' },
      { title: 'Sales dashboards', body: 'Live visibility into sales, margins, and stock performance.' },
    ],
    services: ['integration', 'custom', 'transform'],
    solutions: ['inventory', 'accounting'],
  },
  {
    slug: 'finance',
    name: 'Finance',
    icon: 'landmark',
    problem: 'Manual reconciliation and reporting that is slow, error-prone, and hard to audit.',
    help: ['Reconciliation tools', 'Reporting dashboards', 'Document automation'],
    tagline: 'Faster, more accurate finance operations with a clear audit trail.',
    overview:
      'Finance teams handle high volumes of documents, transactions, and reports where accuracy and traceability are essential. Manual processes make that work slow and risky, especially as volumes grow.',
    challenges: [
      { title: 'Manual data entry', body: 'Invoices, statements, and forms re-typed into multiple systems.' },
      { title: 'Slow reconciliation', body: 'Matching transactions across sources takes days each period.' },
      { title: 'Audit readiness', body: 'Evidence and approvals scattered across inboxes and folders.' },
    ],
    applications: [
      { title: 'Document processing', body: 'AI-assisted extraction and validation of financial documents.' },
      { title: 'Reconciliation tools', body: 'Automated matching with clear exception handling.' },
      { title: 'Reporting dashboards', body: 'Live management and regulatory reporting from consistent data.' },
      { title: 'Approval workflows', body: 'Structured approvals with a complete audit trail.' },
    ],
    services: ['ai', 'custom', 'integration'],
    solutions: ['accounting', 'workflow'],
  },
  {
    slug: 'manufacturing',
    name: 'Manufacturing',
    icon: 'factory',
    problem: 'Limited visibility across production, materials, and quality on the shop floor.',
    help: ['Production tracking', 'Materials planning', 'Quality logs'],
    tagline: 'Clear, real-time visibility from materials to finished goods.',
    overview:
      'Manufacturers depend on coordination between planning, purchasing, production, and quality. When that coordination relies on paper and spreadsheets, delays and quality issues are found too late.',
    challenges: [
      { title: 'Paper-based tracking', body: 'Production status and quality checks recorded on paper.' },
      { title: 'Materials planning', body: 'Shortages discovered on the floor instead of in advance.' },
      { title: 'Disconnected systems', body: 'Planning, inventory, and finance data that do not agree.' },
    ],
    applications: [
      { title: 'Production tracking', body: 'Digital job tracking and real-time production status.' },
      { title: 'Materials & inventory', body: 'Stock, purchasing, and materials planning in one view.' },
      { title: 'Quality logs', body: 'Digital inspections and non-conformance tracking.' },
      { title: 'Operations dashboards', body: 'Throughput, utilisation, and quality metrics at a glance.' },
    ],
    services: ['transform', 'custom', 'integration'],
    solutions: ['inventory', 'business'],
  },
  {
    slug: 'logistics',
    name: 'Logistics',
    icon: 'truck',
    problem: 'Shipments, fleets, and handoffs coordinated through calls and disconnected tools.',
    help: ['Dispatch & tracking', 'Partner integrations', 'Exception alerts'],
    tagline: 'Coordinate shipments, fleets, and partners with less phone-chasing.',
    overview:
      'Logistics operations involve many hand-offs between dispatchers, drivers, warehouses, partners, and customers. Without connected systems, status updates depend on calls and messages, and exceptions are spotted late.',
    challenges: [
      { title: 'Limited visibility', body: 'Shipment status known only by calling drivers or partners.' },
      { title: 'Partner hand-offs', body: 'Data exchanged with carriers and clients by email and spreadsheets.' },
      { title: 'Late exceptions', body: 'Delays and failed deliveries discovered after customers complain.' },
    ],
    applications: [
      { title: 'Dispatch & tracking', body: 'Job assignment, live status, and proof of delivery.' },
      { title: 'Partner integrations', body: 'APIs and data exchange with carriers and clients.' },
      { title: 'Exception alerts', body: 'Automatic alerts when shipments fall behind schedule.' },
      { title: 'Customer updates', body: 'Self-service tracking and proactive notifications.' },
    ],
    services: ['integration', 'custom', 'ai'],
    solutions: ['workflow', 'inventory'],
  },
  {
    slug: 'education',
    name: 'Education',
    icon: 'graduation-cap',
    problem: 'Admissions, scheduling, and student records spread across disconnected systems.',
    help: ['Student portals', 'Scheduling', 'Learning tools'],
    tagline: 'Simpler administration and better experiences for students and staff.',
    overview:
      'Schools, training providers, and education businesses manage admissions, scheduling, records, and communication — often across disconnected tools. Staff time goes into administration instead of teaching and support.',
    challenges: [
      { title: 'Manual admissions', body: 'Applications and enrolment handled through forms and email.' },
      { title: 'Scheduling complexity', body: 'Timetables, rooms, and staff coordinated by hand.' },
      { title: 'Scattered records', body: 'Student information spread across multiple systems.' },
    ],
    applications: [
      { title: 'Student portals', body: 'Self-service access to schedules, records, and resources.' },
      { title: 'Admissions workflows', body: 'Digital applications, document collection, and approvals.' },
      { title: 'Scheduling tools', body: 'Timetabling and booking for classes, rooms, and staff.' },
      { title: 'Learning tools', body: 'Course delivery, assessments, and progress tracking.' },
    ],
    services: ['custom', 'ux', 'transform'],
    solutions: ['workflow', 'business'],
  },
  {
    slug: 'healthcare',
    name: 'Healthcare',
    icon: 'heart-pulse',
    problem: 'Administrative load from appointments, intake forms, and records management.',
    help: ['Appointment systems', 'Digital intake', 'Secure records workflows'],
    tagline: 'Less administrative burden, so more time goes to patients.',
    overview:
      'Clinics and healthcare providers carry a heavy administrative load — bookings, intake forms, records, and follow-ups. Manual processes slow staff down, and sensitive information demands careful handling.',
    challenges: [
      { title: 'Booking overhead', body: 'Appointments managed by phone with frequent no-shows.' },
      { title: 'Paper intake', body: 'Forms completed on paper and re-typed into systems.' },
      { title: 'Sensitive data', body: 'Records workflows that must be secure and access-controlled.' },
    ],
    applications: [
      { title: 'Appointment systems', body: 'Online booking, reminders, and schedule management.' },
      { title: 'Digital intake', body: 'Secure online forms that flow straight into records.' },
      { title: 'Records workflows', body: 'Access-controlled document and records management.' },
      { title: 'Patient communication', body: 'Automated reminders and follow-up messages.' },
    ],
    services: ['custom', 'transform', 'integration'],
    solutions: ['workflow', 'business'],
  },
  {
    slug: 'professional-services',
    name: 'Professional Services',
    icon: 'briefcase',
    problem: 'Billable work, client communication, and documents managed by hand.',
    help: ['Client portals', 'Time & billing', 'Document workflows'],
    tagline: 'More time on client work, less on administration.',
    overview:
      'Consultancies, agencies, and advisory firms sell expertise and time. When time tracking, billing, client communication, and documents are handled manually, revenue leaks and clients wait for answers.',
    challenges: [
      { title: 'Revenue leakage', body: 'Billable time missed or invoiced late.' },
      { title: 'Client communication', body: 'Updates, files, and approvals scattered across email.' },
      { title: 'Document-heavy work', body: 'Proposals, contracts, and reports assembled by hand.' },
    ],
    applications: [
      { title: 'Client portals', body: 'Secure access to project status, files, and approvals.' },
      { title: 'Time & billing', body: 'Time capture connected directly to invoicing.' },
      { title: 'Document workflows', body: 'Templates, AI-assisted drafting, and e-signature.' },
      { title: 'Resource planning', body: 'Visibility into utilisation and team capacity.' },
    ],
    services: ['custom', 'ai', 'saas'],
    solutions: ['crm', 'business', 'workflow'],
  },
];

export const industryBySlug = (slug: string) => industries.find((i) => i.slug === slug);
