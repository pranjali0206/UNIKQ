// Fixed business facts and page copy. Edit here, never in components.
// Rule: never add testimonials, client logos, awards, prices, certifications,
// percentages or project names that UNIKQ has not supplied.

export const site = {
  brand: 'UNIKQ',
  descriptor: 'Architectural Fabrics',
  // No phone, WhatsApp, email or address on the site for now (client's
  // request, 13 Dec 2026): the details supplied earlier belonged to another
  // business. Enquiries come only through the quote form.
  projectCount: '800+',
  installWindow: '7 to 21 days after design approval',
  fabricProperties: 'UV-, water- and fire-resistant fabrics',
} as const;

export const hero = {
  eyebrow: 'Tensile membrane structures',
  titleLead: 'Fabric architecture, engineered ',
  titleAccent: 'to last.',
  body: 'Car parking sheds, entrance canopies, pool covers and amphitheater roofs. Designed, fabricated and installed by one team, from the first sketch to handover.',
  primary: { label: 'Explore products', href: '#products' },
  secondary: { label: 'Get free quote', href: '#contact' },
  chips: ['800+ projects', '7 to 21 day installation', 'UV, water and fire resistant fabrics'],
  banners: {
    label: 'Featured tensile structures',
    slide: (n: number, total: number) => `${n} of ${total}`,
    previous: 'Previous banner',
    next: 'Next banner',
    pause: 'Pause banners',
    play: 'Play banners',
  },
} as const;

export const productsSection = {
  eyebrow: 'Our products',
  title: 'Products we offer',
  lede: 'Eight structure types, designed and built by one team.',
  viewAll: { label: 'View all products', href: '/products' },
  readMore: 'Read more',
} as const;

export const howItWorks = {
  eyebrow: 'Working principle',
  title: 'How a tensile structure carries load',
  body: 'The fabric never bends. It is stretched tight between a mast and anchor points, so every load becomes tension in the membrane, compression in the mast, and a pull on the cables down into the ground.',
  controlsLabel: 'Show on the model',
  toggles: {
    rain: 'Self-weight and rain',
    uplift: 'Wind uplift',
    loadPath: 'Load path',
  },
  wind: {
    label: 'Wind',
    min: 'Calm',
    max: 'Strong',
    steps: ['Calm', 'Light', 'Moderate', 'Strong'],
  },
  labels: {
    membrane: 'Membrane in tension',
    mast: 'Mast in compression',
    cables: 'Cables to anchors',
    ring: 'High point ring',
  },
  dragHint: 'Drag to turn the model',
  loading: 'Loading 3D model',
  modelDescription:
    'Interactive 3D model of a conical fabric canopy: a central steel mast holds a high point ring, the membrane is stretched down to six perimeter posts, and cables run from each post to ground anchors.',
  staticDescription:
    'Diagram of a conical fabric canopy: a central steel mast holds a high point ring, the membrane is stretched down to perimeter posts, and cables run from each post to ground anchors.',
} as const;

export const benefits = {
  eyebrow: 'Why tensile',
  title: 'Benefits of tensile structures',
  /** Centre of the wheel while no blade is selected. */
  idleTitle: '6 reasons',
  idleSub: 'to build in fabric',
  /** Caption under the wheel while no blade is selected. */
  idleCaption: 'Select a blade, or a benefit, to read about it.',
  /** Name of the wheel for screen readers. */
  wheelLabel: 'Benefits wheel',
  /** The button that stops and restarts the self-running tour. */
  pause: 'Pause',
  play: 'Play',
  pauseLabel: 'Pause the benefits tour',
  playLabel: 'Play the benefits tour',
  /** The six items and their photos are in data/benefits.ts. */
} as const;

export const whyUs = {
  title: 'Why choose UNIKQ?',
  body: 'One team takes your structure from the first site visit to handover: design, steel, membrane and installation, with clear pricing at every step.',
  /** Word in the title set in a sky gradient with a hand-drawn underline. */
  titleHighlight: 'UNIKQ',
  /** Phrases in the body set in white with a thin sky underline. */
  bodyHighlights: ['One team', 'clear pricing'],
  cta: { label: 'Get a detailed cost estimate', href: '#contact' },
  tiles: [
    { kind: 'stat', from: 800, suffix: '+', label: 'Projects completed', display: '800+' },
    {
      kind: 'feature',
      icon: 'layers',
      title: 'Premium materials',
      body: 'PVC, PVDF and PTFE membranes on engineered steel.',
    },
    { kind: 'stat', from: 7, to: 21, label: 'Days to install', display: '7-21' },
    {
      kind: 'feature',
      icon: 'receipt',
      title: 'Transparent pricing',
      body: 'A clear estimate before work begins.',
    },
    {
      kind: 'feature',
      icon: 'key',
      title: 'Turnkey delivery',
      body: 'Design, fabrication and installation by one team.',
    },
    {
      kind: 'feature',
      icon: 'ruler',
      title: 'Custom design',
      body: 'Every structure is drawn for its site.',
    },
  ],
  processTitle: 'From site visit to handover',
} as const;

