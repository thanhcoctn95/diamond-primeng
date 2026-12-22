/** Mock dữ liệu nhóm Apps / CMS (Detail, Detail 2, List, Edit) — 1:1 với Diamond. */

const IMG = '/demo/images/apps-cms';
const AVATAR = `${IMG}/avatars`;

export interface CmsPerson {
  name: string;
  avatar: string;
  role?: string;
}

export interface CmsSection {
  title: string;
  text: string;
}

export interface CmsCallout {
  label: string;
  text: string;
}

export interface CmsRelatedPost {
  image: string;
  alt: string;
  meta: string;
  title: string;
  text: string;
  author: CmsPerson;
  /** Ảnh kéo giãn theo chiều cao nội dung (md:self-stretch) */
  stretch?: boolean;
}

/* ---------------- Bài viết (Detail / Detail 2) ---------------- */

export const CMS_ARTICLE = {
  title: 'How Manufacturing Giants Drive Economic Growth',
  kicker: 'Newest Blog • 6 Min',
  category: 'INDUSTRIAL ECONOMICS',
  heroImage: `${IMG}/cms-hero-1.jpg`,
  author: { name: 'Dianne Russell', avatar: `${AVATAR}/avatar-dianne.jpg` } as CmsPerson,
  date: '15.09.2025',
  readTime: '6 minute read',
  intro:
    'Manufacturing powerhouses serve as the backbone of global economic growth, creating jobs, driving innovation, and establishing supply chains that span continents. These industrial giants not only produce essential goods but also fuel economic development through massive capital investments, technological advancement, and workforce development. Understanding their impact reveals how strategic manufacturing investments can reshape entire economies and create lasting prosperity for communities worldwide.',
  impact: {
    label: 'Industrial Impact:',
    text: ' Manufacturing contributes approximately 16% to global GDP and employs over 300 million people worldwide. Each manufacturing job typically supports 2-3 additional jobs in related sectors, creating a multiplier effect that drives regional economic development and infrastructure growth.',
  } as CmsCallout,
  inlineImage: { src: `${IMG}/cms-hero-3.jpg`, alt: 'Industrial Infrastructure Investment' },
  investment: [
    {
      title: 'Manufacturing Investment: Risk or Opportunity?',
      text: 'Industrial investments carry inherent risks but offer substantial rewards for economies willing to embrace manufacturing excellence. Smart manufacturing strategies focus on automation, sustainability, and workforce development to ensure long-term competitiveness and growth.',
    },
    {
      title: '1. Capital Investment and Infrastructure Development',
      text: 'Manufacturing giants invest billions in facility construction, equipment procurement, and infrastructure development. These investments create immediate construction jobs and establish long-term industrial capacity that attracts suppliers and support businesses to the region.',
    },
    {
      title: '2. Technology Transfer and Innovation Hubs',
      text: 'Major manufacturers bring cutting-edge technologies and processes to new markets, fostering innovation ecosystems. Research and development centers create high-value jobs and drive technological advancement across multiple industries.',
    },
    {
      title: '3. Supply Chain Integration and Regional Development',
      text: 'Industrial facilities require extensive supply networks, creating opportunities for local businesses to participate in global value chains. This integration develops regional manufacturing clusters that enhance economic resilience and competitiveness.',
    },
  ] as CmsSection[],
  strategic: {
    title: 'Strategic Manufacturing Investment',
    quote:
      '"Manufacturing is not just about making things; it\'s about building economies, communities, and the foundation for sustainable prosperity."',
    text: 'Modern manufacturing combines advanced technology with strategic workforce development to create competitive advantages. Countries and regions that invest in manufacturing infrastructure, education, and innovation typically experience accelerated economic growth, improved living standards, and enhanced global trade positions.',
    driversTitle: 'Key Drivers of Manufacturing-Led Economic Growth',
    drivers: [
      'Job Creation (40%) – Manufacturing provides direct employment and supports service sector growth.',
      'Capital Investment (25%) – Infrastructure and equipment investments stimulate economic activity.',
      'Export Revenue (20%) – Manufactured goods generate foreign exchange and trade surplus.',
      'Technology Transfer (10%) – Innovation and skill development enhance productivity.',
      'Regional Development (5%) – Industrial clusters create economic hubs and attract investment.',
    ],
  },
  /** Chỉ có ở Detail 2 */
  workforce: {
    title: 'Workforce Development and Skills Training',
    text: 'Manufacturing success depends not only on capital and technology but also on a skilled, adaptable workforce. Leading industrial companies invest heavily in workforce development programs, creating pathways for workers to acquire advanced technical skills and adapt to evolving manufacturing technologies.',
    subsections: [
      {
        title: 'Technical Skills and Certification Programs',
        text: 'Modern manufacturing requires workers proficient in advanced machinery operation, quality control systems, and digital manufacturing tools. Partnerships between manufacturers and educational institutions create apprenticeship programs that combine classroom learning with hands-on experience, ensuring workers gain practical skills valued by employers.',
      },
      {
        title: 'Continuous Learning and Career Advancement',
        text: 'The rapid pace of technological change in manufacturing demands continuous learning opportunities. Forward-thinking manufacturers establish internal training programs, tuition assistance, and career development pathways that enable workers to advance from entry-level positions to supervisory and technical specialist roles. This investment in human capital reduces turnover, improves productivity, and builds organizational knowledge that strengthens competitive advantage.',
      },
    ] as CmsSection[],
    callout: {
      label: 'Skills Gap Challenge:',
      text: ' Research indicates that 80% of manufacturers report difficulty finding qualified workers with appropriate technical skills. Addressing this gap through strategic workforce development initiatives represents both a critical challenge and a significant opportunity for manufacturing growth and economic development.',
    } as CmsCallout,
  },
  bio: {
    name: 'Dianne Russell',
    avatar: `${AVATAR}/avatar-dianne.jpg`,
    subtitle: 'Industrial Economics • 6 min read',
    text: "Manufacturing excellence drives economic transformation by creating jobs, fostering innovation, and building sustainable industrial ecosystems. Strategic investments in manufacturing infrastructure today lay the foundation for tomorrow's economic prosperity and global competitiveness.",
  },
  socials: ['pi pi-youtube', 'pi pi-twitter', 'pi pi-facebook'],
  keepReadingTitle: 'Keep Reading',
  keepReading: [
    {
      image: `${IMG}/cms-list-8.jpg`,
      alt: 'Maritime Trade Finance',
      meta: 'Jan 15, 2025 • 4 min read',
      title: 'Maritime Trade Finance: Navigating Global Commerce',
      text: 'Discover how shipping infrastructure investments drive international trade, create economic opportunities, and establish vital supply chain connections.',
      author: { name: 'Sophia Bennett', avatar: `${AVATAR}/avatar-sophia.jpg`, role: 'Trade Finance Specialist' },
      stretch: true,
    },
    {
      image: `${IMG}/cms-list-3.jpg`,
      alt: 'Transportation Infrastructure Investment',
      meta: 'Jan 19, 2025 • 5 min read',
      title: 'Rail Infrastructure: The Backbone of Economic Growth',
      text: 'Strategic rail investments connect markets, reduce logistics costs, and unlock regional development opportunities.',
      author: { name: 'Ethan Clarke', avatar: `${AVATAR}/avatar-ethan.jpg`, role: 'Infrastructure Investment Analyst' },
    },
  ] as CmsRelatedPost[],
};

