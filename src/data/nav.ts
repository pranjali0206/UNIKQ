export type NavItem = { label: string; href: `#${string}`; id: string };

export const navItems: NavItem[] = [
  { label: 'Products', href: '#products', id: 'products' },
  { label: 'How it works', href: '#how-it-works', id: 'how-it-works' },
  { label: 'Fabric guide', href: '#fabric', id: 'fabric' },
  { label: 'Why us', href: '#why-us', id: 'why-us' },
  { label: 'FAQ', href: '#faq', id: 'faq' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];
