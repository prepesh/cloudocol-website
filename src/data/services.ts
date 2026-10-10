export interface Service {
  id: string;
  title: string;
  summary: string;
  points: string[];
  icon: string;
  visual: 'saas' | 'custom' | 'ai' | 'integration' | 'ux' | 'transform';
}

export const services: Service[] = [
  {
    id: 'saas',
    title: 'SaaS Product Development',
    summary: 'Scalable cloud-based platforms and subscription software, from first release to multi-tenant scale.',
    points: ['Multi-tenant architecture', 'Subscription & billing', 'Admin & analytics'],
    icon: 'layers',
    visual: 'saas',
  },
  {
    id: 'custom',
    title: 'Custom Software Engineering',
    summary: 'Tailored applications, enterprise systems, and business dashboards built around how you operate.',
    points: ['Web & internal tools', 'Enterprise systems', 'Reporting dashboards'],
    icon: 'code-xml',
    visual: 'custom',
  },
  {
    id: 'ai',
    title: 'AI & Intelligent Automation',
    summary: 'Document processing, intelligent search, workflow automation, and AI-powered assistants.',
    points: ['Document extraction', 'Semantic search', 'AI assistants'],
    icon: 'sparkles',
    visual: 'ai',
  },
  {
    id: 'integration',
    title: 'System Integration',
    summary: 'Connect APIs, databases, payment services, and disconnected business systems into one flow.',
    points: ['API design', 'Payment gateways', 'Data synchronisation'],
    icon: 'plug',
    visual: 'integration',
  },
  {
    id: 'ux',
    title: 'UI/UX & Product Strategy',
    summary: 'Research, workflow mapping, prototyping, and product planning before a line of code is written.',
    points: ['User research', 'Workflow mapping', 'Interactive prototypes'],
    icon: 'pen-tool',
    visual: 'ux',
  },
  {
    id: 'transform',
    title: 'Digital Transformation',
    summary: 'Modernise manual processes and legacy tools to improve operational efficiency.',
    points: ['Process digitisation', 'Legacy modernisation', 'Change enablement'],
    icon: 'refresh-cw',
    visual: 'transform',
  },
];
