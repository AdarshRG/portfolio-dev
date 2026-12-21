import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  ExternalLink,
  Github,
  Sparkles,
  Layers,
  Info,
  CheckCircle2,
  Rocket,
  Check,
  Globe,
  MapPin,
  Cloud,
  ShieldCheck,
  Database,
  ArrowLeftRight,
  Lock,
  Cpu
} from 'lucide-react';
import { cn, getAssetPath } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';

export interface ProjectSection {
  title: string;
  items: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  image?: string;
  tags: string[];
  category: 'bigcommerce' | 'catalyst-nextjs' | 'fullstack-ai';
  status: 'Production Live' | 'Learning & Developing' | 'Full-Stack Project';
  region?: string;
  imagePosition?: string;
  isDeveloping?: boolean;
  featured?: boolean;
  liveLabel?: string;
  highlights?: string[];
  architectureSections?: ProjectSection[];
  links: {
    github: string;
    live: string;
  };
}

const IntegrationPreview = ({ compact = false }: { compact?: boolean }) => (
  <div className={`w-full h-full bg-gradient-to-br from-slate-950 via-indigo-950 to-purple-950 text-white flex flex-col justify-center relative overflow-hidden ${compact ? 'px-3 pt-12 pb-14' : 'p-6'}`}>
    {/* Subtle grid pattern */}
    <div
      className="absolute inset-0 opacity-20 pointer-events-none"
      style={{
        backgroundImage:
          'linear-gradient(to right, rgba(148,163,184,0.2) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.2) 1px, transparent 1px)',
        backgroundSize: '24px 24px',
      }}
    />
    <div className="absolute -top-10 -right-10 w-36 h-36 bg-purple-500/25 rounded-full blur-2xl pointer-events-none" />
    <div className="absolute -bottom-10 -left-10 w-36 h-36 bg-cyan-500/20 rounded-full blur-2xl pointer-events-none" />

    <div className={`relative z-10 flex flex-col ${compact ? 'gap-2' : 'gap-4'}`}>
      {/* Flow Row */}
      <div className="grid grid-cols-3 items-center gap-2 text-center">
        <div className="rounded-lg bg-white/10 border border-white/15 backdrop-blur-sm px-2 py-2">
          <Globe className={`${compact ? 'w-3.5 h-3.5' : 'w-4 h-4'} mx-auto text-sky-300 mb-1`} />
          <div className={`${compact ? 'text-[9px]' : 'text-[11px]'} font-semibold leading-tight`}>/account.php</div>
          <div className={`${compact ? 'text-[8px]' : 'text-[10px]'} text-slate-300`}>iframe + Script Mgr</div>
        </div>

        <div className="rounded-lg bg-purple-500/25 border border-purple-400/40 backdrop-blur-sm px-2 py-2 shadow-lg">
          <ShieldCheck className={`${compact ? 'w-3.5 h-3.5' : 'w-4 h-4'} mx-auto text-emerald-300 mb-1`} />
          <div className={`${compact ? 'text-[9px]' : 'text-[11px]'} font-semibold leading-tight`}>Vercel App</div>
          <div className={`${compact ? 'text-[8px]' : 'text-[10px]'} text-purple-200`}>JWT + AES-256-GCM</div>
        </div>

        <div className="rounded-lg bg-white/10 border border-white/15 backdrop-blur-sm px-2 py-2">
          <Database className={`${compact ? 'w-3.5 h-3.5' : 'w-4 h-4'} mx-auto text-amber-300 mb-1`} />
          <div className={`${compact ? 'text-[9px]' : 'text-[11px]'} font-semibold leading-tight`}>PostgreSQL</div>
          <div className={`${compact ? 'text-[8px]' : 'text-[10px]'} text-slate-300`}>Idempotency Ledger</div>
        </div>
      </div>

      {/* Connected Providers Row */}
      <div className="flex items-center justify-center gap-1.5 flex-wrap">
        <span className={`inline-flex items-center gap-1 rounded-full bg-slate-900/80 border border-slate-700/80 text-slate-200 ${compact ? 'px-2 py-0.5 text-[8.5px]' : 'px-2.5 py-1 text-[10px]'} font-medium`}>
          <ArrowLeftRight className="w-2.5 h-2.5 text-purple-400" /> Yotpo Loyalty
        </span>
        <span className={`inline-flex items-center gap-1 rounded-full bg-slate-900/80 border border-slate-700/80 text-slate-200 ${compact ? 'px-2 py-0.5 text-[8.5px]' : 'px-2.5 py-1 text-[10px]'} font-medium`}>
          <Cpu className="w-2.5 h-2.5 text-cyan-400" /> BC Store Credit v3
        </span>
        <span className={`inline-flex items-center gap-1 rounded-full bg-slate-900/80 border border-slate-700/80 text-slate-200 ${compact ? 'px-2 py-0.5 text-[8.5px]' : 'px-2.5 py-1 text-[10px]'} font-medium`}>
          <Lock className="w-2.5 h-2.5 text-emerald-400" /> Rebillia Credits
        </span>
      </div>
    </div>
  </div>
);

