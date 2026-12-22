/** Mock data for the UI Kit > Panel page (clone of diamond.primeng.dev/uikit/panel). */

/** Card "Toolbar": icon-only buttons on the left. */
export const TOOLBAR_ACTIONS = [
  { icon: 'pi pi-plus', ariaLabel: 'Add' },
  { icon: 'pi pi-print', ariaLabel: 'Print' },
  { icon: 'pi pi-upload', ariaLabel: 'Upload' },
];

/** Card "Accordion" (panel "1" is open initially). */
export const ACCORDION_ACTIVE = '1';
export const ACCORDION_ITEMS = [
  {
    value: '0',
    header: 'What is this service about?',
    content:
      'This service helps you manage your projects more efficiently by offering real-time collaboration, task tracking, and powerful analytics.',
  },
  {
    value: '1',
    header: 'Is my data secure?',
    content:
      'Yes. We use end-to-end encryption and follow industry best practices to ensure your data is protected. Your information is stored on secure servers and regularly backed up.',
  },
  {
    value: '2',
    header: 'Can I upgrade or downgrade my plan later?',
    content:
      'Absolutely. You can change your subscription plan at any time from your account settings. Changes take effect immediately, and any billing adjustments are handled automatically.',
  },
];

/** Card "Tabs" (primeicons has no code-branch, pi-sitemap is the closest). */
export const TAB_ITEMS = [
  {
    title: 'Code',
    icon: 'pi pi-code',
    content: 'Browse the source files, review the latest commits, and clone the repository to get started.',
  },
  {
    title: 'Issues',
    icon: 'pi pi-info-circle',
    content: 'Track open bugs, feature requests, and ongoing discussions reported by the community.',
  },
  {
    title: 'Pull Requests',
    icon: 'pi pi-sitemap',
    content: 'Review proposed changes, leave feedback, and merge contributions into the main branch.',
  },
  {
    title: 'Settings',
    icon: 'pi pi-cog',
    content: 'Manage repository access, configure integrations, and adjust visibility and collaboration rules.',
  },
];

/** Card "Divider": paragraph, then a divider (label/align/type) after each one except the last. */
export const DIVIDER_ITEMS: {
  text: string;
  divider?: { label: string; align: 'left' | 'center' | 'right'; type: 'solid' | 'dotted' | 'dashed' };
}[] = [
  {
    text: 'Fast setup with a simple onboarding process, no credit card required to get started.',
    divider: { label: 'Getting started', align: 'left', type: 'solid' },
  },
  {
    text: 'Cancel anytime directly from your account settings, with no questions asked.',
    divider: { label: 'Flexibility', align: 'center', type: 'dotted' },
  },
  {
    text: '24/7 support included to help you resolve issues quickly, whenever you need assistance.',
    divider: { label: 'Support', align: 'right', type: 'dashed' },
  },
  { text: 'No long-term commitments or hidden contracts, just transparent and flexible pricing.' },
];

/** Card "Splitter": panel sizes (outer horizontal 25/75, vertical 50/50, inner horizontal 20/80). */
export const SPLITTER_SIZES = {
  outer: [25, 75],
  vertical: [50, 50],
  inner: [20, 80],
};

/** Card "Panel": profile panel. */
export const PANEL_PROFILE = {
  name: 'Amy Elsner',
  avatar: 'https://primefaces.org/cdn/primevue/images/avatar/amyelsner.png',
  bio: 'Product designer focused on accessible interfaces, scalable design systems and modern frontend workflows. Passionate about creating intuitive user experiences that balance usability, consistency and performance across platforms. Currently exploring AI-assisted UI tooling, component architecture and developer experience improvements to streamline design-to-development collaboration and build more maintainable products.',
  updated: 'Updated 2 hours ago',
};

/** Card "Fieldset": invoice. */
export const FIELDSET_INVOICE = {
  legend: 'Invoice #1024',
  lines: [
    { label: 'Design Service', amount: '$120.00' },
    { label: 'Hosting', amount: '$30.00' },
  ],
  total: '$150.00',
};

/** Card "Card": store card. */
export const STORE_CARD = {
  cover:
    'https://images.unsplash.com/photo-1513649718256-1a7162666bad?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  avatar:
    'https://images.unsplash.com/photo-1722495178488-c8056c4ec2c0?q=80&w=2081&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  title: 'Sakura Fresh Market',
  tags: ['Daily', 'Premium'],
  description:
    'Sakura Fresh Market is your go-to store for fresh local produce, Japanese snacks, and daily essentials — all in one place!',
  rating: '4.6',
  reviews: '(200+ reviews)',
  location: 'Tokyo, Shibuya-ku',
};
