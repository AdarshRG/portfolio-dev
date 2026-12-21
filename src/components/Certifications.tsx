import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Award,
  Sparkles,
  ZoomIn,
  ShieldCheck,
  BookOpen,
  Calendar,
  Copy,
  Check,
  BadgeCheck,
  ExternalLink,
} from 'lucide-react';
import { toast } from 'sonner';
import { getAssetPath } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

interface CertItem {
  id: string;
  title: string;
  issuer: string;
  image?: string;
  imageFit?: 'cover' | 'contain';
  pdfUrl?: string;
  description: string;
  skills: string[];
  isPrimary?: boolean;
}

interface AiCertItem {
  id: string;
  title: string;
  issuer: 'Anthropic' | 'OpenAI' | 'Microsoft';
  issuedDate: string;
  credentialId?: string;
  image?: string;
  description: string;
  skills: string[];
}

const certificationsData: CertItem[] = [
  {
    id: 'bigcommerce-cert',
    title: 'Full Stack B-commerce Developer',
    issuer: 'BigCommerce Accredited Certification',
    image: '/Portfolio2025/Bigdev.jpg',
    description:
      'Certified as a Full Stack B-commerce Developer, demonstrating proficiency in building and deploying end-to-end e-commerce solutions. This certification covers both front-end and back-end technologies, including modern JavaScript frameworks, server-side logic, database management, and API integration.',
    skills: [
      'BigCommerce Stencil',
      'Handlebars.js',
      'Storefront GraphQL API',
      'Checkout API',
      'Theme Architecture',
      'Technical SEO',
    ],
    isPrimary: true,
  },
  {
    id: 'mern-cert',
    title: 'MERN Stack Crash Course',
    issuer: 'Luminar Technolab',
    image: '/Portfolio2025/mern.png',
    description:
      'Completed a comprehensive crash course on the MERN stack, covering MongoDB, Express.js, React, and Node.js. This course provided hands-on experience in building full-stack web applications, from creating RESTful APIs to developing dynamic user interfaces.',
    skills: [
      'MongoDB',
      'Express.js',
      'React.js',
      'Node.js',
      'RESTful API Design',
      'State Management',
    ],
    isPrimary: false,
  },
  {
    id: 'one-million-prompters',
    title: 'One Million Prompters — Certificate of Completion',
    issuer: 'Dubai Future Foundation • Dubai Centre for Artificial Intelligence',
    image: '/Portfolio2025/one-million-prompters.jpg',
    imageFit: 'contain',
    pdfUrl: '/Portfolio2025/one-million-prompters.pdf',
    description:
      'Completed the One Million Prompters initiative launched by His Highness Sheikh Hamdan bin Mohammed bin Rashid Al Maktoum, Crown Prince of Dubai. Focused on developing practical prompt engineering skills for AI systems in alignment with the Dubai Universal Blueprint for Artificial Intelligence.',
    skills: [
      'Prompt Engineering',
      'AI Systems',
      'Structured Prompting',
      'Generative AI',
      'Future-Ready AI Workforce',
    ],
    isPrimary: false,
  },
];

const aiCertificationsData: AiCertItem[] = [
  {
    id: 'anthropic-claude-code',
    title: 'Claude Academy: Claude Code in action',
    issuer: 'Anthropic',
    issuedDate: 'Issued Dec 2026',
    credentialId: '18c789f6893c56db76fcea96d6e48704',
    description:
      'Hands-on training on using Claude Code to navigate codebases, plan and implement changes, automate repetitive development tasks, and ship faster with AI-assisted engineering workflows.',
    skills: ['Claude Code', 'AI-Assisted Coding', 'Agentic Workflows', 'Prompting'],
  },
  {
    id: 'openai-agents-workflows',
    title: 'Agents and Workflows',
    issuer: 'OpenAI',
    issuedDate: 'Issued Dec 2026',
    description:
      'Structured learning on designing multi-step AI agent workflows, tool calling patterns, and practical orchestration techniques for building reliable AI-powered features.',
    skills: ['AI Agents', 'Workflow Orchestration', 'Tool Use', 'LLM Patterns'],
  },
  {
    id: 'anthropic-ai-fluency',
    title: 'Claude Academy: AI Fluency: Framework and foundations',
    issuer: 'Anthropic',
    issuedDate: 'Issued Dec 2026',
    credentialId: '13ca34dbb0916011adb0a43e90c7304c',
    description:
      'Core framework for collaborating effectively, responsibly, and critically with AI systems across software development, research, and problem-solving workflows.',
    skills: ['AI Fluency', 'Responsible AI', 'Collaboration Framework', 'Evaluation'],
  },
  {
    id: 'microsoft-foundry-chat-app',
    title: 'Develop a generative AI chat app with Microsoft Foundry',
    issuer: 'Microsoft',
    issuedDate: 'Issued Nov 2026',
    description:
      'Applied module covering the development and configuration of a generative AI chat application using Microsoft Foundry, connecting models to responsive app interfaces.',
    skills: ['Microsoft Foundry', 'Generative AI', 'Chat Applications', 'Cloud AI'],
  },
];

