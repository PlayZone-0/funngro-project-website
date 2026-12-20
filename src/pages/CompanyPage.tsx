import { useState, type FormEvent } from 'react';
import {
  ArrowRight,
  Award,
  Building2,
  CheckCircle2,
  Compass,
  Layers,
  ShieldCheck,
  Users,
} from 'lucide-react';
import {
  COMPANY_BENEFITS,
  COMPANY_FAQS,
  COMPANY_HOW_IT_WORKS,
  COMPANY_WHY_CHOOSE,
  FUNNGRO_CATEGORIES,
  FUNNGRO_VERIFIED_FACTS,
} from '../data/funngroData';
import { MEDIA_ASSETS } from '../data/mediaAssets';
import { ResilientImage } from '../components/ResilientImage';
import { SmartCategoryMatcher } from '../components/SmartCategoryMatcher';
import { MarketResearchAssistant } from '../components/MarketResearchAssistant';
import { FaqAccordion } from '../components/FaqAccordion';
import type { PageRoute } from '../components/SeoManager';

interface CompanyPageProps {
  onNavigate: (page: PageRoute, hash?: string) => void;
}

export function CompanyPage({ onNavigate }: CompanyPageProps) {
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<string>('All');
  const [selectedBriefCategory, setSelectedBriefCategory] = useState<string>(
    FUNNGRO_CATEGORIES[0].title
  );

  // Validated Company Inquiry Form State
  const [companyName, setCompanyName] = useState('');
  const [contactName, setContactName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [brief, setBrief] = useState('');
  const [formLoading, setFormLoading] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [formSuccess, setFormSuccess] = useState<{
    referenceId: string;
    message: string;
  } | null>(null);

  const filterTags = ['All', 'Growth & Community', 'Short-Form & UGC', 'Tech & Prototypes', 'Market Insights'];

  const visibleCategories =
    activeCategoryFilter === 'All'
      ? FUNNGRO_CATEGORIES
      : FUNNGRO_CATEGORIES.filter((c) => c.shortTag === activeCategoryFilter);

  const handleSelectCategoryForBrief = (categoryTitle: string) => {
    setSelectedBriefCategory(categoryTitle);
    const target = document.getElementById('company-inquiry');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleInquirySubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setFormSuccess(null);

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const digits = phone.replace(/\D/g, '');
    if (!companyName.trim() || !contactName.trim()) {
      setFormError('Please enter both your company name and your full name.');
      return;
    }
    if (!emailRegex.test(email.trim())) {
      setFormError('Please enter a valid work email address.');
      return;
    }
    if (digits.length < 10) {
      setFormError('Please enter a valid 10-digit phone number.');
      return;
    }
    if (brief.trim().length < 15) {
      setFormError('Please share at least 15 characters describing your deliverables or goals.');
      return;
    }

    setFormLoading(true);
    try {
      const res = await fetch('/api/company-inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          companyName,
          contactName,
          email,
          phone,
          category: selectedBriefCategory,
          brief,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Could not submit project brief.');
      }
      setFormSuccess({ referenceId: data.referenceId, message: data.message });
      setCompanyName('');
      setContactName('');
      setEmail('');
      setPhone('');
      setBrief('');
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Unable to submit brief right now.');
    } finally {
      setFormLoading(false);
    }
  };

  const whyIcons = [Building2, Users, Compass, ShieldCheck];

  return (
    <main id="top">
      {/* 1. HERO SECTION */}
      <section className="pt-12 pb-16 sm:pt-16 sm:pb-20 bg-[#F8FAF9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-sm font-medium text-[#047857] mb-3">
                Funngro for Companies · Shark Tank India Backed
              </p>
              <h1
                className="font-display font-bold tracking-tight text-[#0B1215] leading-[1.08]"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.75rem)' }}
              >
                Smart Talent for Smart Companies.
              </h1>
              <p className="mt-5 text-base sm:text-lg text-[#334155] leading-relaxed max-w-xl">
                Execute social media campaigns, short-form videos, app testing, and campus
                activations with verified Indian Teenlancers (ages 14–25) across 12+ digital
                categories—on demand and within startup-friendly budgets.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#company-inquiry"
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 text-sm font-medium text-white bg-[#047857] hover:bg-[#065F46] rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Post a Company Project</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href="/teen"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('teen', '#top');
                  }}
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-3 text-sm font-medium text-[#0B1215] bg-white hover:bg-[#F1F5F3] border border-[#0B1215]/15 rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Are you a Teen? Explore Teen Page</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[300px] sm:min-h-[380px] rounded-2xl overflow-hidden border border-[#0B1215]/10 bg-[#0F171A]">
                <ResilientImage
                  src={MEDIA_ASSETS.companyHero}
                  alt="Indian brand strategists and young digital creators collaborating in a modern studio on Funngro projects"
                  fallbackTitle="Funngro Brand & Teenlancer Studio"
                  variant="company"
                  priority
                  className="w-full h-full lg:h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Full-width 4-column KPI Strip */}
          <div className="mt-12 pt-10 border-t border-[#0B1215]/10 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {FUNNGRO_VERIFIED_FACTS.stats.map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-2xl sm:text-3xl font-bold text-[#0B1215] tabular-nums">
                  {stat.value}
                </p>
                <p className="text-sm font-semibold text-[#0B1215] mt-1">{stat.label}</p>
                <p className="text-xs text-[#475569] mt-0.5">{stat.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. ABOUT FUNNGRO */}
      <section id="about" className="py-20 sm:py-24 bg-white border-t border-[#0B1215]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5">
              <p className="text-sm font-medium text-[#047857] mb-2">About Funngro</p>
              <h2 className="text-3xl sm:text-4xl font-display font-bold tracking-tight text-[#0B1215]">
                Bridging India&apos;s youth talent with modern business execution
              </h2>
            </div>
            <div className="lg:col-span-7 space-y-5 text-base text-[#334155] leading-relaxed">
              <p>
                Operated by <strong className="text-[#0B1215]">{FUNNGRO_VERIFIED_FACTS.legalEntity}</strong>,
                Funngro was founded by IIM Calcutta alumni{' '}
                <strong className="text-[#0B1215]">Payal Jain (CEO)</strong> and{' '}
                <strong className="text-[#0B1215]">Anik Jain (CFO)</strong> with a clear mission:
                give companies affordable, agile access to Gen-Z digital talent while helping
                teenagers aged 14–25 gain real corporate skills and financial literacy.
              </p>
              <p>
                Unlike traditional freelance marketplaces built around open-ended hourly bidding,
                Funngro organizes work around structured company briefs across 12+ digital
                categories—empowering startups and established consumer brands to run targeted
                campaigns, product sampling, usability testing, and content production at scale.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. WHY CHOOSE FUNNGRO */}
      <section id="why-funngro" className="py-20 sm:py-24 bg-[#F8FAF9] border-t border-[#0B1215]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-medium text-[#047857] mb-2">Why Choose Funngro</p>
            <h2 className="text-3xl sm:text-4xl font-display font-bold tracking-tight text-[#0B1215]">
              Built for speed, authenticity, and measurable cost efficiency
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {COMPANY_WHY_CHOOSE.map((item, idx) => {
              const Icon = whyIcons[idx % whyIcons.length];
              return (
                <div
                  key={item.index}
                  className="bg-white border border-[#0B1215]/10 rounded-xl p-6 sm:p-8 flex flex-col justify-between gap-6"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="w-11 h-11 rounded-lg bg-[#F1F5F3] border border-[#0B1215]/10 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-[#047857]" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-sm font-medium text-[#64748B] tabular-nums">
                      {item.index}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-xl font-display font-semibold text-[#0B1215]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm sm:text-base text-[#475569] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. HOW IT WORKS */}
      <section id="how-it-works" className="py-20 sm:py-24 bg-[#0B1215] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-between gap-8">
              <div>
                <p className="text-sm font-medium text-[#10B981] mb-2">How It Works</p>
                <h2 className="text-3xl sm:text-4xl font-display font-bold tracking-tight text-white">
                  From campaign brief to approved deliverables in four steps
                </h2>
                <p className="mt-4 text-base text-slate-300 leading-relaxed">
                  Launch structured projects without managing dozens of vendor contracts or
                  open-ended hiring cycles.
                </p>
              </div>

              <div className="rounded-2xl overflow-hidden border border-white/10 aspect-[4/3]">
                <ResilientImage
                  src={MEDIA_ASSETS.workflowCollab}
                  alt="Overhead view of a project planning workspace with laptop, tablet, and Funngro palette swatches"
                  fallbackTitle="Structured Project Workflow"
                  variant="company"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 content-center">
              {COMPANY_HOW_IT_WORKS.map((step) => (
                <div
                  key={step.step}
                  className="bg-[#121D22] border border-white/10 rounded-xl p-6 space-y-3"
                >
                  <p className="font-mono text-sm font-medium text-[#10B981] tabular-nums">
                    {step.step}.
                  </p>
                  <h3 className="text-lg font-display font-semibold text-white">{step.title}</h3>
                  <p className="text-sm text-slate-300 leading-relaxed">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. SERVICES / SOLUTIONS + SMART MATCHING */}
      <section id="services" className="py-20 sm:py-24 bg-[#F8FAF9] border-t border-[#0B1215]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#047857] mb-2">Services &amp; Solutions</p>
              <h2 className="text-3xl sm:text-4xl font-display font-bold tracking-tight text-[#0B1215]">
                12+ specialized work categories ready for your brand
              </h2>
              <p className="mt-3 text-base text-[#475569] leading-relaxed">
                Every category reflects verified capabilities active on the Funngro platform. Use
                the semantic matcher below or filter directly by capability group.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-1 p-1 bg-[#EAEFED] rounded-lg self-start">
              {filterTags.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setActiveCategoryFilter(tag)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activeCategoryFilter === tag
                      ? 'bg-white text-[#0B1215] shadow-sm'
                      : 'text-[#475569] hover:text-[#0B1215]'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          <SmartCategoryMatcher
            mode="company"
            onSelectCategory={handleSelectCategoryForBrief}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleCategories.map((category, idx) => (
              <article
                key={category.id}
                className="bg-white border border-[#0B1215]/10 rounded-xl p-6 flex flex-col justify-between gap-5 hover:border-[#047857]/40 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-[#475569]">
                    <span>{category.shortTag}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="mt-2 text-xl font-display font-semibold text-[#0B1215]">
                    {category.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#475569] leading-relaxed">
                    {category.companySummary}
                  </p>

                  <ul className="mt-4 space-y-1.5 text-xs text-[#334155]">
                    {category.companyDeliverables.map((d) => (
                      <li key={d} className="flex items-start gap-2">
                        <CheckCircle2
                          className="w-3.5 h-3.5 text-[#047857] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-[#0B1215]/10 flex items-center justify-between gap-3">
                  <span className="text-xs text-[#64748B]">{category.typicalFormat}</span>
                  <button
                    type="button"
                    onClick={() => handleSelectCategoryForBrief(category.title)}
                    className="text-xs font-medium text-[#047857] hover:text-[#065F46] underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Brief this category
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. BENEFITS FOR COMPANIES & PROJECT BRIEF CAPTURE */}
      <section id="company-inquiry" className="py-20 sm:py-24 bg-white border-t border-[#0B1215]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-8">
              <div>
                <p className="text-sm font-medium text-[#047857] mb-2">Benefits for Companies</p>
                <h2 className="text-3xl sm:text-4xl font-display font-bold tracking-tight text-[#0B1215]">
                  Why 5,000+ brands scale digital projects with Funngro
                </h2>
              </div>

              <div className="space-y-6">
                {COMPANY_BENEFITS.map((b) => (
                  <div key={b.title} className="pb-6 border-b border-[#0B1215]/10 last:border-none">
                    <p className="text-xs font-medium text-[#047857]">{b.metric}</p>
                    <h3 className="text-lg font-display font-semibold text-[#0B1215] mt-1">
                      {b.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#475569] leading-relaxed">{b.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="bg-[#F8FAF9] border border-[#0B1215]/10 rounded-2xl p-6 sm:p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-lg bg-[#047857] text-white flex items-center justify-center shrink-0">
                    <Layers className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-xl font-display font-bold text-[#0B1215]">
                      Start a Company Project Brief
                    </h3>
                    <p className="text-xs text-[#475569]">
                      Direct partnerships contact: {FUNNGRO_VERIFIED_FACTS.emails.company}
                    </p>
                  </div>
                </div>

                <form onSubmit={handleInquirySubmit} noValidate className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="company-name"
                        className="block text-xs font-medium text-[#0B1215] mb-1.5"
                      >
                        Company / Brand Name *
                      </label>
                      <input
                        id="company-name"
                        type="text"
                        required
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        placeholder="e.g., FreshBite Foods Pvt Ltd"
                        className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-white border border-[#0B1215]/15 rounded-lg text-[#0B1215] focus:border-[#047857] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium text-[#0B1215] mb-1.5"
                      >
                        Your Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        placeholder="Full name"
                        className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-white border border-[#0B1215]/15 rounded-lg text-[#0B1215] focus:border-[#047857] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="work-email"
                        className="block text-xs font-medium text-[#0B1215] mb-1.5"
                      >
                        Work Email *
                      </label>
                      <input
                        id="work-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-white border border-[#0B1215]/15 rounded-lg text-[#0B1215] focus:border-[#047857] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="phone-number"
                        className="block text-xs font-medium text-[#0B1215] mb-1.5"
                      >
                        Phone / WhatsApp Number *
                      </label>
                      <input
                        id="phone-number"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98XXXXXXXX"
                        className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-white border border-[#0B1215]/15 rounded-lg text-[#0B1215] focus:border-[#047857] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="project-category"
                      className="block text-xs font-medium text-[#0B1215] mb-1.5"
                    >
                      Primary Project Category *
                    </label>
                    <select
                      id="project-category"
                      value={selectedBriefCategory}
                      onChange={(e) => setSelectedBriefCategory(e.target.value)}
                      className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-white border border-[#0B1215]/15 rounded-lg text-[#0B1215] focus:border-[#047857] focus:outline-none"
                    >
                      {FUNNGRO_CATEGORIES.map((cat) => (
                        <option key={cat.id} value={cat.title}>
                          {cat.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="project-brief"
                      className="block text-xs font-medium text-[#0B1215] mb-1.5"
                    >
                      Project Deliverables &amp; Timeline *
                    </label>
                    <textarea
                      id="project-brief"
                      rows={4}
                      required
                      value={brief}
                      onChange={(e) => setBrief(e.target.value)}
                      placeholder="Describe the number of Teenlancers needed, deliverables, cities, and target timeline..."
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#0B1215]/15 rounded-lg text-[#0B1215] focus:border-[#047857] focus:outline-none"
                    />
                  </div>

                  {formError && (
                    <div
                      role="alert"
                      className="p-3.5 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800"
                    >
                      {formError}
                    </div>
                  )}

                  {formSuccess && (
                    <div
                      role="status"
                      className="p-4 rounded-lg bg-[#ECFDF5] border border-[#047857]/30 text-sm text-[#064E3B] space-y-1"
                    >
                      <p className="font-semibold">
                        Brief Registered · Reference{' '}
                        <span className="font-mono">{formSuccess.referenceId}</span>
                      </p>
                      <p className="text-xs">{formSuccess.message}</p>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={formLoading}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 text-sm font-medium text-white bg-[#047857] hover:bg-[#065F46] disabled:opacity-60 rounded-lg transition-colors cursor-pointer"
                  >
                    <span>{formLoading ? 'Submitting Brief...' : 'Submit Company Project Brief'}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. TRUST SECTION (VERIFIED CREDENTIALS + LIVE SEARCH GROUNDING / DEEP RESEARCH) */}
      <section id="trust" className="py-20 sm:py-24 bg-[#F8FAF9] border-t border-[#0B1215]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#047857] mb-2">Verified Trust &amp; Backing</p>
            <h2 className="text-3xl sm:text-4xl font-display font-bold tracking-tight text-[#0B1215]">
              Backed by Shark Tank India &amp; seasoned corporate leadership
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Shark Tank Verified Card */}
            <div className="lg:col-span-6 bg-[#0B1215] text-white rounded-xl p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 text-xs font-medium text-[#10B981]">
                  <Award className="w-4 h-4" aria-hidden="true" />
                  <span>{FUNNGRO_VERIFIED_FACTS.sharkTank.season}</span>
                </div>
                <h3 className="text-2xl font-display font-bold text-white">
                  {FUNNGRO_VERIFIED_FACTS.sharkTank.dealAmount} Investment Deal (
                  {FUNNGRO_VERIFIED_FACTS.sharkTank.equity})
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {FUNNGRO_VERIFIED_FACTS.sharkTank.summary}
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-5 border-t border-white/10">
                {FUNNGRO_VERIFIED_FACTS.sharkTank.sharks.map((shark) => (
                  <div key={shark.name}>
                    <p className="font-display font-semibold text-base text-white">{shark.name}</p>
                    <p className="text-xs text-slate-400 mt-0.5">{shark.allocation}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Founders Verified Cards */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {FUNNGRO_VERIFIED_FACTS.founders.map((founder) => (
                <div
                  key={founder.name}
                  className="bg-white border border-[#0B1215]/10 rounded-xl p-6 flex flex-col justify-between gap-4"
                >
                  <div>
                    <p className="text-xs font-medium text-[#047857]">{founder.role}</p>
                    <h3 className="text-xl font-display font-bold text-[#0B1215] mt-1">
                      {founder.name}
                    </h3>
                    <p className="mt-3 text-sm text-[#475569] leading-relaxed">
                      {founder.background}
                    </p>
                  </div>
                  <p className="text-xs text-[#64748B] pt-4 border-t border-[#0B1215]/10">
                    IIM Calcutta · {FUNNGRO_VERIFIED_FACTS.legalEntity}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Search Grounding & Deep Research Assistant */}
          <MarketResearchAssistant audience="company" />
        </div>
      </section>

      {/* 8. FAQ SECTION */}
      <FaqAccordion
        items={COMPANY_FAQS}
        heading="Questions companies ask before launching"
        subheading="Everything brand, growth, and product teams need to know about collaborating with Funngro Teenlancers."
      />
    </main>
  );
}
