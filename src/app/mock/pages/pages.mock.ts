/** Mock dữ liệu các trang Pages: Invoice, About Us, Help, FAQ, Empty (1:1 với Diamond, tên sản phẩm đổi thành Diamond PrimeNG). */

/* ---------------- Invoice ---------------- */
export interface InvoiceLine {
  description: string;
  quantity: string;
  price: string;
  total: string;
}

export const INVOICE = {
  address: '9137 3rd Lane California CityCA 93504, U.S.A.',
  title: 'Invoice',
  number: '#09022023',
  billToLabel: 'Bill To:',
  billToCompany: 'AlphaHex',
  billToAddress: ['Claire Williams, 148 Hope LanePalo', 'Alto, CA 94304.'],
  meta: [
    { label: 'Client Name', value: 'Amy Elsner' },
    { label: 'Date', value: '04/19/2023' },
    { label: 'Customer', value: 'A123' },
  ],
  columns: ['Description', 'Quantity', 'Unit Price', 'Line Total'],
  notes: 'Notes',
  totals: [
    { label: 'Subtotal', value: '$216.00' },
    { label: 'Vat', value: '0' },
    { label: 'Total', value: '$216.00' },
  ],
};

export const INVOICE_LINES: InvoiceLine[] = [
  { description: 'Green T-Shirt', quantity: '1', price: '$49', total: '$49' },
  { description: 'Game Controller', quantity: '1', price: '$56', total: '$56' },
  { description: 'Mini Speakers', quantity: '1', price: '$72', total: '$72' },
];

/* ---------------- About Us ---------------- */
export interface TeamMember {
  name: string;
  role: string;
  image: string;
}

export const ABOUT_US = {
  image: '/demo/images/pages/about-us-image.jfif',
  title: 'About us',
  paragraphs: [
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
    'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem.',
    'Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam, nisi ut aliquid ex ea commodi consequatur? Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur, vel illum qui dolorem eum fugiat quo voluptas nulla pariatur?',
  ],
  teamTitle: 'Our Team',
  teamSubtitle: 'Faucibus ornare suspendisse sed nisi. Nisl rhoncus mattis rhoncus urna neque viverra justo nec.',
};

export const TEAM: TeamMember[] = [
  { name: 'Jeff Davies', role: 'Software Developer', image: '/demo/images/pages/team/team-1.png' },
  { name: 'Kristin Watson', role: 'UI/UX Designer', image: '/demo/images/pages/team/team-2.png' },
  { name: 'Jenna Williams', role: 'Marketing Specialist', image: '/demo/images/pages/team/team-3.png' },
  { name: 'Joe Clifford', role: 'Customer Relations', image: '/demo/images/pages/team/team-4.png' },
];

export const TEAM_SOCIALS = ['pi pi-twitter', 'pi pi-github', 'pi pi-facebook'];

/* ---------------- Help ---------------- */
export interface HelpTopic {
  icon: string;
  title: string;
  description: string;
}

export interface HelpFaq {
  title: string;
  description: string;
}

export const HELP = {
  titleLine1: 'Advice and answers',
  titlePrefix: 'from the ',
  titleHighlight: 'Diamond PrimeNG team',
  subtitle: 'Get valuable advice and expert answers directly from the Diamond PrimeNG team.',
  searchPlaceholder: 'Search',
  viewAll: 'View all',
};

const HELP_LOREM = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna.';
const FAQ_LOREM =
  'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. ';

export const HELP_TOPICS: HelpTopic[] = [
  { icon: 'pi pi-power-off', title: 'Getting Started', description: HELP_LOREM },
  { icon: 'pi pi-arrows-h', title: 'Transactions', description: HELP_LOREM },
  { icon: 'pi pi-user', title: 'Profile', description: HELP_LOREM },
  { icon: 'pi pi-money-bill', title: 'Billing', description: HELP_LOREM },
  { icon: 'pi pi-database', title: 'Integrations', description: HELP_LOREM },
  { icon: 'pi pi-shield', title: 'Security', description: HELP_LOREM },
];

export const HELP_FAQS: HelpFaq[] = [
  { title: 'How do I become a webmaster?', description: FAQ_LOREM },
  { title: 'What is web traffic?', description: FAQ_LOREM },
  { title: 'What is an easy way to make a website?', description: FAQ_LOREM },
  { title: 'How do you know if something is true?', description: FAQ_LOREM },
];

/* ---------------- FAQ ---------------- */
export interface FaqCategory {
  label: string;
  icon: string;
  questions: string[];
}

export const FAQ = {
  titleLine1: 'Frequently',
  titleHighlight: 'Asked Questions',
  subtitle: 'Get clear answers and helpful guidance on the most common questions about our services and products.',
  answer:
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
};

export const FAQ_CATEGORIES: FaqCategory[] = [
  {
    label: 'General',
    icon: 'pi pi-fw pi-info-circle',
    questions: ['Is there a trial period?', 'Do I need to sign up with credit card?', 'Is the subscription monthly or annual?', 'How many tiers are there?'],
  },
  {
    label: 'Mailing',
    icon: 'pi pi-fw pi-envelope',
    questions: ['How do I setup my account?', 'Is there a limit on mails to send?', 'What is my inbox size?', 'How can I add attachments?'],
  },
  {
    label: 'Support',
    icon: 'pi pi-fw pi-question-circle',
    questions: ['How can I get support?', 'What is the response time?', 'Is there a community forum?', 'Is live chat available?'],
  },
  {
    label: 'Billing',
    icon: 'pi pi-fw pi-credit-card',
    questions: ['Will I receive an invoice?', 'How to provide my billing information?', 'Is VAT included?', 'Can I receive PDF invoices?'],
  },
];

/* ---------------- Empty ---------------- */
export const EMPTY_PAGE = {
  title: 'Empty Page',
  description: 'Use this page to start from scratch and place your custom content.',
};