const issuerTheme: Record<
  AiCertItem['issuer'],
  {
    accentBar: string;
    iconBg: string;
    badgeClass: string;
    tagClass: string;
    logo: JSX.Element;
  }
> = {
  Anthropic: {
    accentBar: 'from-[#D97757] via-[#E5987E] to-[#C25E3E]',
    iconBg: 'bg-[#D97757]/10 border-[#D97757]/25 text-[#B85636]',
    badgeClass: 'bg-[#D97757]/10 text-[#B85636] border-[#D97757]/25',
    tagClass: 'bg-orange-50 text-[#9A472C] border-orange-200/70',
    logo: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="currentColor" aria-hidden="true">
        <path d="M13.827 3.52h3.603L24 20.48h-3.603l-6.57-16.96zm-7.258 0h3.767L16.906 20.48h-3.674l-1.343-3.461H5.017l-1.344 3.46H0L6.57 3.522zm1.04 5.26l-2.345 6.027h4.69L7.61 8.78z" />
      </svg>
    ),
  },
  OpenAI: {
    accentBar: 'from-emerald-600 via-teal-500 to-emerald-700',
    iconBg: 'bg-emerald-500/10 border-emerald-500/25 text-emerald-700',
    badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    tagClass: 'bg-emerald-50/70 text-emerald-800 border-emerald-200/70',
    logo: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 2.5l4.2 2.4v4.8L12 12.1 7.8 9.7V4.9L12 2.5z" />
        <path d="M16.2 4.9l4.2 2.4v4.8l-4.2 2.4" />
        <path d="M20.4 12.1v4.8l-4.2 2.4-4.2-2.4" />
        <path d="M12 16.9l-4.2 2.4-4.2-2.4v-4.8" />
        <path d="M3.6 12.1V7.3l4.2-2.4" />
        <path d="M12 12.1v4.8" />
        <path d="M7.8 9.7l-4.2 2.4" />
        <path d="M16.2 9.7l4.2 2.4" />
      </svg>
    ),
  },
  Microsoft: {
    accentBar: 'from-[#0078D4] via-[#2B88D8] to-[#50E6FF]',
    iconBg: 'bg-sky-500/10 border-sky-500/25 text-sky-700',
    badgeClass: 'bg-sky-50 text-sky-700 border-sky-200',
    tagClass: 'bg-sky-50/70 text-sky-800 border-sky-200/70',
    logo: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" aria-hidden="true">
        <rect x="2" y="2" width="9.2" height="9.2" rx="1" fill="#F25022" />
        <rect x="12.8" y="2" width="9.2" height="9.2" rx="1" fill="#7FBA00" />
        <rect x="2" y="12.8" width="9.2" height="9.2" rx="1" fill="#00A4EF" />
        <rect x="12.8" y="12.8" width="9.2" height="9.2" rx="1" fill="#FFB900" />
      </svg>
    ),
  },
};

