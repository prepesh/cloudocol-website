/**
 * Product categories for the SaaS showcase. These are ILLUSTRATIVE CONCEPTS
 * rendered with sample data — not launched Cloudocol products.
 */
export interface ProductConcept {
  id: string;
  label: string;
  icon: string;
  title: string;
  description: string;
  features: string[];
  app: {
    name: string;
    nav: string[];
    kpis: { label: string; value: string; delta: string; up: boolean }[];
    chartLabel: string;
    series: number[];
    compare: number[];
    tableTitle: string;
    columns: [string, string, string, string];
    rows: [string, string, string, { label: string; tone: 'ok' | 'warn' | 'accent' | 'muted' }][];
  };
}

export const products: ProductConcept[] = [
  {
    id: 'business',
    label: 'Business management',
    icon: 'layout-dashboard',
    title: 'One operational view of the business',
    description: 'Unify projects, people, finances, and approvals so leaders see what matters without chasing reports.',
    features: ['Role-based dashboards', 'Approvals & audit trail', 'Team & project tracking'],
    app: {
      name: 'Operations',
      nav: ['Overview', 'Projects', 'Teams', 'Approvals', 'Reports'],
      kpis: [
        { label: 'Active projects', value: '24', delta: '+3', up: true },
        { label: 'Pending approvals', value: '7', delta: '−2', up: true },
        { label: 'Utilisation', value: '78%', delta: '+4%', up: true },
      ],
      chartLabel: 'Delivery velocity',
      series: [32, 38, 35, 44, 41, 49, 53, 51, 58, 62, 60, 68],
      compare: [28, 30, 33, 34, 36, 38, 39, 41, 43, 44, 46, 47],
      tableTitle: 'Approvals queue',
      columns: ['Request', 'Owner', 'Due', 'Status'],
      rows: [
        ['Vendor contract renewal', 'Finance', 'Today', { label: 'Review', tone: 'accent' }],
        ['Q3 hiring plan', 'People', 'Tue', { label: 'Approved', tone: 'ok' }],
        ['Cloud budget increase', 'IT', 'Wed', { label: 'Pending', tone: 'warn' }],
        ['Travel policy update', 'Ops', 'Fri', { label: 'Draft', tone: 'muted' }],
      ],
    },
  },
  {
    id: 'property',
    label: 'Property management',
    icon: 'building-2',
    title: 'Portfolios, leases, and maintenance in sync',
    description: 'Track units, tenants, rent, and work orders in one place — with a portal tenants actually use.',
    features: ['Lease & rent tracking', 'Tenant portal', 'Maintenance workflows'],
    app: {
      name: 'Properties',
      nav: ['Portfolio', 'Units', 'Tenants', 'Maintenance', 'Payments'],
      kpis: [
        { label: 'Occupancy', value: '94.2%', delta: '+1.1%', up: true },
        { label: 'Rent collected', value: '$182k', delta: '+6%', up: true },
        { label: 'Open requests', value: '12', delta: '−5', up: true },
      ],
      chartLabel: 'Monthly rent collected',
      series: [140, 146, 150, 149, 158, 161, 165, 163, 171, 176, 178, 182],
      compare: [138, 140, 141, 145, 147, 150, 152, 154, 156, 158, 160, 162],
      tableTitle: 'Maintenance requests',
      columns: ['Unit', 'Issue', 'Opened', 'Status'],
      rows: [
        ['B-204', 'Water heater', '2h ago', { label: 'Urgent', tone: 'accent' }],
        ['A-112', 'HVAC service', 'Yesterday', { label: 'Scheduled', tone: 'warn' }],
        ['C-018', 'Lock replacement', 'Mon', { label: 'Resolved', tone: 'ok' }],
        ['A-305', 'Paint touch-up', 'Sun', { label: 'Queued', tone: 'muted' }],
      ],
    },
  },
  {
    id: 'crm',
    label: 'CRM',
    icon: 'users',
    title: 'Pipelines shaped around your sales motion',
    description: 'Capture leads, automate follow-ups, and forecast revenue with a CRM that fits how your team sells.',
    features: ['Custom pipelines', 'Automated follow-ups', 'Revenue forecasting'],
    app: {
      name: 'Pipeline',
      nav: ['Dashboard', 'Leads', 'Deals', 'Accounts', 'Forecast'],
      kpis: [
        { label: 'Open pipeline', value: '$1.24M', delta: '+12%', up: true },
        { label: 'Win rate', value: '31%', delta: '+2.4%', up: true },
        { label: 'Avg. cycle', value: '26 days', delta: '−3d', up: true },
      ],
      chartLabel: 'Pipeline value',
      series: [62, 70, 68, 77, 82, 80, 91, 96, 94, 108, 115, 124],
      compare: [60, 63, 66, 68, 71, 73, 76, 78, 81, 84, 86, 89],
      tableTitle: 'Deals closing this month',
      columns: ['Account', 'Stage', 'Value', 'Status'],
      rows: [
        ['Northwind Labs', 'Proposal', '$48,000', { label: 'Hot', tone: 'accent' }],
        ['Bluepeak Retail', 'Negotiation', '$32,500', { label: 'On track', tone: 'ok' }],
        ['Altura Health', 'Discovery', '$21,000', { label: 'At risk', tone: 'warn' }],
        ['Kestrel & Co.', 'Qualified', '$12,800', { label: 'New', tone: 'muted' }],
      ],
    },
  },
  {
    id: 'accounting',
    label: 'Accounting',
    icon: 'calculator',
    title: 'Cleaner books with less manual entry',
    description: 'Automate invoicing, reconciliation, and reporting so finance teams close faster and with confidence.',
    features: ['Invoicing & payments', 'Bank reconciliation', 'Financial reporting'],
    app: {
      name: 'Ledger',
      nav: ['Overview', 'Invoices', 'Expenses', 'Banking', 'Reports'],
      kpis: [
        { label: 'Receivables', value: '$86.4k', delta: '−8%', up: true },
        { label: 'Reconciled', value: '97%', delta: '+5%', up: true },
        { label: 'Overdue', value: '4', delta: '+1', up: false },
      ],
      chartLabel: 'Cash flow',
      series: [44, 48, 46, 52, 50, 57, 55, 60, 63, 61, 66, 70],
      compare: [40, 42, 45, 44, 47, 48, 50, 51, 53, 54, 56, 57],
      tableTitle: 'Recent invoices',
      columns: ['Invoice', 'Client', 'Amount', 'Status'],
      rows: [
        ['INV-2041', 'Harbor Studio', '$4,200', { label: 'Paid', tone: 'ok' }],
        ['INV-2040', 'Meridian Group', '$12,750', { label: 'Overdue', tone: 'accent' }],
        ['INV-2039', 'Oakline Partners', '$2,980', { label: 'Sent', tone: 'warn' }],
        ['INV-2038', 'Sable Design', '$6,400', { label: 'Draft', tone: 'muted' }],
      ],
    },
  },
  {
    id: 'inventory',
    label: 'Inventory',
    icon: 'package',
    title: 'Stock you can trust across every channel',
    description: 'Real-time stock levels, purchase orders, and warehouse movements — synchronised everywhere you sell.',
    features: ['Multi-location stock', 'Purchase orders', 'Low-stock alerts'],
    app: {
      name: 'Inventory',
      nav: ['Overview', 'Products', 'Warehouses', 'Purchase orders', 'Transfers'],
      kpis: [
        { label: 'SKUs in stock', value: '3,482', delta: '+64', up: true },
        { label: 'Low stock', value: '18', delta: '−6', up: true },
        { label: 'Fill rate', value: '98.6%', delta: '+0.8%', up: true },
      ],
      chartLabel: 'Units shipped',
      series: [210, 236, 228, 251, 270, 262, 288, 301, 296, 318, 334, 351],
      compare: [200, 208, 215, 220, 228, 236, 240, 248, 255, 262, 268, 274],
      tableTitle: 'Low-stock items',
      columns: ['SKU', 'Product', 'On hand', 'Status'],
      rows: [
        ['SKU-1182', 'Ceramic mug, 350ml', '14', { label: 'Reorder', tone: 'accent' }],
        ['SKU-0941', 'Linen tote bag', '22', { label: 'Low', tone: 'warn' }],
        ['SKU-2210', 'Desk lamp, matte', '9', { label: 'PO sent', tone: 'ok' }],
        ['SKU-1765', 'Notebook, A5', '31', { label: 'Watch', tone: 'muted' }],
      ],
    },
  },
  {
    id: 'workflow',
    label: 'Workflow automation',
    icon: 'workflow',
    title: 'Repetitive work, handled automatically',
    description: 'Automate routing, approvals, notifications, and document handling across the tools you already use.',
    features: ['Visual workflow rules', 'Integrations & webhooks', 'Run history & alerts'],
    app: {
      name: 'Automations',
      nav: ['Workflows', 'Runs', 'Integrations', 'Templates', 'Logs'],
      kpis: [
        { label: 'Runs this week', value: '12,904', delta: '+18%', up: true },
        { label: 'Success rate', value: '99.4%', delta: '+0.3%', up: true },
        { label: 'Hours saved', value: '146', delta: '+22', up: true },
      ],
      chartLabel: 'Automated runs',
      series: [820, 910, 880, 1040, 1120, 1090, 1260, 1330, 1300, 1480, 1560, 1690],
      compare: [800, 820, 850, 880, 900, 930, 960, 980, 1010, 1040, 1060, 1090],
      tableTitle: 'Recent runs',
      columns: ['Workflow', 'Trigger', 'Duration', 'Status'],
      rows: [
        ['Invoice → ledger', 'Email', '1.2s', { label: 'Success', tone: 'ok' }],
        ['New lead routing', 'Form', '0.8s', { label: 'Success', tone: 'ok' }],
        ['Contract approval', 'Upload', '—', { label: 'Waiting', tone: 'accent' }],
        ['Weekly report', 'Schedule', '4.6s', { label: 'Retrying', tone: 'warn' }],
      ],
    },
  },
];