/** Cột phải trang Detail */
export const CMS_DETAIL_SIDEBAR = {
  readTime: '6 min read',
  views: '89',
  likes: '247',
  meta: [
    { label: 'Published', value: '15.09.2025' },
    { label: 'Author', value: 'Marcus Chen' },
    { label: 'Category', value: 'Industrial Economics' },
  ],
  commentsTitle: 'Comments',
  comments: [
    { name: 'Emma Stone', role: 'Founder', avatar: `${AVATAR}/avatar-emma.jpg` },
    { name: 'Darrell Steward', role: 'CEO', avatar: `${AVATAR}/avatar-darrell.jpg` },
    { name: 'Jane Cooper', role: 'Founder', avatar: `${AVATAR}/avatar-jane.jpg` },
  ] as CmsPerson[],
  viewCommentsLabel: 'View Comments',
};

/** Mục lục "On this page" (Detail 2). */
export const CMS_TOC_TITLE = 'On this page';
/** Khoảng cách cuộn (px) khi nhảy tới mục, ngưỡng đổi mục đang đọc (px) */
export const CMS_TOC_SCROLL_OFFSET = 80;
export const CMS_TOC_SPY_THRESHOLD = 100;

export const CMS_TOC = [
  { id: 'manufacturing-giants', label: 'How Manufacturing Giants Drive Economic Growth' },
  { id: 'manufacturing-investment', label: 'Manufacturing Investment: Risk or Opportunity?' },
  { id: 'strategic-manufacturing', label: 'Strategic Manufacturing Investment' },
  { id: 'workforce-development', label: 'Workforce Development and Skills Training' },
];

