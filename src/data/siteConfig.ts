export interface AnalyticsData {
  monthlyUsers: string;
  activeUsers: string;
  dailyJoining: string;
  todayJoining: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  priceLabel: string;
  cadence: string;
  summary: string;
  features: string[];
  highlighted?: boolean;
}

export interface SiteConfig {
  heroKicker: string;
  heroTitle: string;
  heroDescription: string;
  signUpLabel: string;
  signUpUrl: string;
  createStoreLabel: string;
  createStoreUrl: string;
  explorePlansLabel: string;
  analytics: AnalyticsData;
  plans: PricingPlan[];
  aboutTitle: string;
  aboutDescription: string;
  officeAddress: string;
  contactEmail: string;
  facebookUrl: string;
  instagramUrl: string;
  youtubeUrl: string;
  linkedinUrl: string;
}

export interface DisplayTemplate {
  id: string;
  category: string;
  image: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const DEFAULT_SITE_CONFIG: SiteConfig = {
  heroKicker: 'Build Your Online Store in Minutes',
  heroTitle: 'Simple eCommerce Store Builder for Growing Brands',
  heroDescription:
    'Launch your online shop with ready-made layouts, local Bangladesh payment gateways, and courier support — all managed cleanly from your phone or computer.',
  signUpLabel: 'Sign Up',
  signUpUrl: 'https://plitass.ai.studio/',
  createStoreLabel: 'Create Store Now',
  createStoreUrl: 'https://plitass.ai.studio/',
  explorePlansLabel: 'Explore Plans',
  analytics: {
    monthlyUsers: '1,200',
    activeUsers: '3,070',
    dailyJoining: '200–300',
    todayJoining: '85',
  },
  plans: [
    {
      id: 'free',
      name: 'Start Free',
      priceLabel: '0৳',
      cadence: '/month',
      summary: 'Test your store layout and list starter products with zero upfront cost.',
      features: [
        'Free Plitas subdomain',
        'Up to 15 products',
        'Mobile-ready checkout',
        'Order notifications',
      ],
    },
    {
      id: 'basic',
      name: 'Basic',
      priceLabel: '199৳',
      cadence: '/m',
      summary: 'Best for small Facebook & WhatsApp sellers launching a dedicated site.',
      features: [
        'Up to 150 products',
        'Custom domain support',
        'bKash & Nagad ready',
        'Courier order export',
      ],
    },
    {
      id: 'starter',
      name: 'Starter',
      priceLabel: '499৳',
      cadence: '/m',
      summary: 'Ideal for daily-order brands — includes product reselling and sales analytics.',
      features: [
        'Up to 1,000 products',
        'Resell our products supported',
        'Free SSL & custom domain',
        'Sales & visitor analytics',
      ],
      highlighted: true,
    },
    {
      id: 'advance',
      name: 'Advance',
      priceLabel: '999৳',
      cadence: '/m',
      summary: 'Built for high-volume stores with AI chatbot and AI-managed website tools.',
      features: [
        'Unlimited products & reselling',
        'AI chatbot & AI-managed website',
        'All delivery integrations',
        'Priority support access',
      ],
    },
  ],
  aboutTitle: 'About Plitas',
  aboutDescription:
    'Plitas is a lightweight eCommerce website builder designed for independent entrepreneurs and local retail brands in Bangladesh. Our goal is to make launching a clean, fast, mobile-first online store simple — without expensive development or complex plugins.',
  officeAddress: 'House 42, Road 11, Banani, Dhaka 1213, Bangladesh',
  contactEmail: 'mdakramhosen905@gmail.com',
  facebookUrl: 'https://facebook.com',
  instagramUrl: 'https://instagram.com',
  youtubeUrl: 'https://youtube.com',
  linkedinUrl: 'https://linkedin.com',
};

export const GROWTH_SERIES = [
  { day: 'Sat', users: 195, active: 2420 },
  { day: 'Sun', users: 228, active: 2590 },
  { day: 'Mon', users: 214, active: 2680 },
  { day: 'Tue', users: 256, active: 2810 },
  { day: 'Wed', users: 274, active: 2920 },
  { day: 'Thu', users: 291, active: 3070 },
  { day: 'Fri', users: 242, active: 2980 },
];

export const DISPLAY_TEMPLATES: DisplayTemplate[] = [
  {
    id: 'tpl-ecommerce',
    category: 'E-commerce',
    image: '/src/assets/images/template_general_store_1797942685295.webp',
  },
  {
    id: 'tpl-fashion',
    category: 'Fashion',
    image: '/src/assets/images/template_fashion_store_1797942683913.webp',
  },
  {
    id: 'tpl-jewelry',
    category: 'Jewelry',
    image: '/src/assets/images/template_jewelry_store_1797943887057.webp',
  },
  {
    id: 'tpl-perfume',
    category: 'Perfume',
    image: '/src/assets/images/template_perfume_store_1797943887350.webp',
  },
  {
    id: 'tpl-grocery',
    category: 'Grocery',
    image: '/src/assets/images/template_grocery_store_1797943887994.webp',
  },
  {
    id: 'tpl-watch',
    category: 'Watch',
    image: '/src/assets/images/template_watch_store_1797943888458.webp',
  },
  {
    id: 'tpl-electronics',
    category: 'Electronics',
    image: '/src/assets/images/template_electronics_store_1797942683800.webp',
  },
  {
    id: 'tpl-lifestyle',
    category: 'Lifestyle',
    image: '/src/assets/images/template_lifestyle_store_1797942685588.webp',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Can I create a store without knowing how to code?',
    answer:
      'Yes. Choose a category style, add your product photos and prices in BDT, set your delivery charge, and publish directly without writing any code.',
  },
  {
    id: 'faq-2',
    question: 'Which payment gateways work in Bangladesh?',
    answer:
      'Plitas supports stores accepting bKash, Nagad, Rocket, SSLCOMMERZ, ShurjoPay, and Cash on Delivery so customers can pay the way they trust.',
  },
  {
    id: 'faq-3',
    question: 'Which delivery and courier services are supported?',
    answer:
      'Sellers across Bangladesh commonly ship orders via Pathao Courier, Steadfast, REDX, and Paperfly with clean customer order slips.',
  },
  {
    id: 'faq-4',
    question: 'Can I start free and upgrade to 199৳, 499৳, or 999৳ later?',
    answer:
      'Yes. Begin on Start Free (0৳) to explore your storefront layout, then upgrade to Basic (199৳/m), Starter (499৳/m), or Advance (999৳/m) whenever your order volume grows.',
  },
  {
    id: 'faq-5',
    question: 'Will my store load fast on budget Android phones?',
    answer:
      'Every storefront uses compressed responsive images, lazy loading below the fold, and minimal CSS so buyers on 3G/4G or entry-level Android devices browse smoothly.',
  },
  {
    id: 'faq-6',
    question: 'Can I resell your products instead of holding my own stock?',
    answer:
      'Yes. You can sell your own products on any plan, and reselling our ready-stock products is supported starting on the Starter (499৳/m) and Advance (999৳/m) plans.',
  },
  {
    id: 'faq-7',
    question: 'Which plan includes AI chatbot and AI-managed website features?',
    answer:
      'The Advance (999৳/m) plan includes the AI chatbot and AI-managed website features to help answer buyers and keep your storefront organized automatically.',
  },
];