const projectsData: ProjectItem[] = [
  // 0. Multi-Tenant BigCommerce × Yotpo Loyalty & Credit Integration - FLAGSHIP APP
  {
    id: 'bigcommerce-yotpo-credit-app',
    title: 'Rewards Connector — BigCommerce × Yotpo Loyalty',
    description: 'Multi-tenant e-commerce integration connecting Yotpo Loyalty, BigCommerce Store Credit, and Rebillia with a live point-to-dollar ($) redemption UI embedded in /account.php (zero Stencil theme edits).',
    longDescription: 'Built and deployed a production multi-tenant e-commerce integration enabling BigCommerce merchants to securely connect Yotpo Loyalty, BigCommerce Store Credit, and Rebillia accounts. Renders a live point-to-dollar ($) redemption experience directly inside the storefront /account.php page via an app-hosted iframe (postMessage + Script Manager), requiring zero Stencil theme edits.',
    image: '/portfolio-dev/rewards-connector.jpg',
    imagePosition: 'object-top',
    tags: ['BigCommerce', 'Yotpo Loyalty', 'Rebillia', 'Supabase Auth', 'PostgreSQL', 'AES-256-GCM', 'JWT', 'Vercel'],
    category: 'bigcommerce',
    status: 'Production Live',
    region: '🔐 Multi-Tenant SaaS',
    featured: true,
    liveLabel: 'Visit Live App',
    highlights: [
      'Zero-theme-edit storefront embedding inside /account.php using an app-hosted iframe, postMessage bridge, and BigCommerce Script Manager',
      'Merchant auth via Supabase Auth with per-store API tokens encrypted at rest using AES-256-GCM',
      'Per-request storefront shopper verification via HMAC-signed BigCommerce Current Customer JWTs (iss, aud, exp, store_hash) and strict origin checks',
      'PostgreSQL-backed idempotent transfer state machine (Idempotency-Key) with pre-flight provider validation and Yotpo HTTP 423 retry handling',
      'Automated crediting across BigCommerce Customers v3 (store_credit_amounts) and Rebillia (charges_credits)',
      'Production-hardened with route-scoped CSP frame-ancestors, X-Frame-Options: DENY, HSTS, AbortSignal timeouts, responsive UI, and paginated transfer/points histories'
    ],
    architectureSections: [
      {
        title: 'Store & Customer Authentication',
        items: [
          'Merchant dashboard authentication powered by Supabase Auth',
          'Per-store provider API tokens encrypted at rest with AES-256-GCM',
          'Shopper verification per request via HMAC-signed BigCommerce Current Customer JWTs (validating iss, aud, exp, store_hash) + strict origin checks'
        ]
      },
      {
        title: 'Idempotent Transfer Engine',
        items: [
          'PostgreSQL-backed state machine keyed by Idempotency-Key to prevent duplicate redemptions',
          'Pre-flight provider validation before debiting loyalty points',
          'Automated Yotpo retry handling for HTTP 423 (Locked) responses',
          'Automated crediting to BigCommerce Customers v3 (store_credit_amounts) and Rebillia (charges_credits)'
        ]
      },
      {
        title: 'Production Security & Storefront UX',
        items: [
          'Route-scoped CSP frame-ancestors for iframe routes and X-Frame-Options: DENY elsewhere',
          'HSTS headers and AbortSignal timeouts on outbound provider API calls',
          'Responsive mobile/tablet redemption UI with paginated transfer and points histories'
        ]
      }
    ],
    links: {
      github: 'https://github.com/AdarshRG',
      live: 'https://toby-yotpo-api.vercel.app/'
    }
  },
  // 1. Let's Talk Flowers (Canada) - NEW CANADIAN CLIENT PROJECT
  {
    id: 'letstalkflowers',
    title: "Let's Talk Flowers (Canada)",
    description: "Canadian retail florist e-commerce storefront in Toronto built on BigCommerce Stencil with custom delivery schedulers and localized checkout.",
    longDescription: "Engineered and customized the BigCommerce Stencil storefront for Let's Talk Flowers, a premier Canadian floral boutique and gift delivery service in Toronto, Ontario. Implemented bespoke product collections, custom pickup and delivery date pickers, Canadian tax/currency configurations, and technical SEO for local search visibility. Collaborated directly with Canadian stakeholders managing cross-timezone communication.",
    image: '/portfolio-dev/Lets talk flowers.png',
    tags: ['BigCommerce', 'Stencil', 'JavaScript', 'Canada Client', 'Delivery Scheduler', 'SEO', 'Responsive UI'],
    category: 'bigcommerce',
    status: 'Production Live',
    region: '🇨🇦 Canada',
    highlights: [
      'Custom BigCommerce Stencil theme development for Canadian retail market',
      'Configured custom date & time pickers for local hand-delivery and in-store pickup',
      'Localized Canadian taxation (HST/GST), currency, and regional delivery radius',
      'Managed cross-timezone client collaboration with Toronto business owners',
      'Optimized Core Web Vitals and local technical SEO for floral gifting seasons'
    ],
    links: {
      github: 'https://github.com/AdarshRG',
      live: 'https://letstalkflowers.ca/'
    }
  },
  // 2. Nova E-Commerce (Course Project on Vercel) - NEW
  {
    id: 'nova-ecommerce',
    title: 'Nova E-Commerce (Vercel Coursework)',
    description: 'Modern full-stack e-commerce platform built during coursework and deployed on Vercel, exploring Next.js App Router, SSR, and dynamic catalog state.',
    longDescription: 'Next-generation modern e-commerce web application developed as part of our intensive coursework and deployed live on Vercel. Explores Next.js 14 App Router, Turbopack, React Server Components (RSC), responsive modern UI styling, shopping cart state management, and API routes. Built using modern AI-assisted workflows (vibe coding & rapid prototyping) to simulate cutting-edge e-commerce storefronts.',
    image: 'https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&w=1200&q=80',
    tags: ['Next.js 14+', 'Vercel Deployment', 'Turbopack', 'React', 'TypeScript', 'Tailwind CSS', 'Headless Commerce'],
    category: 'catalyst-nextjs',
    status: 'Learning & Developing',
    region: '☁️ Vercel Cloud',
    isDeveloping: true,
    highlights: [
      'Production deployment on Vercel utilizing Turbopack build engine',
      'Server-Side Rendering (SSR) & React Server Components for fast page loads',
      'Interactive shopping cart drawer and dynamic product filtering',
      'Built with AI-augmented workflows (vibe coding & prompt engineering)',
      'Clean modern responsive UI designed with Tailwind CSS'
    ],
    links: {
      github: 'https://github.com/AdarshRG',
      live: 'https://nova-ecommerce-pofqlbegt-projects-9356.vercel.app/'
    }
  },
  // 3. Tobys Estate Australia (Existing)
  {
    id: 'tobys-estate',
    title: 'Tobys Estate Australia',
    description: 'I recently developed an e-commerce platform for a leading coffee brand in Australia using the BigCommerce Stencil framework.',
    longDescription: 'Developed an e-commerce platform for a leading specialty coffee brand in Australia using the BigCommerce Stencil framework. Features custom product selectors, subscription workflows, GraphQL integration for dynamic catalog queries, and technical SEO optimizations.',
    image: '/portfolio-dev/toby.png',
    tags: ['BigCommerce', 'Stencil', 'JavaScript', 'Australia Client', 'SEO', 'GraphQl', 'Responsive Design'],
    category: 'bigcommerce',
    status: 'Production Live',
    region: '🇦🇺 Australia',
    highlights: [
      'Engineered custom BigCommerce Stencil storefront components',
      'Optimized product configuration and subscription options',
      'Implemented Storefront GraphQL queries for seamless browsing',
      'Enhanced Core Web Vitals and site structure for SEO'
    ],
    links: {
      github: 'https://github.com/AdarshRG',
      live: 'https://www.tobysestate.com.au/'
    }
  },
  // 4. Toolmart Australia (Existing)
  {
    id: 'toolmart',
    title: 'Toolmart Australia',
    description: 'E-commerce platform for Tools and other mechanical parts using BigCommerce Stencil framework.',
    longDescription: 'High-volume e-commerce storefront for industrial tools and mechanical supplies built on BigCommerce. Engineered for large catalog navigation, instant search filtering, and cross-browser stability.',
    image: '/portfolio-dev/Toolmart.png',
    tags: ['BigCommerce', 'JavaScript', 'Stencil', 'Australia Client', 'SEO', 'GraphQl', 'High Volume'],
    category: 'bigcommerce',
    status: 'Production Live',
    region: '🇦🇺 Australia',
    highlights: [
      'Architected high-density catalog navigation for thousands of SKUs',
      'Integrated GraphQL queries to speed up category filtering',
      'Customized checkout and cart flow optimizations',
      'Maintained 100% cross-browser compatibility across mobile and desktop'
    ],
    links: {
      github: 'https://github.com/AdarshRG',
      live: 'https://www.toolmart.com.au/'
    }
  },
  // 5. Medcart (Existing)
  {
    id: 'medcart',
    title: 'Medcart',
    description: 'E-commerce platform for medical supplies using BigCommerce Stencil framework.',
    longDescription: 'Comprehensive medical equipment and healthcare marketplace developed with BigCommerce Stencil, designed for intuitive product categorisation, high trust, accessibility, and frictionless purchasing.',
    image: '/portfolio-dev/medcart.png',
    tags: ['BigCommerce', 'JavaScript', 'Stencil', 'Australia Client', 'SEO', 'Healthcare'],
    category: 'bigcommerce',
    status: 'Production Live',
    region: '🇦🇺 Australia',
    highlights: [
      'Tailored UI components catering to medical and hospital buyers',
      'Optimized page load speed and asset loading',
      'Custom Handlebars helpers for specialized product badges and inventory data'
    ],
    links: {
      github: 'https://github.com/AdarshRG',
      live: 'https://medcart.com.au/'
    }
  },
  // 6. BarkControl (Existing)
  {
    id: 'barkcontrol',
    title: 'BarkControl',
    description: 'Pet products e-commerce site with enhanced user experience and functionality.',
    longDescription: 'Pet supplies and behavioral equipment e-commerce storefront on BigCommerce. Focused on clean mobile-first responsive layout, customer-guided product selector, and checkout usability.',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158',
    tags: ['BigCommerce', 'CSS', 'JavaScript', 'Australia Client', 'Responsive Design'],
    category: 'bigcommerce',
    status: 'Production Live',
    region: '🇦🇺 Australia',
    highlights: [
      'Mobile-first responsive redesign of core template components',
      'Enhanced product filtering and intuitive navigation',
      'Reduced checkout friction for higher conversion rate'
    ],
    links: {
      github: 'https://github.com/AdarshRG',
      live: 'https://www.barkcontrol.com.au/'
    }
  },
  // 7. Equivont (Existing)
  {
    id: 'equivont',
    title: 'Equivont',
    description: 'E-commerce platform with optimized checkout flow and improved site performance.',
    longDescription: 'Equestrian lifestyle and horse supplies commerce platform with optimized checkout flow, performance enhancements, and custom front-end styling.',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085',
    tags: ['BigCommerce', 'Front-end', 'USA Client', 'Optimization', 'Performance'],
    category: 'bigcommerce',
    status: 'Production Live',
    region: '🇺🇸 USA',
    highlights: [
      'Checkout flow optimization to lower cart abandonment',
      'Performance audits and asset optimization for speed',
      'Responsive design improvements across varied device viewports'
    ],
    links: {
      github: 'https://github.com/AdarshRG',
      live: 'https://www.equivont.com/'
    }
  },
  // 8. Banking Application (Existing)
  {
    id: 'banking-app',
    title: 'Banking Application',
    description: 'Full-stack banking application built with MongoDB and Express.',
    longDescription: 'Full-stack banking web application developed during MEARN training. Features customer account management, secure transaction simulation, Express RESTful endpoints, and MongoDB data modeling.',
    image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6',
    tags: ['MongoDB', 'Express', 'Node.js', 'JavaScript', 'React'],
    category: 'fullstack-ai',
    status: 'Full-Stack Project',
    region: '💻 Full-Stack',
    highlights: [
      'Built with Node.js, Express, React, and MongoDB',
      'REST API endpoints for transaction history and user balance',
      'Form validation and secure database operations'
    ],
    links: {
      github: 'https://github.com/AdarshRG',
      live: '#'
    }
  },
  // 9. BigCommerce Catalyst Headless Storefront (Course Project)
  {
    id: 'catalyst-headless',
    title: 'BigCommerce Catalyst Headless Storefront',
    description: 'Modern headless commerce prototype built during coursework using BigCommerce Catalyst and Next.js 14 App Router.',
    longDescription: 'Next-generation headless commerce prototype built during specialized coursework on BigCommerce Catalyst. Powered by Next.js 14 App Router, React Server Components (RSC), and BigCommerce GraphQL Storefront API for sub-second page transitions and modular front-end architecture.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
    tags: ['BigCommerce Catalyst', 'Next.js', 'GraphQL API', 'TypeScript', 'Tailwind CSS', 'Headless Commerce'],
    category: 'catalyst-nextjs',
    status: 'Learning & Developing',
    region: '🚀 Headless Coursework',
    isDeveloping: true,
    highlights: [
      'Hands-on coursework exploration of BigCommerce Catalyst CLI & architecture',
      'Decoupled Next.js 14 App Router with React Server Components',
      'Integration with BigCommerce GraphQL Storefront API',
      'Exploring next-gen headless advantages over monolithic Stencil'
    ],
    links: {
      github: 'https://github.com/AdarshRG',
      live: 'https://github.com/AdarshRG'
    }
  },
  // 10. AI-Powered Commerce Assistant (Course Project)
  {
    id: 'ai-commerce-assistant',
    title: 'AI-Powered Commerce Assistant',
    description: 'AI-assisted product recommendation and smart conversational shopping prototype exploring LLM integrations.',
    longDescription: 'Exploratory e-commerce tool built during AI coursework. Investigates prompt engineering, LLM API integration, and natural language customer query understanding to assist shoppers in finding specialized products.',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80',
    tags: ['AI / LLM', 'Prompt Engineering', 'Next.js', 'React', 'TypeScript'],
    category: 'fullstack-ai',
    status: 'Learning & Developing',
    region: '⚡ AI Experiment',
    isDeveloping: true,
    highlights: [
      'Applied prompt engineering techniques to structure catalog queries',
      'Integrated LLM endpoints to interpret natural language shopping intent',
      'Interactive chat UI component built with React and Tailwind CSS'
    ],
    links: {
      github: 'https://github.com/AdarshRG',
      live: 'https://github.com/AdarshRG'
    }
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { y: 30, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: 'spring' as const,
      stiffness: 100,
    },
  },
};