/* ---------------- List ---------------- */

export interface CmsSlide {
  image: string;
  title: string;
  category: string;
  author: CmsPerson;
}

export const CMS_SLIDES: CmsSlide[] = [
  {
    image: `${IMG}/cms-hero-1.jpg`,
    title: 'How Manufacturing Giants Drive Economic Growth',
    category: 'Newest Blog',
    author: { name: 'Dianne Russell', role: 'CEO @ucs.ai', avatar: `${AVATAR}/avatar-dianne.jpg` },
  },
  {
    image: `${IMG}/cms-hero-2.jpg`,
    title: 'Investment Strategies for Industrial Sectors',
    category: 'Newest Blog',
    author: { name: 'Michael Chen', role: 'Business Strategist @ventures.co', avatar: `${AVATAR}/avatar-michael.jpg` },
  },
  {
    image: `${IMG}/cms-hero-3.jpg`,
    title: "Why Blue-Collar Jobs Are Banking's Best Bet",
    category: 'Newest Blog',
    author: { name: 'Sarah Mitchell', role: 'E-commerce Expert @digitalcommerce.io', avatar: `${AVATAR}/avatar-sarah.jpg` },
  },
];

/** Thời gian tự chuyển slide (ms) */
export const CMS_SLIDE_INTERVAL = 5000;

export interface CmsPost {
  category: string;
  date: string;
  title: string;
  description: string;
  link: string;
  image?: string;
  /** Vị trí ảnh: 'top' = trước tiêu đề (cột hẹp), 'below-title' = sau tiêu đề (cột giữa) */
  imagePosition?: 'top' | 'below-title';
}

/** 3 cột bài viết: trái (3/12), giữa (6/12), phải (3/12) */
export const CMS_POST_COLUMNS: CmsPost[][] = [
  [
    {
      category: 'FINANCE',
      date: 'Oct 29, 2025',
      title: 'Industrial Investment Strategies That Drive Growth',
      description: 'Smart approaches to capitalize on manufacturing sector opportunities.',
      link: 'Discover industrial investment potential',
    },
    {
      category: 'BANKING',
      date: 'Oct 24, 2025',
      title: "Energy Sector Banking: Powering Tomorrow's Economy",
      description:
        'The energy transition is reshaping global markets, creating new opportunities for investors and businesses. From renewable infrastructure to traditional energy modernization, understanding financing trends helps you make informed decisions about portfolio diversification and long-term growth strategies.',
      link: 'Explore energy sector financing',
      image: `${IMG}/cms-list-1.jpg`,
      imagePosition: 'top',
    },
    {
      category: 'INVESTMENT',
      date: 'Oct 16, 2025',
      title: 'Space Technology: The Next Frontier for Investors',
      description: 'Aerospace innovations are creating unprecedented investment opportunities worldwide.',
      link: 'Launch your space investment strategy',
    },
    {
      category: 'ECONOMY',
      date: 'Oct 7, 2025',
      title: 'Manufacturing Renaissance and Economic Recovery',
      description: 'How industrial growth is reshaping modern financial landscapes.',
      link: 'Analyze manufacturing market trends',
    },
  ],
  [
    {
      category: 'AEROSPACE & INNOVATION',
      date: 'Oct 29, 2025',
      title: 'Financing the Future: Space Economy Investment Guide',
      description:
        'The space economy is experiencing unprecedented growth, driven by private sector innovation and government partnerships. From satellite communications to space tourism, understanding investment opportunities in aerospace requires strategic financial planning. Explore how emerging space technologies are creating new markets and generating substantial returns for forward-thinking investors.',
      link: 'Explore aerospace investment opportunities',
      image: `${IMG}/cms-list-4.jpg`,
      imagePosition: 'below-title',
    },
    {
      category: 'CORPORATE FINANCE',
      date: 'Oct 27, 2025',
      title: 'Executive Leadership and Strategic Financial Planning',
      description:
        'Effective corporate leadership requires mastering complex financial strategies that drive sustainable growth. From capital allocation to risk management, executive decision-making shapes company performance and shareholder value. Discover essential financial leadership principles that help executives navigate market volatility and capitalize on emerging opportunities.',
      link: 'Master executive financial strategies',
      image: `${IMG}/cms-list-7.jpg`,
      imagePosition: 'below-title',
    },
  ],
  [
    {
      category: 'TRAVEL',
      date: 'Oct 11, 2025',
      title: 'Global Economic Trends Shaping 2025',
      description:
        'Navigate international markets with expert insights on emerging economic patterns. From supply chain innovations to currency fluctuations, stay informed about global financial developments.',
      link: 'Explore international market analysis',
    },
    {
      category: 'BUSINESS',
      date: 'Oct 30, 2025',
      title: 'Industrial Automation: Financial Impact and Opportunities',
      description:
        'Modern manufacturing is transforming through automation and smart technologies. Learn how these changes affect investment portfolios, job markets, and business valuation strategies.',
      link: 'Discover automation finance insights',
    },
    {
      category: 'MANUFACTURING',
      date: 'Oct 2, 2025',
      title: 'Industrial Infrastructure: Building Financial Foundations',
      description:
        'Strategic infrastructure investment is the cornerstone of economic development. Understanding how manufacturing facilities, energy systems, and industrial complexes create value helps investors identify long-term growth opportunities in the industrial sector.',
      link: 'Check out infrastructure investment guide',
      image: `${IMG}/cms-list-6.jpg`,
      imagePosition: 'top',
    },
  ],
];

