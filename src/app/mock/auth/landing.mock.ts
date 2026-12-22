/** Mock dữ liệu trang Landing + Contact (1:1 với diamond.primeng.dev/landing, /landing/contact). */

const L = '/demo/images/landing/';
const AV = L + 'avatars/';

export interface LandingLink {
  label: string;
  url: string;
}

export const LANDING_NAV: LandingLink[] = [
  { label: 'Features', url: '/landing/features' },
  { label: 'Pricing', url: '/landing/pricing' },
  { label: 'Contact', url: '/landing/contact' },
];

export const LANDING_FOOTER_LINKS: LandingLink[] = [
  { label: 'Product', url: '/landing' },
  { label: 'Contact', url: '/landing/contact' },
  { label: 'Login', url: '/auth/login' },
  { label: 'Register', url: '/auth/register' },
];

export const LANDING_SOCIALS = [
  { label: 'YouTube', icon: 'pi pi-youtube' },
  { label: 'Twitter', icon: 'pi pi-twitter' },
  { label: 'Discord', icon: 'pi pi-discord' },
];

export const LANDING_COPYRIGHT_OWNER = 'Diamond PrimeNG';

/** Ảnh có bản dark riêng: src(dark) = tên-dark.png */
export function landingImg(name: string, dark: boolean): string {
  return L + (dark ? name.replace(/\.png$/, '-dark.png') : name);
}

/** Logo khách hàng chạy ngang (SVG gốc lưu ở public, tô màu bằng mask). viewBox cao 32. */
export const CUSTOMER_LOGOS = [
  { src: L + 'customer-logo-1.svg', width: 112 },
  { src: L + 'customer-logo-2.svg', width: 117 },
  { src: L + 'customer-logo-3.svg', width: 115 },
  { src: L + 'customer-logo-4.svg', width: 120 },
  { src: L + 'customer-logo-5.svg', width: 114 },
  { src: L + 'customer-logo-6.svg', width: 124 },
  { src: L + 'customer-logo-7.svg', width: 131 },
  { src: L + 'customer-logo-8.svg', width: 115 },
];

export const GRID_IMAGES = {
  topbar: L + 'topbar-grid.svg',
  horizontal: L + 'horizontal-grid.svg',
};

export const LANDING_HERO = {
  title: 'Shaping the Future',
  highlight: 'with Innovative Ideas',
  description: 'Through innovative ideas, we shape the future with creativity and foresight, driving progress forward.',
  button: 'Get Started',
  image: 'hero-dashboard.png',
};

export const SECTION_ONE = {
  badge: 'Financial Management',
  title: 'Automated Bill Payment System',
  description:
    'Cuts down on manual tasks by automatically scheduling and processing bill payments, ensuring timely payments and hassle-free financial management.',
  button: 'Get Started',
};

export const SECTION_TWO = {
  badge: 'Financial Management',
  title: 'Personal Financial Management Tools',
  description: 'Balance your budget, save, and achieve your financial goals using our personal financial management tools.',
  bullets: ['Invest with instant transaction speed.', 'User-friendly investment execution.', 'Advanced investment security.'],
  button: 'Get Started',
};

export const SECTION_THREE = {
  badge: 'Features',
  title: 'Version Control',
  highlight: 'Systems',
  description:
    'Justo eget magna fermentum iaculis eu non diam phasellus vestibulum. Sed tempus urna et pharetra pharetra massa massa ultricies. Ut faucibus pulvinar elementum integer enim.',
};

