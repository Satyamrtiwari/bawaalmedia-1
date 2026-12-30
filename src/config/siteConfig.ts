/**
 * ============================================================================
 * BAWAAL MEDIA — CENTRAL SITE CONFIGURATION
 * ============================================================================
 * Replace every piece of dummy text, image, project, testimonial, reel,
 * design post, and contact detail right here in one file.
 *
 * FASTAPI LEAD BACKEND:
 * Set `LEAD_API_URL` below to your deployed FastAPI endpoint
 * (for example: "https://api.bawaalmedia.com/v1/leads").
 * While it is empty (""), the lead form validates input, simulates a realistic
 * POST request, and displays the exact JSON payload ready for FastAPI.
 */

export const LEAD_API_URL = '';

export interface ProcessStepCard {
  number: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface ChatTestimonial {
  id: string;
  brand: string;
  author: string;
  role: string;
  quote: string;
  reply: string;
  image?: string;
  accentBg: string;
  previewTag: string;
  previewTitle: string;
}

export interface WebsiteShowcaseItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  urlLabel: string;
  image: string;
  theme: 'dark' | 'light' | 'warm' | 'cobalt';
  browserHeadline: string;
  browserSub: string;
  metrics: { label: string; value: string }[];
  challenge: string;
  solution: string;
  deliverables: string[];
}

export interface VerticalEditReel {
  id: string;
  title: string;
  client: string;
  format: string;
  views: string;
  duration: string;
  image?: string;
  variant: 'photo' | 'kinetic-card' | 'minimal-brand';
  bgGradient: string;
  captions: string[];
  accentColor: string;
}

export interface DesignFeedPost {
  id: string;
  brand: string;
  handle: string;
  title: string;
  captionLine: string;
  promoCode?: string;
  bullets?: string[];
  quote?: string;
  bgClass: string;
  accentHex: string;
  image?: string;
  likes: number;
}

export interface ClientVideoTestimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  initials: string;
  durationSec: number;
  image?: string;
  videoUrl?: string;
  bgGradient: string;
  accentColor: string;
  coBrand: string;
  captions: string[];
}

export interface StoryMetric {
  id: string;
  value: number;
  suffix: string;
  decimals?: number;
  label: string;
  detail: string;
}