/* ---- Detail page content ------------------------------------------------ */

export interface ProductDetail {
  slug: string;
  tagline: string;
  overview: string[];
  problems: string[];
  modules: { title: string; body: string; icon: string }[];
  integrations: string[];
  /** Industry slugs (see industries.ts). */
  industries: string[];
  /** Service ids (see services.ts). */
  services: string[];
  faqs: { q: string; a: string }[];
}

const shared = {
  build: {
    q: 'Is this an off-the-shelf product?',
    a: 'No. This page describes a category of software we design and build. Each platform is tailored to the client’s processes; the interface shown is an illustrative concept with sample data.',
  },
  existing: {
    q: 'Can you extend the tools we already use instead?',
    a: 'Often, yes. Sometimes the best answer is integrating or extending an existing system rather than building a new one — we will recommend what fits.',
  },
};

export const productDetails: Record<string, ProductDetail> = {
  business: {
    slug: 'business-management',
    tagline: 'One operational view of projects, people, approvals, and performance.',
    overview: [
      'As organisations grow, the information leaders need is spread across project tools, spreadsheets, finance systems, and inboxes. Decisions wait on reports that take days to assemble.',
      'A tailored business management platform brings that information together — with role-based dashboards, structured approvals, and a clear audit trail — so teams spend less time chasing updates and more time acting on them.',
    ],
    problems: ['Status updates gathered manually every week', 'Approvals lost in email threads', 'No single source of truth for projects and resources', 'Reports that are out of date by the time they are read'],
    modules: [
      { title: 'Role-based dashboards', body: 'Each role sees the metrics and tasks that matter to them.', icon: 'layout-dashboard' },
      { title: 'Projects & tasks', body: 'Plan, assign, and track work with clear ownership and deadlines.', icon: 'list-checks' },
      { title: 'Approvals & audit trail', body: 'Structured approval flows with a complete history of decisions.', icon: 'shield-check' },
      { title: 'Teams & resources', body: 'Visibility into capacity, utilisation, and allocation.', icon: 'users' },
      { title: 'Reporting', body: 'Live, exportable reports built on consistent data.', icon: 'chart-column' },
      { title: 'Notifications', body: 'Timely alerts by email or in-app so nothing stalls.', icon: 'bell' },
    ],
    integrations: ['Accounting software', 'Calendar & email', 'HR systems', 'File storage', 'Single sign-on'],
    industries: ['professional-services', 'manufacturing', 'startups-saas'],
    services: ['custom', 'saas', 'ux'],
    faqs: [shared.build, { q: 'Can dashboards be customised per team?', a: 'Yes. Role-based dashboards are designed with each team so they show what that team actually needs.' }, shared.existing],
  },
  property: {
    slug: 'property-management',
    tagline: 'Portfolios, leases, rent, and maintenance — finally in one place.',
    overview: [
      'Property teams juggle units, tenants, leases, payments, and maintenance requests — often across spreadsheets, email, and phone calls. Small gaps quickly become missed renewals, late payments, and frustrated tenants.',
      'A property management platform centralises the portfolio, automates routine follow-ups, and gives tenants a simple portal for payments and requests.',
    ],
    problems: ['Lease renewals tracked in spreadsheets', 'Rent collection and reminders handled manually', 'Maintenance requests arriving by phone and email', 'Limited visibility into occupancy and arrears'],
    modules: [
      { title: 'Portfolio & units', body: 'Properties, units, and occupancy at a glance.', icon: 'building-2' },
      { title: 'Leases & renewals', body: 'Lease terms, key dates, and automated renewal reminders.', icon: 'file-text' },
      { title: 'Rent & payments', body: 'Invoices, online payments, reminders, and arrears tracking.', icon: 'wallet' },
      { title: 'Maintenance workflows', body: 'Requests, assignment to vendors, and status updates.', icon: 'wrench' },
      { title: 'Tenant portal', body: 'Self-service payments, documents, and request tracking.', icon: 'users' },
      { title: 'Owner reporting', body: 'Clear statements and performance reports for owners.', icon: 'chart-column' },
    ],
    integrations: ['Payment gateways', 'Accounting software', 'Email & SMS', 'Document e-signature', 'Listing platforms'],
    industries: ['real-estate', 'professional-services'],
    services: ['saas', 'ux', 'integration'],
    faqs: [shared.build, { q: 'Can tenants pay online?', a: 'Yes — online payments through a payment gateway are a common part of these platforms, subject to the providers available in your region.' }, shared.existing],
  },
  crm: {
    slug: 'crm',
    tagline: 'A CRM shaped around how your team actually sells and serves customers.',
    overview: [
      'Generic CRMs often force teams to adapt their sales process to the tool. The result is incomplete data, low adoption, and forecasts nobody trusts.',
      'A tailored CRM models your real pipeline, automates follow-ups, and connects to the systems where customer information already lives — so the data stays complete and useful.',
    ],
    problems: ['Leads slip through without follow-up', 'Pipeline data is incomplete or out of date', 'Hand-offs between sales and delivery lose context', 'Forecasting relies on guesswork'],
    modules: [
      { title: 'Lead capture', body: 'Collect leads from forms, email, and campaigns automatically.', icon: 'inbox' },
      { title: 'Custom pipelines', body: 'Stages and fields that match your sales motion.', icon: 'git-branch' },
      { title: 'Automated follow-ups', body: 'Reminders, sequences, and tasks so no lead goes cold.', icon: 'bell' },
      { title: 'Accounts & contacts', body: 'A complete history of every customer relationship.', icon: 'users' },
      { title: 'Forecasting', body: 'Revenue forecasts based on real pipeline data.', icon: 'trending-up' },
      { title: 'Hand-off to delivery', body: 'Smooth transitions from closed deal to onboarding.', icon: 'arrow-right-left' },
    ],
    integrations: ['Email & calendar', 'Website forms', 'Accounting & invoicing', 'Marketing tools', 'Telephony'],
    industries: ['startups-saas', 'professional-services', 'finance'],
    services: ['custom', 'integration', 'ai'],
    faqs: [shared.build, { q: 'Can you migrate data from our current CRM?', a: 'Yes. Data migration is planned and validated as part of the project.' }, shared.existing],
  },
  accounting: {
    slug: 'accounting',
    tagline: 'Cleaner books, faster closes, and far less manual entry.',
    overview: [
      'Finance teams lose hours to re-keying invoices, matching transactions, and assembling reports from multiple sources — work that is slow, error-prone, and hard to audit.',
      'Accounting-focused software automates invoicing, reconciliation, and reporting, and connects to the systems that generate financial data so the books stay accurate with less effort.',
    ],
    problems: ['Invoices and receipts entered by hand', 'Bank reconciliation takes days', 'Month-end reports assembled from spreadsheets', 'Limited visibility into cash flow and receivables'],
    modules: [
      { title: 'Invoicing', body: 'Create, send, and track invoices with automatic reminders.', icon: 'file-text' },
      { title: 'Expense capture', body: 'Capture receipts and bills, with AI-assisted data extraction.', icon: 'scan-line' },
      { title: 'Bank reconciliation', body: 'Match transactions automatically and flag exceptions.', icon: 'landmark' },
      { title: 'Receivables & payables', body: 'Track what is owed and due, with ageing reports.', icon: 'wallet' },
      { title: 'Financial reporting', body: 'Live P&L, cash-flow, and custom management reports.', icon: 'chart-column' },
      { title: 'Audit trail', body: 'A complete record of changes and approvals.', icon: 'shield-check' },
    ],
    integrations: ['Banking feeds', 'Payment gateways', 'Existing accounting packages', 'Payroll', 'E-commerce platforms'],
    industries: ['finance', 'retail-ecommerce', 'professional-services'],
    services: ['custom', 'ai', 'integration'],
    faqs: [shared.build, { q: 'Will this replace our accounting package?', a: 'Not necessarily. Many projects automate around an existing accounting package rather than replacing it.' }, shared.existing],
  },
  inventory: {
    slug: 'inventory',
    tagline: 'Stock levels you can trust, across every location and channel.',
    overview: [
      'When stock is tracked in several places — a storefront, marketplaces, a warehouse spreadsheet — numbers drift. The result is overselling, stock-outs, and money tied up in the wrong products.',
      'Inventory software keeps a single, real-time view of stock across locations and channels, automates purchasing, and highlights problems before they reach customers.',
    ],
    problems: ['Overselling across sales channels', 'Stock counts that never match the system', 'Reordering based on instinct rather than data', 'No visibility across warehouses or stores'],
    modules: [
      { title: 'Multi-location stock', body: 'Real-time stock levels across warehouses and stores.', icon: 'warehouse' },
      { title: 'Channel sync', body: 'Keep storefronts and marketplaces aligned automatically.', icon: 'refresh-cw' },
      { title: 'Purchase orders', body: 'Create, approve, and receive purchase orders.', icon: 'clipboard-list' },
      { title: 'Low-stock alerts', body: 'Reorder suggestions based on sales velocity.', icon: 'bell' },
      { title: 'Transfers & adjustments', body: 'Move stock between locations with a full history.', icon: 'arrow-right-left' },
      { title: 'Inventory reporting', body: 'Turnover, valuation, and fill-rate reports.', icon: 'chart-column' },
    ],
    integrations: ['E-commerce platforms', 'Marketplaces', 'Accounting software', 'Shipping carriers', 'Barcode scanners'],
    industries: ['retail-ecommerce', 'manufacturing', 'logistics'],
    services: ['integration', 'custom', 'transform'],
    faqs: [shared.build, { q: 'Can it work with barcode scanners?', a: 'Yes. Barcode and mobile scanning workflows are common in inventory projects.' }, shared.existing],
  },
  workflow: {
    slug: 'workflow-automation',
    tagline: 'Repetitive work, handled automatically — and visibly.',
    overview: [
      'Every organisation has repetitive work: routing requests, chasing approvals, moving data between tools, sending the same notifications. Done by hand, it is slow and easy to get wrong.',
      'Workflow automation handles that work reliably in the background, with clear rules, run history, and alerts — so people can focus on exceptions and decisions.',
    ],
    problems: ['Requests routed manually by email', 'Approvals stall without reminders', 'Data copied between tools by hand', 'No record of what happened or why'],
    modules: [
      { title: 'Workflow rules', body: 'Clear, configurable rules for routing and actions.', icon: 'workflow' },
      { title: 'Triggers', body: 'Start workflows from forms, emails, uploads, schedules, or events.', icon: 'zap' },
      { title: 'Approvals', body: 'Multi-step approvals with reminders and escalations.', icon: 'circle-check' },
      { title: 'AI steps', body: 'Classify, extract, and summarise content inside a workflow.', icon: 'sparkles' },
      { title: 'Integrations & webhooks', body: 'Connect to the tools your team already uses.', icon: 'plug' },
      { title: 'Run history & alerts', body: 'Every run is logged; failures alert the right person.', icon: 'history' },
    ],
    integrations: ['Email & chat', 'Forms', 'Document storage', 'CRMs & ERPs', 'Webhooks & APIs'],
    industries: ['professional-services', 'healthcare', 'education'],
    services: ['ai', 'integration', 'transform'],
    faqs: [shared.build, { q: 'What happens when an automated step fails?', a: 'Failures are logged, retried where safe, and escalated to a person — nothing fails silently.' }, shared.existing],
  },
};

export const productBySlug = (slug: string) => products.find((p) => productDetails[p.id].slug === slug);
export const productById = (id: string) => products.find((p) => p.id === id);
