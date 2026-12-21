/** `#section` links scroll on the homepage; `/page` links open another page. */
export type NavItem = { label: string; href: `#${string}` | `/${string}`; id: string };

export const navItems: NavItem[] = [
  { label: 'Products', href: '#products', id: 'products' },
  { label: 'How it works', href: '/fabric#how-it-works', id: 'how-it-works' },
  { label: 'Fabric', href: '/fabric', id: 'fabric' },
  { label: 'Why us', href: '#why-us', id: 'why-us' },
  { label: 'FAQ', href: '#faq', id: 'faq' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];