export const faq = {
  eyebrow: 'FAQs',
  title: 'Got questions? We have answers.',
  items: [
    {
      q: 'What types of tensile structures do you offer?',
      a: 'Car parking sheds, entrance canopies, pergolas, outdoor umbrellas, swimming pool covers, amphitheater roofs, retractable canopies, walkway covers and custom fabric installations.',
    },
    {
      q: 'Are your structures weather-resistant and durable?',
      a: 'Yes. We use UV-, water- and fire-resistant architectural fabrics on engineered steel.',
    },
    {
      q: 'Can I get a custom design for my space?',
      a: 'Yes. Every structure is designed for its site, from the shape to the fabric and colour.',
    },
    {
      q: 'How long does installation typically take?',
      a: 'Usually 7 to 21 days after the design is approved, depending on size.',
    },
  ],
} as const;

export const blog = {
  eyebrow: 'News and blog',
  title: 'Articles and guides',
  readMore: 'Read more',
  posts: [
    {
      slug: 'choose-the-right-tensile-fabric',
      title: 'How to choose the right tensile fabric for your project',
      image: 'blogFabric',
    },
    {
      slug: 'tensile-structures-sustainable-architecture',
      title: 'How tensile structures contribute to sustainable architecture',
      image: 'blogSustainable',
    },
    {
      slug: 'how-a-tensile-structure-carries-load',
      title: 'How a tensile structure carries load',
      image: 'blogLoad',
    },
  ],
} as const;

export const contact = {
  eyebrow: 'Contact',
  title: 'Tell us about your space',
  lede: 'Share the structure type and rough area. We reply with a concept and a price range.',
  /** Pencil note beside the arrow that points at the form (desktop only). */
  sketchNote: 'Start here',
} as const;

export const quoteForm = {
  title: 'Request a free quote',
  intro: 'Fields marked * are required.',
  fields: {
    name: { label: 'Your name *' },
    phone: { label: 'Phone number *', hint: 'At least 10 digits.' },
    structure: { label: 'Structure type', placeholder: 'Not sure yet' },
    area: { label: 'Area in sq ft', hint: 'Optional. A rough figure is fine.' },
    message: { label: 'Anything else we should know' },
  },
  submit: 'Get free quote',
  sending: 'Sending',
  errors: {
    nameRequired: 'Please enter your name.',
    phoneRequired: 'Please enter your phone number.',
    phoneShort: 'Phone number needs at least 10 digits.',
    areaInvalid: 'Area must be a positive number.',
    summary: 'Please fix the highlighted fields.',
  },
  status: {
    sent: 'Thank you. Your enquiry has been sent. We will call you back soon.',
    notConnected:
      'The online form is not connected yet, so nothing was sent. Please try again later.',
    failed: 'Your enquiry could not be sent. Please check your connection and try again.',
  },
} as const;

export const footer = {
  description: 'Tensile membrane structures, designed, fabricated and installed by one team.',
  quickLinksTitle: 'Quick links',
  quickLinks: [
    { label: 'Home', href: '#top' },
    { label: 'Products', href: '#products' },
    { label: 'How it works', href: '#how-it-works' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Contact', href: '#contact' },
  ],
  servicesTitle: 'Services',
  services: ['Design', 'Fabrication', 'Installation', 'Maintenance'],
  rights: 'All rights reserved.',
  /** Collapsed list in the footer. CC BY and CC BY-SA photos must be credited. */
  photoCredits: 'Photo credits',
  creditVia: 'Free-licence photos via Wikimedia Commons:',
} as const;

export const ui = {
  skipLink: 'Skip to content',
  menuOpen: 'Open menu',
  menuClose: 'Close menu',
  mainNav: 'Main',
  mobileNav: 'Mobile',
  quoteCta: 'Get free quote',
  homeLabel: 'UNIKQ Architectural Fabrics, back to top',
  top: 'Top',
  topLabel: 'Back to top',
  quickActions: 'Quick actions',
} as const;