type FilterCategory = 'all' | 'bigcommerce' | 'catalyst-nextjs' | 'fullstack-ai';

export const Projects = () => {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [modalPreviewMode, setModalPreviewMode] = useState<'screenshot' | 'architecture'>('screenshot');

  const filteredProjects = projectsData.filter((project) => {
    if (activeFilter === 'all') return true;
    return project.category === activeFilter;
  });

  const bigcommerceCount = projectsData.filter((p) => p.category === 'bigcommerce').length;
  const catalystNextjsCount = projectsData.filter((p) => p.category === 'catalyst-nextjs').length;
  const fullstackAiCount = projectsData.filter((p) => p.category === 'fullstack-ai').length;

  return (
    <section id="projects" className="section-padding bg-slate-50 relative overflow-hidden">
      {/* Decorative gradient blur */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Heading */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={itemVariants}
          className="text-center mb-10"
        >
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-portfolio-accent/10 text-portfolio-accent text-xs font-semibold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>International Portfolio & Coursework</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight mb-3">
            Featured Projects
          </h2>
          <div className="w-20 h-1 bg-portfolio-accent mx-auto rounded-full mb-4"></div>
          <p className="text-gray-600 max-w-2xl mx-auto text-base">
            Live enterprise BigCommerce storefronts for international clients across <strong>Canada, Australia, and the US</strong>, alongside modern coursework deployments on <strong>Vercel (Nova E-Commerce)</strong> and headless prototypes.
          </p>

          {/* Global Client Region Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 mt-5">
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-red-50 border border-red-200 text-red-700 text-xs font-semibold">
              🇨🇦 Canada (Let's Talk Flowers)
            </span>
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold">
              🇦🇺 Australia (Tobys Estate, Toolmart, Medcart, BarkControl)
            </span>
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-semibold">
              🇺🇸 USA (Equivont)
            </span>
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-purple-50 border border-purple-200 text-purple-700 text-xs font-semibold">
              ☁️ Cloud / Vercel (Nova E-Commerce)
            </span>
          </div>
        </motion.div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          <Button
            variant={activeFilter === 'all' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setActiveFilter('all')}
            className={`rounded-full text-xs font-semibold transition-all ${activeFilter === 'all'
              ? 'bg-portfolio-accent hover:bg-portfolio-primary text-white shadow-md'
              : 'bg-white hover:bg-gray-100 text-gray-700 border-gray-200'
              }`}
          >
            All Projects ({projectsData.length})
          </Button>

          <Button
            variant={activeFilter === 'bigcommerce' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setActiveFilter('bigcommerce')}
            className={`rounded-full text-xs font-semibold transition-all ${activeFilter === 'bigcommerce'
              ? 'bg-portfolio-accent hover:bg-portfolio-primary text-white shadow-md'
              : 'bg-white hover:bg-gray-100 text-gray-700 border-gray-200'
              }`}
          >
            ★ BigCommerce Production ({bigcommerceCount})
          </Button>

          <Button
            variant={activeFilter === 'catalyst-nextjs' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setActiveFilter('catalyst-nextjs')}
            className={`rounded-full text-xs font-semibold transition-all ${activeFilter === 'catalyst-nextjs'
              ? 'bg-portfolio-accent hover:bg-portfolio-primary text-white shadow-md'
              : 'bg-white hover:bg-gray-100 text-gray-700 border-gray-200'
              }`}
          >
            🌱 Next.js & Vercel (Nova) ({catalystNextjsCount})
          </Button>

          <Button
            variant={activeFilter === 'fullstack-ai' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setActiveFilter('fullstack-ai')}
            className={`rounded-full text-xs font-semibold transition-all ${activeFilter === 'fullstack-ai'
              ? 'bg-portfolio-accent hover:bg-portfolio-primary text-white shadow-md'
              : 'bg-white hover:bg-gray-100 text-gray-700 border-gray-200'
              }`}
          >
            AI & Full-Stack ({fullstackAiCount})
          </Button>
        </div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence>
            {filteredProjects.map((project) => {
              const isDeveloping = project.status === 'Learning & Developing';
              const isLive = project.status === 'Production Live';

              return (
                <motion.div
                  layout
                  key={project.id}
                  variants={itemVariants}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className={`bg-white rounded-2xl overflow-hidden shadow-sm border hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col group ${project.featured ? 'border-portfolio-accent/50 ring-1 ring-portfolio-accent/20' : 'border-gray-200/90'
                    }`}
                >
                  {/* Project Image / Architecture Preview & Overlay Status */}
                  <div className="relative h-56 overflow-hidden bg-gray-100">
                    {project.image ? (
                      <img
                        src={getAssetPath(project.image)}
                        alt={project.title}
                        className={`w-full h-full object-cover ${project.imagePosition || 'object-center'} transition-transform duration-500 group-hover:scale-105`}
                        loading="lazy"
                      />
                    ) : (
                      <IntegrationPreview compact />
                    )}

                    {/* Gradient Overlay */}
                    <div className={`absolute inset-0 ${project.image ? 'bg-gradient-to-t from-gray-950/85 via-transparent to-black/25' : 'bg-gradient-to-t from-slate-950/90 via-transparent to-transparent'}`} />

                    {/* Top Status & Region Badge */}
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span
                          className={`text-[11px] font-semibold px-2.5 py-1 rounded-full backdrop-blur-md shadow-sm border flex items-center gap-1.5 ${isLive
                            ? 'bg-emerald-950/80 text-emerald-300 border-emerald-500/40'
                            : isDeveloping
                              ? 'bg-purple-950/80 text-purple-200 border-purple-500/40'
                              : 'bg-blue-950/80 text-blue-200 border-blue-500/40'
                            }`}
                        >
                          {isLive && <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />}
                          {isDeveloping && <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />}
                          {project.status}
                        </span>

                        {project.featured && (
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-400/90 text-slate-950 shadow-sm">
                            ★ Featured
                          </span>
                        )}

                        {project.region && (
                          <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-black/60 text-white backdrop-blur-md border border-white/20">
                            {project.region}
                          </span>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          setModalPreviewMode('screenshot');
                          setSelectedProject(project);
                        }}
                        className="p-1.5 rounded-full bg-black/50 hover:bg-black/80 text-white backdrop-blur-md transition-colors shrink-0"
                        title="View Project Details"
                        aria-label="View project details"
                      >
                        <Info size={16} />
                      </button>
                    </div>

                    {/* Title in Image Footer */}
                    <div className="absolute bottom-3 left-4 right-4">
                      <h3 className="text-lg font-bold text-white tracking-tight drop-shadow-sm">
                        {project.title}
                      </h3>
                    </div>
                  </div>

                  {/* Card Content Body */}
                  <div className="p-5 flex-grow flex flex-col justify-between">
                    <div>
                      <p className="text-gray-600 text-xs md:text-sm mb-3 leading-relaxed line-clamp-3">
                        {project.description}
                      </p>

                      {project.featured && project.links.live && project.links.live !== '#' && (
                        <a
                          href={project.links.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[11px] font-medium text-portfolio-accent hover:underline mb-3 break-all"
                        >
                          <ExternalLink size={11} className="shrink-0" />
                          <span>{project.links.live}</span>
                        </a>
                      )}

                      {/* Tech Tags */}
                      <div className="flex flex-wrap gap-1.5 mb-5">
                        {project.tags.map((tag, i) => (
                          <span
                            key={i}
                            className="bg-slate-100 text-slate-700 px-2.5 py-0.5 rounded-md text-[11px] font-medium border border-slate-200/60"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Card Actions Footer */}
                    <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => {
                          setModalPreviewMode('screenshot');
                          setSelectedProject(project);
                        }}
                        className="text-xs font-semibold text-portfolio-accent hover:text-portfolio-primary transition-colors flex items-center gap-1"
                      >
                        <span>Case Details</span>
                        <ArrowRight size={14} />
                      </button>

                      <div className="flex items-center gap-3">
                        <a
                          href={project.links.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center text-xs font-medium text-gray-600 hover:text-portfolio-accent transition-colors gap-1"
                          title="View Code on GitHub"
                        >
                          <Github size={15} />
                          <span>Code</span>
                        </a>

                        {project.links.live && project.links.live !== '#' && (
                          <a
                            href={project.links.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center text-xs font-medium text-gray-900 hover:text-portfolio-accent transition-colors gap-1 bg-gray-100 hover:bg-portfolio-accent/10 px-2.5 py-1 rounded-md"
                            title={project.liveLabel || 'Visit Live Store'}
                          >
                            <span>Live</span>
                            <ExternalLink size={13} />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* GitHub More Projects CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-14"
        >
          <a
            href="https://github.com/AdarshRG"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-6 py-3 bg-portfolio-accent text-white rounded-xl font-medium hover:bg-portfolio-primary transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5 gap-2"
          >
            <Github size={18} />
            <span>Explore More on GitHub</span>
            <ExternalLink size={15} />
          </a>
        </motion.div>
      </div>

      {/* Project Details Modal */}
      <Dialog open={!!selectedProject} onOpenChange={(open) => !open && setSelectedProject(null)}>
        {selectedProject && (
          <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto p-6 bg-white text-gray-900 border-gray-200">
            <DialogHeader className="text-left border-b pb-4">
              <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                <span
                  className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${selectedProject.status === 'Production Live'
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                    : 'bg-purple-50 text-purple-700 border-purple-200'
                    }`}
                >
                  {selectedProject.status}
                </span>

                {selectedProject.region && (
                  <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-gray-100 text-gray-800 border border-gray-200">
                    {selectedProject.region}
                  </span>
                )}

                {selectedProject.isDeveloping && (
                  <span className="text-[11px] font-medium text-purple-600 bg-purple-50 px-2 py-0.5 rounded-full">
                    Coursework & Learning Project
                  </span>
                )}
              </div>
              <DialogTitle className="text-2xl font-extrabold text-gray-900">
                {selectedProject.title}
              </DialogTitle>
              <DialogDescription className="text-xs text-gray-500">
                Category: {selectedProject.category.toUpperCase().replace('-', ' ')}
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-5 pt-3">
              {/* Modal Image or Architecture Diagram (with toggle when both exist) */}
              {selectedProject.image && selectedProject.architectureSections && (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setModalPreviewMode('screenshot')}
                    className={`px-3 py-1 rounded-full text-xs font-semibold border transition-colors ${
                      modalPreviewMode === 'screenshot'
                        ? 'bg-portfolio-accent text-white border-portfolio-accent'
                        : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'
                    }`}
                  >
                    App Screenshot
                  </button>
                  <button
                    type="button"
                    onClick={() => setModalPreviewMode('architecture')}
                    className={`px-3 py-1 rounded-full text-xs font-semibold border transition-colors ${
                      modalPreviewMode === 'architecture'
                        ? 'bg-portfolio-accent text-white border-portfolio-accent'
                        : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'
                    }`}
                  >
                    Architecture Flow
                  </button>
                </div>
              )}

              <div className="rounded-xl overflow-hidden h-64 bg-slate-50 border border-gray-200">
                {selectedProject.image && (!selectedProject.architectureSections || modalPreviewMode === 'screenshot') ? (
                  <img
                    src={getAssetPath(selectedProject.image)}
                    alt={selectedProject.title}
                    className={`w-full h-full ${selectedProject.architectureSections ? 'object-contain bg-slate-50' : 'object-cover'}`}
                  />
                ) : (
                  <IntegrationPreview />
                )}
              </div>

              {/* Detailed Narrative */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-1.5">
                  Project Overview
                </h4>
                <p className="text-sm text-gray-700 leading-relaxed">
                  {selectedProject.longDescription || selectedProject.description}
                </p>
              </div>

              {/* Architecture Breakdown (for deep technical projects) */}
              {selectedProject.architectureSections && (
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">
                    Architecture & Security Breakdown
                  </h4>
                  <div className="grid gap-3">
                    {selectedProject.architectureSections.map((section, sIdx) => (
                      <div key={sIdx} className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                        <h5 className="text-xs font-bold text-slate-900 mb-1.5 flex items-center gap-1.5">
                          <ShieldCheck className="w-3.5 h-3.5 text-portfolio-accent shrink-0" />
                          {section.title}
                        </h5>
                        <ul className="space-y-1 text-xs text-slate-700 list-disc list-inside">
                          {section.items.map((item, iIdx) => (
                            <li key={iIdx}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Key Highlights */}
              {selectedProject.highlights && (
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">
                    Key Highlights & Technical Deliverables
                  </h4>
                  <ul className="space-y-1.5">
                    {selectedProject.highlights.map((highlight, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs md:text-sm text-gray-700">
                        <CheckCircle2 className="w-4 h-4 text-portfolio-accent shrink-0 mt-0.5" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Technologies */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">
                  Technologies Used
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {selectedProject.tags.map((tag, i) => (
                    <Badge key={i} variant="secondary" className="bg-gray-100 text-gray-800 text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t flex flex-wrap items-center justify-between gap-3">
                <a
                  href={selectedProject.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-lg border border-gray-300 text-gray-800 text-xs font-semibold hover:bg-gray-50 flex items-center gap-1.5 transition-colors"
                >
                  <Github size={15} />
                  <span>View Repository</span>
                </a>

                {selectedProject.links.live && selectedProject.links.live !== '#' && (
                  <a
                    href={selectedProject.links.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2 rounded-lg bg-portfolio-accent hover:bg-portfolio-primary text-white text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-sm"
                  >
                    <span>{selectedProject.liveLabel || 'Visit Live Store'}</span>
                    <ExternalLink size={14} />
                  </a>
                )}
              </div>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </section>
  );
};

export default Projects;
