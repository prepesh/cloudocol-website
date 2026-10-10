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
