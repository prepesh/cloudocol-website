/**
 * Central company + site configuration.
 *
 * Anything marked VERIFY must be confirmed by Cloudocol before launch —
 * these values are not invented claims, but contact details and profile
 * URLs that only the company can confirm.
 */
export const site = {
  name: 'Cloudocol',
  legalName: 'Cloudocol Technologies Pvt. Ltd.',
  tagline: 'Understand the Problem. Engineer the Solution. Enable Growth.',
  description:
    'Cloudocol Technologies designs, engineers, and scales intelligent software — SaaS platforms, custom systems, AI automation, and integrations that turn complex business challenges into practical digital solutions.',
  // VERIFY: primary inbox for project inquiries.
  email: 'hello@cloudocol.com',
  // VERIFY: official social profiles. Remove an entry to hide it.
  social: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/company/cloudocol', icon: 'linkedin' },
    { label: 'GitHub', href: 'https://github.com/cloudocol', icon: 'github' },
  ],
  formEndpoint: import.meta.env.PUBLIC_FORM_ENDPOINT as string | undefined,
} as const;

export const nav = [
  { label: 'Services', href: '/#services' },
  { label: 'Solutions', href: '/#solutions' },
  { label: 'Industries', href: '/#industries' },
  { label: 'About', href: '/about' },
  { label: 'Insights', href: '/insights' },
  { label: 'Contact', href: '/contact' },
] as const;