export const SITE_CONFIG = {
  brand: {
    name: 'Bawaal Media',
    shortName: 'Bawaal',
    hindiMark: 'बवाल',
    meaning: 'Digital chaos that moves brands forward.',
    heroBadge: 'Trusted by 80+ Bold Brands',
    heroLine1: 'We build brands by doing',
    heroItalicPart1: 'Bawaal',
    heroItalicPart2: 'work',
    heroSubcopy: 'One loud, fearless digital stop for websites, viral reels, designs & growth.',
    heroPrimaryCta: 'Book a Free Discovery Call',
    heroSecondaryCta: 'View Our Works',
    heroHelperNote: 'Free 30-minute call, book a time that suits you.',
    whatsappLabel: 'Quick Brief',
    storyTag: 'Our Story',
    storyHighlight:
      'We’re a digital chaos agency helping creators and brands transform ideas into Websites, Films, Reels, Designs and Marketing — fast, engaging and tailored to trends that perform.',
    headquarters: 'Mumbai & Bengaluru',
  },

  navigation: [
    { label: 'Home', href: '#top' },
    { label: 'Work', href: '#websites' },
    { label: 'Services', href: '#services' },
    { label: 'Edits', href: '#edits' },
    { label: 'Designs', href: '#designs' },
  ],

  processSteps: [
    {
      number: '01',
      title: 'Share Your Vision in a meeting',
      description:
        'Whether it’s a flagship website, viral reel batch, or full brand relaunch, we start with your goals. You bring the spark; we turn it into a sharp creative roadmap.',
      image: '/src/assets/images/studio_creative_team_1798634554957.webp',
      imageAlt: 'Creative strategy meeting inside the Bawaal Media studio',
    },
    {
      number: '02',
      title: 'We Design, Shoot & Create',
      description:
        'Our squad of designers, editors, filmmakers, and developers craft scroll-stopping visuals — from interactive web builds to tabletop shoots and social reels that actually convert.',
      image: '/src/assets/images/hero_showreel_poster_1798634554091.webp',
      imageAlt: 'Bawaal Media cinema production shoot on set',
    },
    {
      number: '03',
      title: 'Watch Your Brand Take Off with results',
      description:
        'We ship launch-ready websites, reels engineered for watch-time, and paid campaigns that drive real revenue. You focus on scaling while we run the creative engine.',
      image: '/src/assets/images/work_music_festival_1798634554541.webp',
      imageAlt: 'Packed festival crowd celebrating a live brand campaign launch',
    },
  ] as ProcessStepCard[],

  testimonials: [
    {
      id: 't1',
      brand: 'Kora Streetwear',
      author: 'Neha Patel',
      role: 'Co-founder, Kora',
      quote: 'A trusted partner for all our launch, drop, and branding needs.',
      reply: 'We absolutely loved working on the rooftop riot.',
      image: '/src/assets/images/work_streetwear_campaign_1798634553428.webp',
      accentBg: 'from-[#FF4D1A]/30 to-[#111115]',
      previewTag: 'Drop Campaign',
      previewTitle: 'ESCAPE THE NOISE',
    },
    {
      id: 't2',
      brand: 'Zest Craft Soda',
      author: 'Rahul Verma',
      role: 'Growth Lead, Zest',
      quote: 'Amazing work! Their shoots and ad edits keep everything fast and effortless.',
      reply: 'Zero-sugar thunder hit 215% retail velocity.',
      image: '/src/assets/images/work_beverage_drop_1798634553427.webp',
      accentBg: 'from-[#F59E0B]/30 to-[#111115]',
      previewTag: 'Product Film',
      previewTitle: 'ZERO SUGAR THUNDER',
    },
    {
      id: 't3',
      brand: 'Vayu Electric',
      author: 'Aditi Sharma',
      role: 'Brand Director, Vayu',
      quote: 'Highly sharp team and unbelievable delivery speed across web and film.',
      reply: 'Proud to help roll out 12,400 pre-orders.',
      image: '/src/assets/images/work_ev_mobility_1798634554892.webp',
      accentBg: 'from-[#3B82F6]/30 to-[#111115]',
      previewTag: 'Launch Site',
      previewTitle: 'SILENT TORQUE EV',
    },
    {
      id: 't4',
      brand: 'Soundwave Fest',
      author: 'Kabir Sen',
      role: 'Festival Producer',
      quote: 'They turned every lineup hint into pure group-chat chaos and sold out early.',
      reply: 'Still ringing in our ears — see you next edition.',
      image: '/src/assets/images/work_music_festival_1798634554541.webp',
      accentBg: 'from-[#E11D48]/30 to-[#111115]',
      previewTag: 'Live Reels',
      previewTitle: 'AFTERHOURS 2026',
    },
  ] as ChatTestimonial[],

  websiteProjects: [
    {
      id: 'w1',
      title: 'Kora Drop — Streetwear Launch Storefront',
      subtitle: 'E-commerce & Drop Experience',
      category: 'Web & Motion',
      year: '2026',
      urlLabel: 'koradrop.in',
      image: '/src/assets/images/work_streetwear_campaign_1798634553428.webp',
      theme: 'warm',
      browserHeadline: 'Monsoon Riot Capsule',
      browserSub: 'Limited drop lookbook & instant waitlist checkout',
      metrics: [
        { label: 'Sell-out time', value: '46 min' },
        { label: 'Conversion rate', value: '6.8%' },
        { label: 'Mobile speed', value: '98/100' },
      ],
      challenge:
        'Generic Shopify templates killed the energy of Kora’s limited rooftop drops and failed under traffic spikes.',
      solution:
        'We built a bold editorial storefront with scroll-triggered lookbooks, live countdown drops, and one-tap mobile checkout.',
      deliverables: ['UI/UX Design', 'Interactive Frontend', 'Motion System', 'Drop Analytics'],
    },
    {
      id: 'w2',
      title: 'Vayu Electric — Urban EV Showroom Funnel',
      subtitle: 'Interactive Product Launch Site',
      category: 'Web & Brand',
      year: '2026',
      urlLabel: 'vayuelectric.co',
      image: '/src/assets/images/work_ev_mobility_1798634554892.webp',
      theme: 'cobalt',
      browserHeadline: 'Silent Torque. Zero Noise.',
      browserSub: 'Interactive bike explorer & 14-city test-ride booking',
      metrics: [
        { label: 'Pre-orders', value: '12,400' },
        { label: 'Cost / booking', value: '-41%' },
        { label: 'Avg. dwell', value: '3m 18s' },
      ],
      challenge:
        'EV websites often read like intimidating spec sheets that push young riders away before booking a ride.',
      solution:
        'Atmospheric dark-mode showroom visuals paired with crisp performance stats and a frictionless 3-step booking flow.',
      deliverables: ['Brand Direction', '3D Scroll Reveals', 'Booking Flow', 'Speed Optimization'],
    },
    {
      id: 'w3',
      title: 'Zest Craft — Quick-Commerce Campaign Hub',
      subtitle: 'Brand World & Retail Landing',
      category: 'Campaign Microsite',
      year: '2026',
      urlLabel: 'drinkzest.in',
      image: '/src/assets/images/work_beverage_drop_1798634553427.webp',
      theme: 'dark',
      browserHeadline: 'Hit With Citrus Thunder',
      browserSub: 'High-speed splash storytelling linked to instant delivery',
      metrics: [
        { label: 'Retail lift', value: '+215%' },
        { label: 'Click-through', value: '9.4%' },
        { label: 'Ad variants', value: '42' },
      ],
      challenge:
        'Craft soda needed massive appetite appeal that bridged social ads directly into 10-minute delivery apps.',
      solution:
        'We engineered a splash-heavy flavor microsite with city-aware delivery links and thumb-stopping motion previews.',
      deliverables: ['Art Direction', 'Splash Photography', 'Microsite Build', 'CRO Testing'],
    },
    {
      id: 'w4',
      title: 'Soundwave Fest — Live Lineup & Ticketing Site',
      subtitle: 'Festival Experience Platform',
      category: 'Interactive Web',
      year: '2026',
      urlLabel: 'soundwavefest.live',
      image: '/src/assets/images/work_music_festival_1798634554541.webp',
      theme: 'light',
      browserHeadline: 'Afterhours Live 2026',
      browserSub: 'Audio stage previews, artist drops & VIP pass flow',
      metrics: [
        { label: 'Tickets sold', value: '32,000' },
        { label: 'Billboard spend', value: '₹0' },
        { label: 'UGC shares', value: '29.5K' },
      ],
      challenge:
        'Festivalgoers needed an electric way to explore stages and lock passes from Instagram Stories in seconds.',
      solution:
        'Mobile-first kinetic stage cards, audio teasers, and countdown unlocks built purely for social virality.',
      deliverables: ['Creative Tech', 'Mobile UX', 'Social Integration', 'Launch Desk'],
    },
  ] as WebsiteShowcaseItem[],

  verticalEdits: [
    {
      id: 'r1',
      title: 'Did You Know: Hook Edit',
      client: 'Pehchan Pay',
      format: '9:16 Viral Reel',
      views: '4.8M views',
      duration: '0:24',
      image: '/src/assets/images/work_streetwear_campaign_1798634553428.webp',
      variant: 'photo',
      bgGradient: 'from-[#FF4D1A] to-[#111115]',
      captions: ['DID YOU KNOW', '90% SCROLL PAST', 'SAFE ADS', 'MAKE IT BAWAAL'],
      accentColor: '#FF4D1A',
    },
    {
      id: 'r2',
      title: 'Brand Reveal Motion',
      client: 'Bawaal Originals',
      format: '9:16 Kinetic Cut',
      views: '2.1M views',
      duration: '0:16',
      variant: 'kinetic-card',
      bgGradient: 'from-[#F8F7F4] via-[#FFE8E0] to-[#F4EFE6]',
      captions: ['BORING?', 'SCROLL.', 'BAWAAL?', 'STOP.'],
      accentColor: '#E03E10',
    },
    {
      id: 'r3',
      title: 'Afterhours Recap Cut',
      client: 'Soundwave Fest',
      format: '9:16 Event Reel',
      views: '6.3M views',
      duration: '0:31',
      image: '/src/assets/images/work_music_festival_1798634554541.webp',
      variant: 'photo',
      bgGradient: 'from-[#F59E0B] to-[#08080A]',
      captions: ['NO SLEEP', 'GOA NIGHTS', '32K CROWD', 'FULL VOLUME'],
      accentColor: '#FFB800',
    },
    {
      id: 'r4',
      title: 'Citrus Splash Promo',
      client: 'Zest Craft Soda',
      format: '9:16 Product Ad',
      views: '3.9M views',
      duration: '0:18',
      image: '/src/assets/images/work_beverage_drop_1798634553427.webp',
      variant: 'photo',
      bgGradient: 'from-[#EA580C] to-[#08080A]',
      captions: ['ZERO SUGAR', 'PURE HIT', 'ICE COLD', 'DROP NOW'],
      accentColor: '#FF6B3D',
    },
    {
      id: 'r5',
      title: 'Studio Logo Sting',
      client: 'Vayu Electric',
      format: '9:16 Identity Film',
      views: '1.7M views',
      duration: '0:12',
      image: '/src/assets/images/work_ev_mobility_1798634554892.webp',
      variant: 'minimal-brand',
      bgGradient: 'from-[#08080A] via-[#18181E] to-[#08080A]',
      captions: ['SILENT', 'TORQUE', '14 CITIES', 'VAYU EV'],
      accentColor: '#4F7CFF',
    },
  ] as VerticalEditReel[],

  designPosts: [
    {
      id: 'd1',
      brand: 'Zest Soda',
      handle: '@drinkzest',
      title: 'Flash Drop Carousel',
      captionLine: 'Loud citrus energy built for quick-commerce thumbs.',
      promoCode: 'BAWAAL20',
      bgClass: 'from-[#1F3A2E] via-[#182B22] to-[#0F1B16]',
      accentHex: '#FFB800',
      image: '/src/assets/images/work_beverage_drop_1798634553427.webp',
      likes: 1840,
    },
    {
      id: 'd2',
      brand: 'Kora Drop',
      handle: '@korastreet',
      title: 'Editorial Launch Poster',
      captionLine: 'Freshness you can feel — bold typography that stops every feed.',
      quote: '“Drop culture hits louder when every pixel has attitude.”',
      bgClass: 'from-[#3B1810] via-[#240E09] to-[#120705]',
      accentHex: '#FF4D1A',
      image: '/src/assets/images/work_streetwear_campaign_1798634553428.webp',
      likes: 3290,
    },
    {
      id: 'd3',
      brand: 'Vayu Mobility',
      handle: '@vayuelectric',
      title: 'Feature Breakdown Deck',
      captionLine: 'Clean social carousels that explain complex specs in 3 seconds.',
      bullets: ['Instant Torque', 'Zero Emissions', 'City Ready', 'Bold Build'],
      bgClass: 'from-[#172554] via-[#0F172A] to-[#090E1A]',
      accentHex: '#60A5FA',
      image: '/src/assets/images/work_ev_mobility_1798634554892.webp',
      likes: 2150,
    },
    {
      id: 'd4',
      brand: 'Soundwave Fest',
      handle: '@soundwave.live',
      title: 'Artist Lineup Card',
      captionLine: 'High-contrast festival identity made to flood Instagram Stories.',
      quote: '“Zero billboards bought. Every ticket sold out.”',
      bgClass: 'from-[#3B0A1E] via-[#1E0812] to-[#0C0408]',
      accentHex: '#FF3864',
      image: '/src/assets/images/work_music_festival_1798634554541.webp',
      likes: 4120,
    },
  ] as DesignFeedPost[],

  clientVideoTestimonials: [
    {
      id: 'cv1',
      name: 'Neha Patel',
      role: 'Co-founder',
      company: 'Kora Streetwear',
      initials: 'NP',
      durationSec: 42,
      image: '/src/assets/images/work_streetwear_campaign_1798634553428.webp',
      videoUrl: '',
      bgGradient: 'from-[#FF4D1A] via-[#9A3412] to-[#111115]',
      accentColor: '#FF4D1A',
      coBrand: 'Kora',
      captions: [
        'Hi, I’m Neha from Kora Streetwear.',
        'Other agencies pitched safe pastel grids.',
        'Bawaal shot our rooftop drop in 36 hours.',
        '4,800 pieces sold out in 46 minutes.',
      ],
    },
    {
      id: 'cv2',
      name: 'Rahul Verma',
      role: 'Growth Lead',
      company: 'Zest Craft Soda',
      initials: 'RV',
      durationSec: 38,
      image: '/src/assets/images/work_beverage_drop_1798634553427.webp',
      videoUrl: '',
      bgGradient: 'from-[#F59E0B] via-[#B45309] to-[#111115]',
      accentColor: '#F59E0B',
      coBrand: 'Zest',
      captions: [
        'We needed thumbnails that stop late-night scrolls.',
        'Their splash shoot blew up our q-commerce sales.',
        '+215% velocity lift in just ninety days.',
      ],
    },
    {
      id: 'cv3',
      name: 'Rohan Deshmukh',
      role: 'Head of Brand',
      company: 'Vayu Electric',
      initials: 'RD',
      durationSec: 45,
      image: '/src/assets/images/work_ev_mobility_1798634554892.webp',
      videoUrl: '',
      bgGradient: 'from-[#2563EB] via-[#1E3A8A] to-[#0A0F1F]',
      accentColor: '#3B82F6',
      coBrand: 'Vayu EV',
      captions: [
        'Hi, I’m Rohan from Vayu Electric.',
        'We wanted our EV launch to feel bold, not nerdy.',
        'Bawaal delivered film, identity & booking site.',
        'We hit 12,400 paid pre-orders in week one.',
      ],
    },
    {
      id: 'cv4',
      name: 'Meera Krishnan',
      role: 'VP Growth',
      company: 'Pehchan Pay',
      initials: 'MK',
      durationSec: 40,
      image: '/src/assets/images/studio_creative_team_1798634554957.webp',
      videoUrl: '',
      bgGradient: 'from-[#E03E10] via-[#7C2D12] to-[#111115]',
      accentColor: '#FF4D1A',
      coBrand: 'Pehchan',
      captions: [
        'Hi, I’m Meera Krishnan from Pehchan Pay.',
        'Their weekly hook-testing changed our curve.',
        'CAC dropped 44% across paid social in four months.',
        'Fast, sharp, zero agency fluff.',
      ],
    },
    {
      id: 'cv5',
      name: 'Aditi Sharma',
      role: 'Festival Producer',
      company: 'Soundwave Fest',
      initials: 'AS',
      durationSec: 36,
      image: '/src/assets/images/work_music_festival_1798634554541.webp',
      videoUrl: '',
      bgGradient: 'from-[#E11D48] via-[#881337] to-[#111115]',
      accentColor: '#F43F5E',
      coBrand: 'Soundwave',
      captions: [
        'We sold 32,000 tickets with zero billboards.',
        'Every artist hint became group-chat chaos.',
        'Best creative crew we’ve ever worked with.',
      ],
    },
    {
      id: 'cv6',
      name: 'Vikram Nair',
      role: 'Founder',
      company: 'Mitti Coffee Co.',
      initials: 'VN',
      durationSec: 34,
      image: '/src/assets/images/hero_showreel_poster_1798634554091.webp',
      videoUrl: '',
      bgGradient: 'from-[#D97706] via-[#78350F] to-[#111115]',
      accentColor: '#FFB800',
      coBrand: 'Mitti',
      captions: [
        'Our packaging finally owns the cafe shelf.',
        'Wholesale leads jumped 3.8x in 60 days.',
        'Loud design that still feels authentic.',
      ],
    },
    {
      id: 'cv7',
      name: 'Priya Menon',
      role: 'Marketing Head',
      company: 'Kaapi & Co',
      initials: 'PM',
      durationSec: 39,
      image: '/src/assets/images/work_beverage_drop_1798634553427.webp',
      videoUrl: '',
      bgGradient: 'from-[#4F46E5] via-[#312E81] to-[#111115]',
      accentColor: '#6366F1',
      coBrand: 'Kaapi',
      captions: [
        'Their reels team shoots fast and edits even faster.',
        'Every single drop beats our last benchmark.',
        'Hands down our favorite creative partner.',
      ],
    },
  ] as ClientVideoTestimonial[],

  storyMetrics: [
    {
      id: 'brands',
      value: 80,
      suffix: '+',
      label: 'Bold Brands Served',
      detail: 'High-impact digital launches crafted for challenger founders and D2C teams.',
    },
    {
      id: 'videos',
      value: 148,
      suffix: 'M+',
      label: 'Views Delivered Globally',
      detail: 'From flagship websites to viral reels and commercial cuts that earn real watch-time.',
    },
    {
      id: 'impact',
      value: 4.3,
      decimals: 1,
      suffix: 'x',
      label: 'Avg. Revenue Lift',
      detail: 'Performance-driven design and creative loops engineered to turn noise into sales.',
    },
  ] as StoryMetric[],

  contact: {
    email: 'hello@bawaalmedia.in',
    phone: '+91 22 4890 1120',
    responseWindow: 'We reply to every brief within 24 working hours.',
    projectTypes: [
      'Website & Web App',
      'Reels & Video Editing',
      'Branding & Design',
      'UGC & Paid Growth',
      'Full Launch Campaign',
    ],
    socials: [
      { label: 'Instagram', href: 'https://instagram.com' },
      { label: 'YouTube', href: 'https://youtube.com' },
      { label: 'LinkedIn', href: 'https://linkedin.com' },
      { label: 'X / Twitter', href: 'https://x.com' },
    ],
    footerServices: [
      'Web & App Development',
      'Branding & Graphic Design',
      'Video Editing & Production',
      'UGC & Social Media Content',
      'Digital Marketing Solutions',
    ],
    footerOther: [
      { label: 'Our Process', href: '#process' },
      { label: 'Recent Edits', href: '#edits' },
      { label: 'Recent Designs', href: '#designs' },
      { label: 'Our Story', href: '#story' },
      { label: 'Book a Discovery Call', href: '#contact' },
    ],
  },
};
