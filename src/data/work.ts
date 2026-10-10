/**
 * Featured work.
 *
 * IMPORTANT: Cloudocol has not yet supplied verified project details, so every
 * entry below is a clearly-labelled PLACEHOLDER describing the *type* of
 * engagement Cloudocol offers. Replace each with real, client-approved
 * information (and set `placeholder: false`) before presenting it as work.
 * Never add client names, metrics, or outcomes that have not been verified.
 */
export interface CaseStudy {
  slug: string;
  placeholder: boolean;
  title: string;
  sector: string;
  services: string[];
  summary: string;
  visual: 'property' | 'inventory' | 'documents';
  challenge: string;
  strategy: string[];
  solution: string[];
  /** Verified outcomes only. Leave empty until confirmed by the client. */
  outcomes: string[];
}

export const work: CaseStudy[] = [
  {
    slug: 'property-operations-platform',
    placeholder: true,
    title: 'Property operations platform',
    sector: 'Real Estate',
    services: ['SaaS Product Development', 'UI/UX & Product Strategy'],
    summary: 'Template for a portfolio management engagement: leases, rent, and maintenance in one workspace.',
    visual: 'property',
    challenge:
      'Placeholder — describe the client’s situation here. For example: a property manager tracking leases, rent collection, and maintenance requests across spreadsheets, email, and phone calls, with no single view of portfolio health.',
    strategy: [
      'Placeholder — map current workflows with property managers, accountants, and tenants.',
      'Placeholder — prioritise the highest-friction journeys for the first release.',
      'Placeholder — define the data model for units, leases, payments, and work orders.',
    ],
    solution: [
      'Placeholder — a multi-tenant web platform with portfolio dashboards.',
      'Placeholder — tenant portal for payments and maintenance requests.',
      'Placeholder — automated reminders and lease-renewal workflows.',
    ],
    outcomes: [],
  },
  {
    slug: 'inventory-and-order-sync',
    placeholder: true,
    title: 'Inventory & order synchronisation',
    sector: 'Retail & E-commerce',
    services: ['System Integration', 'Custom Software Engineering'],
    summary: 'Template for an integration engagement: one source of truth for stock across channels.',
    visual: 'inventory',
    challenge:
      'Placeholder — describe the client’s situation here. For example: a retailer selling through a storefront, marketplaces, and a physical shop, with stock levels updated manually and orders frequently oversold.',
    strategy: [
      'Placeholder — audit each sales channel, its API, and its data quality.',
      'Placeholder — design a central inventory service with clear ownership rules.',
      'Placeholder — plan a phased cut-over that avoids downtime during peak periods.',
    ],
    solution: [
      'Placeholder — event-driven sync between channels and the central inventory.',
      'Placeholder — low-stock alerts and reorder suggestions.',
      'Placeholder — an operations dashboard for orders, returns, and exceptions.',
    ],
    outcomes: [],
  },
  {
    slug: 'intelligent-document-processing',
    placeholder: true,
    title: 'Intelligent document processing',
    sector: 'Finance',
    services: ['AI & Intelligent Automation', 'Digital Transformation'],
    summary: 'Template for an AI automation engagement: extracting and validating data from business documents.',
    visual: 'documents',
    challenge:
      'Placeholder — describe the client’s situation here. For example: a finance team re-keying data from invoices and statements into an accounting system, creating delays and avoidable errors.',
    strategy: [
      'Placeholder — sample real documents to understand formats and edge cases.',
      'Placeholder — define validation rules and when a human must review.',
      'Placeholder — agree on accuracy targets before any automation goes live.',
    ],
    solution: [
      'Placeholder — AI-assisted extraction with confidence scoring.',
      'Placeholder — review queue for low-confidence fields.',
      'Placeholder — integration with the existing accounting system.',
    ],
    outcomes: [],
  },
];