export const SECTION_THREE_FEATURES = [
  { icon: L + 'icons/icon-1.svg', title: 'Change Tracking', description: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.' },
  { icon: L + 'icons/icon-2.svg', title: 'Branching and Merging', description: 'Ornare suspendisse sed nisi lacus sed viverra tellus. Neque volutpat ac tincidunt vitae semper.' },
  { icon: L + 'icons/icon-3.svg', title: 'Collaboration', description: 'Risus nec feugiat in fermentum posuere urna nec. Posuere sollicitudin aliquam ultrices sagittis.' },
  { icon: L + 'icons/icon-4.svg', title: 'Conflict Resolution', description: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.' },
  { icon: L + 'icons/icon-5.svg', title: 'Revert to Previous Versions', description: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.' },
  { icon: L + 'icons/icon-6.svg', title: 'Backup and Disaster Recovery', description: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.' },
];

export const LANDING_CTA = {
  title: "Now, It's Time to Take Action!",
  description:
    'Justo eget magna fermentum iaculis eu non diam phasellus vestibulum. Sed tempus urna et pharetra pharetra massa massa ultricies. Ut faucibus pulvinar elementum integer enim.',
  primary: 'Get Started',
  secondary: 'Learn More',
  image: 'cta-dashboard.png',
};

export interface Testimonial {
  name: string;
  role: string;
  avatar: string;
  text: string;
}

const T = (name: string, role: string, avatar: string, text: string): Testimonial => ({ name, role, avatar: AV + avatar, text });

export const TESTIMONIAL_HEADER = {
  badge: 'Testimonial',
  title: 'Customer Reviews',
  description: 'Varius morbi enim nunc faucibus a pellentesque sit amet. Lobortis mattis aliquam.',
  button: 'All Customers Reviews',
};

/** Cột trái (chỉ hiện từ lg). */
export const TESTIMONIALS_LEFT: Testimonial[] = [
  T('Jane Cooper', 'Product Designer', 'avatar-f-1.png', 'Orci a scelerisque purus semper eget. Odio eu feugiat pretium nibh ipsum consequat nisl vel. Eu nisl nunc mi ipsum faucibus. Non diam phasellus vestibulum lorem.'),
  T('Olivia Holt', 'Product Manager', 'avatar-f-4.png', 'Magna eget est lorem ipsum dolor. Malesuada fames ac turpis egestas maecenas pharetra convallis.'),
  T('Robert Fox', 'Product Designer', 'avatar-m-2.png', 'Leo vel fringilla est ullamcorper eget nulla facilisi. Ultrices eros in cursus turpis massa tincidunt dui ut. Ultricies mi eget mauris pharetra et ultrices.'),
  T('Jacob Jones', 'Product Manager', 'avatar-m-3.png', 'Nunc consequat interdum varius sit amet mattis vulputate. Praesent semper feugiat nibh sed. Augue neque gravida in fermentum et sollicitudin ac orci phasellus.'),
  T('Cristina Lean', 'Product Designer', 'avatar-f-6.png', 'Varius morbi enim nunc faucibus a pellentesque sit amet. Lobortis mattis aliquam faucibus purus in massa tempor'),
];

/** Thẻ nổi bật ở giữa (xoay nhẹ, viền nét đứt). */
export const TESTIMONIAL_FEATURED: Testimonial = T(
  'Bessie Cooper',
  'Product Manager',
  'avatar-f-2.png',
  'Justo eget magna fermentum iaculis eu non diam phasellus vestibulum. Sed tempus urna et pharetra pharetra massa massa ultricies. Ut faucibus pulvinar elementum integer enim. Faucibus purus in massa tempor nec.',
);

/** Hai cột con ở giữa. */
export const TESTIMONIALS_CENTER: Testimonial[][] = [
  [
    T('Eleanor Pena', 'Product Designer', 'avatar-f-5.png', 'Sapien eget mi proin sed. Ultrices gravida dictum fusce ut placerat. Adipiscing tristique risus nec feugiat in fermentum. Nunc sed blandit libero volutpat. Praesent tristique magna sit amet purus gravida quis.'),
    T('Cristina Lean', 'Product Designer', 'avatar-f-6.png', 'Varius morbi enim nunc faucibus a pellentesque sit amet. Lobortis mattis aliquam faucibus purus in massa tempor'),
    T('Robert Fox', 'Product Designer', 'avatar-m-2.png', 'Leo vel fringilla est ullamcorper eget nulla facilisi. Ultrices eros in cursus turpis massa tincidunt dui ut. Ultricies mi eget mauris pharetra et ultrices.'),
  ],
  [
    T('Darrell Steward', 'Product Manager', 'avatar-m-1.png', 'Nulla pharetra diam sit amet nisl suscipit adipiscing. Gravida quis blandit turpis cursus.'),
    T('Wade Warren', 'Product Designer', 'avatar-f-7.png', 'Tempus imperdiet nulla malesuada pellentesque elit eget gravida cum. Elit duis tristique sollicitudin nibh sit amet. Proin sed libero enim sed faucibus.Sagittis eu volutpat odio facilisis.'),
    T('Taylor Jonas', 'Product Designer', 'avatar-f-3.png', 'Habitant morbi tristique senectus et netus et malesuada fames ac. Enim lobortis scelerisque fermentum dui faucibus in ornare quam viverra. Faucibus pulvinar elementum integer enim.'),
  ],
];

/** Cột phải (chỉ hiện từ lg). */
export const TESTIMONIALS_RIGHT: Testimonial[] = [
  T('Taylor Jonas', 'Product Designer', 'avatar-f-3.png', 'Habitant morbi tristique senectus et netus et malesuada fames ac. Enim lobortis scelerisque fermentum dui faucibus in ornare quam viverra. Faucibus pulvinar elementum integer enim.'),
  T('Cole Bemis', 'Product Manager', 'avatar-m-2.png', 'Libero volutpat sed cras ornare arcu dui vivamus arcu. Augue neque gravida in fermentum et sollicitudin ac. Laoreet suspendisse interdum consectetur libero id faucibus nisl tincidunt.Amet cursus sit amet dictum sit amet justo donec. Neque convallis a cras semper auctor.'),
  T('Emma Stone', 'Product Designer', 'avatar-f-8.png', 'Amet dictum sit amet justo. Lacus luctus accumsan tortor posuere ac ut consequat semper viverra. Velit egestas dui id ornare arcu odio ut sem.'),
  T('Kyra Assaad', 'Product Manager', 'avatar-m-5.png', 'Dolor morbi non arcu risus quis varius. Quis imperdiet massa tincidunt nunc pulvinar sapien et. Tellus mauris a diam maecenas.'),
];

export const FAQ_HEADER = {
  title: 'Frequently Asked Questions',
  description: 'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
};

export const FAQ_ITEMS = [
  {
    question: 'How do I become a webmaster?',
    answer:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
  },
  {
    question: 'What is web traffic?',
    answer:
      'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam.',
  },
  {
    question: 'What is an easy way to make a website?',
    answer:
      'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Curabitur pretium tincidunt lacus. Nulla gravida orci a odio. Nullam varius, turpis et commodo pharetra, est eros bibendum elit, nec luctus magna felis sollicitudin mauris. Integer in mauris eu nibh euismod gravida. Duis ac tellus et risus vulputate vehicula. Donec lobortis risus a elit. Etiam tempor. Ut ullamcorper, ligula eu tempor congue, eros est euismod turpis, id tincidunt sapien risus a quam.',
  },
  {
    question: 'How do you know if something is true?',
    answer:
      'Cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.',
  },
];

// ---------------- Contact ----------------

export const CONTACT_HERO = {
  title: 'Connect with Our',
  highlight: 'Customer Support Team',
  description: 'Our dedicated customer support team is here to assist you with any inquiries or assistance you may need.',
};

export const CONTACT_INFO = {
  title: 'Contact Information',
  subtitle: 'Say something to start a live chat!',
  pattern: L + 'pattern-c.png',
  items: [
    { icon: 'pi pi-phone', text: '+1000 0000 000' },
    { icon: 'pi pi-envelope', text: 'contact@vapg.vn' },
    { icon: 'pi pi-map-marker', text: '0123 Peach Pl, Deceitdale, IL, 77777' },
  ],
};

export const CONTACT_FORM = {
  firstName: 'First Name',
  lastName: 'Last Name',
  email: 'Email Address',
  phone: 'Phone Number',
  subjectLabel: 'Select Subject?',
  message: 'Message',
  submit: 'Get Started',
};

export const CONTACT_SUBJECTS = [
  { key: 'design', label: 'Design' },
  { key: 'developer', label: 'Developer' },
  { key: 'components', label: 'Components' },
  { key: 'theme', label: 'Theme' },
  { key: 'template', label: 'Template' },
];

export const CONTACT_ADDRESSES = [
  { image: L + 'contact-address-1.jpg', title: 'California', address: '3456 Lime Dr, Feigncity, FL, 33333', phone: '(400) 000 - 0000' },
  { image: L + 'contact-address-2.jpg', title: 'Australia', address: 'Sydney, Australia, 2000', phone: '(400) 000 - 0000' },
];

// ---------------- Features ----------------

export const FEATURES_HERO = {
  title: 'Our Customer',
  highlight: 'Centric Approach',
  description: 'Our approach revolves around prioritizing and tailoring our services to meet the needs and expectations of our customers.',
  button: 'Get Started',
};

export interface FeatureSection {
  badge: string;
  title: string;
  description: string;
  bullets: string[];
}

export const FEATURES_SECTION_ONE: FeatureSection = {
  badge: 'Feature',
  title: 'Create and Achieve Your Financial Goals',
  description:
    "In this section, you'll find a wide range of financial information and tips, from setting your financial goals to crafting investment strategies, conducting market analyses, and managing risks. With step-by-step guidance and professional advice, we accompany you on the path to financial success.",
  bullets: ['Professional Guidance', 'Market Analysis', 'Investment Education'],
};

export const FEATURES_SECTION_TWO: FeatureSection = {
  badge: 'Feature',
  title: 'Interactive Finance Tracking Tool',
  description:
    'This tool is designed to track your expenses, create budgets, set savings goals, and understand your financial situation. Equipped with comprehensive analysis tools and customizable reports, this platform is here to help you effectively manage your personal finances.',
  bullets: ['Expense Tracking', 'Customizable Budget Planning', 'Financial Reports'],
};

// ---------------- Pricing ----------------

export const PRICING_HERO = {
  title: 'Comprehensive',
  highlight: 'Pricing and Fee Structures',
  description: 'Our comprehensive pricing and fee structures offer a detailed breakdown of costs, ensuring transparency and clarity for our customers.',
  monthly: 'Monthly',
  yearly: 'Yearly',
  button: 'Get Started',
};

/** Giá theo năm = giá tháng × hệ số này (Diamond: $24 → $240). */
export const PRICING_YEARLY_FACTOR = 10;

export interface PricingPlan {
  name: string;
  monthly: number;
  description: string;
  features: string[];
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    name: 'basic',
    monthly: 24,
    description: 'Our essential package offers core features at an affordable price, perfect for budget-conscious customers.',
    features: ['Simple Budget Management', 'Fundamental Investment Tools', 'Limited Support'],
  },
  {
    name: 'pro',
    monthly: 64,
    description: 'Elevate your experience with our Pro package, unlocking advanced features and enhanced performance',
    features: ['Advanced Budget Management', 'Expanded Investment Options', 'Priority Customer Support'],
  },
  {
    name: 'premium',
    monthly: 130,
    description: 'Experience ultimate luxury and exclusivity with our Premium package, offering unmatched benefits and personalization',
    features: ['Comprehensive Financial Analysis Tools', 'Personalized Investment Strategies', '24/7 Live Support'],
  },
];

/** Bảng so sánh: giá trị chuỗi, `true` = dấu ✓, `false` = dấu − (xám). Cột theo thứ tự PRICING_PLANS. */
export const PRICING_COMPARE: { label: string; values: (string | boolean)[] }[] = [
  { label: '3 Active Members', values: ['$24', '$64', '$130'] },
  { label: 'Up to 10 Components', values: ['10', 'Unlimited', 'Unlimited'] },
  { label: 'High Request Limits', values: ['10', '20', 'Unlimited'] },
  { label: 'Unlimited Access', values: [true, true, true] },
  { label: 'Advanced Analytics', values: [true, true, true] },
  { label: 'Data Export', values: [false, true, true] },
  { label: 'Prioritized Support', values: [false, true, true] },
  { label: 'Real-time Updates', values: [false, false, true] },
  { label: 'Batch Requests', values: [false, false, true] },
  { label: 'Webhooks', values: [false, false, true] },
];