/* ---------------- Edit ---------------- */

export const CMS_EDIT = {
  heading: 'Create a new post',
  cover: `${IMG}/cms-hero-1.jpg`,
  coverHint: { title: 'Click to upload cover image', subtitle: 'PNG, JPG or WebP (max 5MB)' },
  title: 'The Smartest Ways to Earn Airline Miles',
  titlePlaceholder: 'The Smartest Ways to Earn Airline Miles',
};

export const CMS_STATUS_OPTIONS = [
  { label: 'Draft', value: 'Draft' },
  { label: 'Published', value: 'Published' },
  { label: 'Scheduled', value: 'Scheduled' },
];

export const CMS_VISIBILITY_OPTIONS = ['Public', 'Password protected', 'Private'];

export const CMS_AUTHORS: CmsPerson[] = [
  { name: 'Dianne Russell', avatar: `${AVATAR}/avatar-dianne.jpg` },
  { name: 'Jane Smith', avatar: `${AVATAR}/avatar-jane.jpg` },
  { name: 'Darrell Steward', avatar: `${AVATAR}/avatar-darrell.jpg` },
  { name: 'Emma Wilson', avatar: `${AVATAR}/avatar-emma.jpg` },
  { name: 'Ethan Hunt', avatar: `${AVATAR}/avatar-ethan.jpg` },
  { name: 'Sophia Chen', avatar: `${AVATAR}/avatar-sophia.jpg` },
];

export const CMS_CATEGORIES = ['Lifestyle', 'Sustainability', 'Culture', 'Art', 'Banking', 'Technology'];
export const CMS_SELECTED_CATEGORIES = ['Lifestyle', 'Art', 'Banking'];

export const CMS_TAGS = ['World', 'Space', 'Technology', 'Science', 'Nature', 'Travel', 'Art', 'Music', 'Food', 'Sports'];
export const CMS_SELECTED_TAGS = ['World', 'Space'];

/** Toolbar trình soạn thảo (giống Quill snow trong Diamond) */
export const CMS_EDITOR_HEADERS = [
  { label: 'Heading', value: 'h1' },
  { label: 'Subheading', value: 'h2' },
  { label: 'Normal', value: 'p' },
];

export const CMS_EDITOR_FONTS = [
  { label: 'Sans Serif', value: 'sans-serif' },
  { label: 'Serif', value: 'serif' },
  { label: 'Monospace', value: 'monospace' },
];

/** Bảng màu chữ / màu nền (35 ô, 7 cột) */
export const CMS_EDITOR_COLORS = [
  '#000000', '#e60000', '#ff9900', '#ffff00', '#008a00', '#0066cc', '#9933ff',
  '#ffffff', '#facccc', '#ffebcc', '#ffffcc', '#cce8cc', '#cce0f5', '#ebd6ff',
  '#bbbbbb', '#f06666', '#ffc266', '#ffff66', '#66b966', '#66a3e0', '#c285ff',
  '#888888', '#a10000', '#b26b00', '#b2b200', '#006100', '#0047b2', '#6b24b2',
  '#444444', '#5c0000', '#663d00', '#666600', '#003700', '#002966', '#3d1466',
];

export const CMS_EDITOR_ALIGNS = ['left', 'center', 'right', 'justify'] as const;