const Certifications = () => {
  const [previewImage, setPreviewImage] = useState<{ url: string; title: string } | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopyCredentialId = (credentialId: string, title: string) => {
    navigator.clipboard.writeText(credentialId);
    setCopiedId(credentialId);
    toast.success('Credential ID copied!', {
      description: title,
    });
    setTimeout(() => {
      setCopiedId((prev) => (prev === credentialId ? null : prev));
    }, 2000);
  };

  return (
    <section id="certifications" className="section-padding bg-slate-50 relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-portfolio-accent/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-portfolio-accent/10 text-portfolio-accent text-xs font-semibold uppercase tracking-wider mb-3">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Verified Credentials</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight mb-3">
            Certifications & Coursework
          </h2>
          <div className="w-20 h-1 bg-portfolio-accent mx-auto rounded-full mb-4"></div>
          <p className="text-gray-600 max-w-2xl mx-auto text-base">
            Formal certifications and specialized training backing my e-commerce engineering, full-stack development, and growing AI skills.
          </p>
        </motion.div>

        {/* Core Certificate Cards */}
        <div className="max-w-4xl mx-auto space-y-8">
          {certificationsData.map((cert) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-200/90 hover:shadow-xl transition-all duration-300 relative group overflow-hidden"
            >
              {cert.isPrimary && (
                <div className="absolute top-0 right-0 bg-gradient-to-l from-portfolio-accent to-purple-600 text-white text-[11px] font-bold px-4 py-1 rounded-bl-xl shadow-sm flex items-center gap-1">
                  <Award size={13} />
                  <span>Primary Specialization</span>
                </div>
              )}

              <div className="grid md:grid-cols-12 gap-6 md:gap-8 items-center">
                {/* Certificate Image Preview */}
                {cert.image && (
                  <div
                    className="md:col-span-5 relative group/img cursor-pointer"
                    onClick={() => setPreviewImage({ url: cert.image!, title: cert.title })}
                  >
                    <div className="relative rounded-xl overflow-hidden border-2 border-portfolio-primary/20 shadow-md bg-gray-50 aspect-[4/3]">
                      <img
                        src={getAssetPath(cert.image)}
                        alt={cert.title}
                        className={`w-full h-full ${cert.imageFit === 'contain' ? 'object-contain bg-white p-1' : 'object-cover'} transition-transform duration-500 group-hover/img:scale-105`}
                        loading="lazy"
                      />
                      {/* Hover Zoom Overlay */}
                      <div className="absolute inset-0 bg-gray-950/40 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center text-white gap-2 backdrop-blur-xs">
                        <ZoomIn size={20} />
                        <span className="text-xs font-semibold">Click to Zoom</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Certificate Details */}
                <div className={cert.image ? 'md:col-span-7' : 'md:col-span-12'}>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-semibold text-portfolio-accent uppercase tracking-wider">
                      {cert.issuer}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold text-gray-900 mb-3 tracking-tight">
                    {cert.title}
                  </h3>

                  <p className="text-gray-600 text-xs md:text-sm leading-relaxed mb-4">
                    {cert.description}
                  </p>

                  {/* Skills badges */}
                  <div>
                    <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                      Key Competencies Covered:
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {cert.skills.map((skill, sIdx) => (
                        <Badge
                          key={sIdx}
                          variant="secondary"
                          className="bg-purple-50 text-portfolio-primary border border-purple-100 text-[11px] font-medium"
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>

                    {cert.pdfUrl && (
                      <div className="mt-4">
                        <a
                          href={getAssetPath(cert.pdfUrl)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-portfolio-accent/30 bg-portfolio-accent/5 text-portfolio-primary hover:bg-portfolio-accent/15 transition-colors"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          <span>View Original PDF</span>
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* AI & Modern Engineering Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="max-w-4xl mx-auto mt-12"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200/80 text-[11px] font-semibold uppercase tracking-wider mb-2">
                <Sparkles className="w-3 h-3" />
                <span>AI Learning & Credentials</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 tracking-tight">
                AI Certifications (Anthropic, OpenAI & Microsoft)
              </h3>
            </div>
            <p className="text-xs text-gray-500 sm:text-right">
              {aiCertificationsData.length} completed credentials • 2026
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            {aiCertificationsData.map((cert, idx) => {
              const theme = issuerTheme[cert.issuer];
              const isCopied = cert.credentialId && copiedId === cert.credentialId;

              return (
                <motion.div
                  key={cert.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  className="bg-white rounded-2xl border border-gray-200/90 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col"
                >
                  {/* Brand Top Accent Strip */}
                  <div className={`h-1.5 w-full bg-gradient-to-r ${theme.accentBar}`} />

                  <div className="p-6 flex flex-col flex-1">
                    {/* Optional Certificate Image (if provided later) */}
                    {cert.image && (
                      <div
                        className="relative rounded-xl overflow-hidden border border-gray-200 mb-4 aspect-[16/10] cursor-pointer group/img bg-gray-50"
                        onClick={() => setPreviewImage({ url: cert.image!, title: cert.title })}
                      >
                        <img
                          src={getAssetPath(cert.image)}
                          alt={cert.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover/img:scale-105"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gray-950/40 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center text-white gap-1.5">
                          <ZoomIn size={18} />
                          <span className="text-xs font-semibold">Click to Zoom</span>
                        </div>
                      </div>
                    )}

                    {/* Issuer Logo & Date Header */}
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 ${theme.iconBg}`}
                        >
                          {theme.logo}
                        </div>
                        <div>
                          <span
                            className={`inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${theme.badgeClass}`}
                          >
                            <BadgeCheck className="w-3 h-3" />
                            {cert.issuer}
                          </span>
                          <div className="flex items-center gap-1 text-xs text-gray-500 mt-1">
                            <Calendar className="w-3 h-3 text-gray-400" />
                            <span>{cert.issuedDate}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Title */}
                    <h4 className="text-lg font-bold text-gray-900 leading-snug mb-2">
                      {cert.title}
                    </h4>

                    {/* Description */}
                    <p className="text-xs text-gray-600 leading-relaxed mb-4 flex-1">
                      {cert.description}
                    </p>

                    {/* Skills */}
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {cert.skills.map((skill, sIdx) => (
                        <Badge
                          key={sIdx}
                          variant="secondary"
                          className={`text-[11px] font-medium border ${theme.tagClass}`}
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>

                    {/* Credential ID Footer (if present) */}
                    {cert.credentialId && (
                      <div className="pt-3 border-t border-gray-100 flex items-center justify-between gap-2">
                        <div className="min-w-0">
                          <span className="text-[10px] font-semibold uppercase tracking-wider text-gray-400 block">
                            Credential ID
                          </span>
                          <code className="text-[11px] text-gray-700 font-mono truncate block">
                            {cert.credentialId}
                          </code>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleCopyCredentialId(cert.credentialId!, cert.title)}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-medium border border-gray-200 bg-gray-50 hover:bg-gray-100 text-gray-700 transition-colors shrink-0"
                          title="Copy Credential ID"
                          aria-label={`Copy credential ID for ${cert.title}`}
                        >
                          {isCopied ? (
                            <>
                              <Check className="w-3 h-3 text-emerald-600" />
                              <span className="text-emerald-700">Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3" />
                              <span>Copy ID</span>
                            </>
                          )}
                        </button>
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Additional Specialized Coursework Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="max-w-4xl mx-auto mt-8 bg-gradient-to-r from-purple-900/5 via-portfolio-accent/10 to-blue-900/5 rounded-2xl p-6 md:p-8 border border-purple-200/80"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2.5 rounded-xl bg-portfolio-accent text-white shadow-md">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900">
                Ongoing & Specialized Coursework (Course Focus)
              </h3>
              <p className="text-xs text-gray-600">
                Actively expanding into next-generation headless commerce and developer AI tools
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4 text-xs md:text-sm text-gray-700">
            <div className="bg-white p-4 rounded-xl border border-purple-100 shadow-xs">
              <div className="font-bold text-portfolio-primary flex items-center gap-1.5 mb-1.5">
                <Sparkles className="w-4 h-4 text-portfolio-accent" />
                <span>BigCommerce Catalyst & Next.js Headless</span>
              </div>
              <p className="text-gray-600 text-xs leading-relaxed">
                Completed hands-on coursework on BigCommerce Catalyst storefronts, React Server Components (RSC), Next.js App Router, and headless GraphQL commerce patterns.
              </p>
            </div>

            <div className="bg-white p-4 rounded-xl border border-blue-100 shadow-xs">
              <div className="font-bold text-blue-700 flex items-center gap-1.5 mb-1.5">
                <Sparkles className="w-4 h-4 text-blue-500" />
                <span>AI-Assisted Web Engineering</span>
              </div>
              <p className="text-gray-600 text-xs leading-relaxed">
                Applied AI prompt engineering, LLM workflow automation, and code synthesis tools to accelerate component delivery and e-commerce schema design.
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Certificate Image Zoom Dialog */}
      <Dialog open={!!previewImage} onOpenChange={(open) => !open && setPreviewImage(null)}>
        {previewImage && (
          <DialogContent className="max-w-3xl p-4 bg-white border-gray-200">
            <DialogHeader className="pb-2">
              <DialogTitle className="text-lg font-bold text-gray-900">
                {previewImage.title}
              </DialogTitle>
            </DialogHeader>
            <div className="rounded-lg overflow-hidden border border-gray-200 bg-gray-50 max-h-[75vh] flex items-center justify-center">
              <img
                src={getAssetPath(previewImage.url)}
                alt={previewImage.title}
                className="w-full h-auto object-contain max-h-[70vh]"
              />
            </div>
          </DialogContent>
        )}
      </Dialog>
    </section>
  );
};

export default Certifications;
