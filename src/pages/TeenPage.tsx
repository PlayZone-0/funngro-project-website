import { useState, type FormEvent } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Shield,
  Smartphone,
  Wallet,
} from 'lucide-react';
import {
  FUNNGRO_CATEGORIES,
  FUNNGRO_VERIFIED_FACTS,
  TEEN_BENEFITS,
  TEEN_FAQS,
  TEEN_GETTING_STARTED,
  TEEN_HOW_IT_WORKS,
} from '../data/funngroData';
import { MEDIA_ASSETS } from '../data/mediaAssets';
import { ResilientImage } from '../components/ResilientImage';
import { SmartCategoryMatcher } from '../components/SmartCategoryMatcher';
import { MarketResearchAssistant } from '../components/MarketResearchAssistant';
import { FaqAccordion } from '../components/FaqAccordion';
import type { PageRoute } from '../components/SeoManager';

interface TeenPageProps {
  onNavigate: (page: PageRoute, hash?: string) => void;
}

export function TeenPage({ onNavigate }: TeenPageProps) {
  const [selectedSkill, setSelectedSkill] = useState<string>(FUNNGRO_CATEGORIES[0].title);
  const [fullName, setFullName] = useState('');
  const [age, setAge] = useState('17');
  const [contactEmail, setContactEmail] = useState('');
  const [checkLoading, setCheckLoading] = useState(false);
  const [checkError, setCheckError] = useState<string | null>(null);
  const [checkResult, setCheckResult] = useState<{
    passId: string;
    requiresParentalConsent: boolean;
    primarySkill: string;
    message: string;
  } | null>(null);

  const teenHighlights = [
    { value: '₹0', label: 'Joining Fee', detail: '100% free to register and apply' },
    { value: '14–25', label: 'Eligible Age Group', detail: 'School & college students across India' },
    { value: '12+', label: 'Skill Categories', detail: 'Creative, marketing, tech & research' },
    { value: 'UPI / Bank', label: 'Direct Payouts', detail: 'Withdraw approved project earnings' },
  ];

  const benefitIcons = [Wallet, BookOpen, Clock, Shield];

  const handleSelectSkillFromMatcher = (skillTitle: string) => {
    setSelectedSkill(skillTitle);
    const el = document.getElementById('getting-started');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleChecklistSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setCheckError(null);
    setCheckResult(null);

    const numAge = Number(age);
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!fullName.trim()) {
      setCheckError('Please enter your full name.');
      return;
    }
    if (Number.isNaN(numAge) || numAge < 14 || numAge > 25) {
      setCheckError('Funngro Teenlancer eligibility is ages 14 to 25.');
      return;
    }
    if (!emailRegex.test(contactEmail.trim())) {
      setCheckError('Please enter a valid email address.');
      return;
    }

    setCheckLoading(true);
    try {
      const res = await fetch('/api/teen-checklist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName,
          age: numAge,
          contactEmail,
          primarySkill: selectedSkill,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Could not validate readiness details.');
      }
      setCheckResult(data);
    } catch (err) {
      setCheckError(err instanceof Error ? err.message : 'Unable to submit readiness check.');
    } finally {
      setCheckLoading(false);
    }
  };

  return (
    <main id="top">
      {/* 1. ATTRACTIVE HERO SECTION */}
      <section className="pt-12 pb-16 sm:pt-16 sm:pb-20 bg-[#F8FAF9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-sm font-medium text-[#047857] mb-3">
                Funngro for Teens · 70+ Lakh Teenlancers Across India
              </p>
              <h1
                className="font-display font-bold tracking-tight text-[#0B1215] leading-[1.08]"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.75rem)' }}
              >
                Real Brands. Real Skills. Your First Income.
              </h1>
              <p className="mt-5 text-base sm:text-lg text-[#334155] leading-relaxed max-w-xl">
                Turn your everyday digital skills—editing reels, designing graphics, testing apps, or
                writing content—into real-world projects for 5,000+ companies. Zero fees, flexible
                remote hours, and direct UPI payouts.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#getting-started"
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 text-sm font-medium text-white bg-[#047857] hover:bg-[#065F46] rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Start as a Teenlancer</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href="/company"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('company', '#top');
                  }}
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-3 text-sm font-medium text-[#0B1215] bg-white hover:bg-[#F1F5F3] border border-[#0B1215]/15 rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Hiring for a Company?</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[300px] sm:min-h-[380px] rounded-2xl overflow-hidden border border-[#0B1215]/10 bg-[#0F171A]">
                <ResilientImage
                  src={MEDIA_ASSETS.teenHero}
                  alt="Indian teenagers and students collaborating on digital creative projects at a sunlit desk"
                  fallbackTitle="Funngro Teenlancer Community"
                  variant="teen"
                  priority
                  className="w-full h-full lg:h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Full-width 4-column Highlights Strip */}
          <div className="mt-12 pt-10 border-t border-[#0B1215]/10 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {teenHighlights.map((item) => (
              <div key={item.label}>
                <p className="font-display text-2xl sm:text-3xl font-bold text-[#0B1215] tabular-nums">
                  {item.value}
                </p>
                <p className="text-sm font-semibold text-[#0B1215] mt-1">{item.label}</p>
                <p className="text-xs text-[#475569] mt-0.5">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. EXPLORE OPPORTUNITIES THROUGH FUNNGRO */}
      <section id="opportunities" className="py-20 sm:py-24 bg-white border-t border-[#0B1215]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5">
              <p className="text-sm font-medium text-[#047857] mb-2">Explore Opportunities</p>
              <h2 className="text-3xl sm:text-4xl font-display font-bold tracking-tight text-[#0B1215]">
                Learn by doing real brand work—not hypothetical assignments
              </h2>
            </div>
            <div className="lg:col-span-7 space-y-5 text-base text-[#334155] leading-relaxed">
              <p>
                On Funngro, teenagers and young adults aged 14–25 aren&apos;t limited to waiting
                until graduation for practical experience. Companies post real, bite-sized remote
                projects across 12+ digital tracks so you can build an authentic portfolio while
                studying.
              </p>
              <p>
                Whether you enjoy editing vertical videos, spotting bugs in mobile apps, designing
                graphics, or leading campus outreach, every completed brief teaches client
                communication, deadlines, and smart money habits.
              </p>
            </div>
          </div>

          <MarketResearchAssistant audience="teen" />
        </div>
      </section>

      {/* 3. HOW IT WORKS */}
      <section id="how-it-works" className="py-20 sm:py-24 bg-[#0B1215] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-medium text-[#10B981] mb-2">How It Works</p>
            <h2 className="text-3xl sm:text-4xl font-display font-bold tracking-tight text-white">
              Four simple steps from profile to UPI payout
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TEEN_HOW_IT_WORKS.map((step) => (
              <div
                key={step.step}
                className="bg-[#121D22] border border-white/10 rounded-xl p-6 flex flex-col justify-between gap-4"
              >
                <div>
                  <p className="font-mono text-sm font-medium text-[#10B981] tabular-nums">
                    {step.step}.
                  </p>
                  <h3 className="text-lg font-display font-semibold text-white mt-3">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. BENEFITS OF JOINING FUNNGRO */}
      <section id="benefits" className="py-20 sm:py-24 bg-[#F8FAF9] border-t border-[#0B1215]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-medium text-[#047857] mb-2">Why Teenlancers Choose Funngro</p>
            <h2 className="text-3xl sm:text-4xl font-display font-bold tracking-tight text-[#0B1215]">
              Safe, flexible, and designed around student life
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {TEEN_BENEFITS.map((benefit, idx) => {
              const Icon = benefitIcons[idx % benefitIcons.length];
              return (
                <div
                  key={benefit.title}
                  className="bg-white border border-[#0B1215]/10 rounded-xl p-6 sm:p-8 space-y-4"
                >
                  <div className="w-11 h-11 rounded-lg bg-[#F1F5F3] border border-[#0B1215]/10 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-[#047857]" aria-hidden="true" />
                  </div>
                  <h3 className="text-xl font-display font-semibold text-[#0B1215]">
                    {benefit.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. SKILLS & OPPORTUNITIES + SMART MATCHING */}
      <section id="skills" className="py-20 sm:py-24 bg-white border-t border-[#0B1215]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <p className="text-sm font-medium text-[#047857] mb-2">Skills &amp; Categories</p>
              <h2 className="text-3xl sm:text-4xl font-display font-bold tracking-tight text-[#0B1215]">
                12+ ways to apply your creativity and tech curiosity
              </h2>
              <p className="mt-3 text-base text-[#475569] leading-relaxed">
                Not sure which category suits you best? Describe your hobbies or attach a sample
                image or voice recording below to discover your closest project matches.
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-[#0B1215]/10 aspect-[4/3]">
                <ResilientImage
                  src={MEDIA_ASSETS.teenSkills}
                  alt="Young creator desk setup with camera, microphone, drawing tablet, and UI wireframe monitor"
                  fallbackTitle="Creative & Tech Skills Setup"
                  variant="teen"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          <SmartCategoryMatcher
            mode="teen"
            onSelectCategory={handleSelectSkillFromMatcher}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FUNNGRO_CATEGORIES.map((category, idx) => (
              <article
                key={category.id}
                className="bg-[#F8FAF9] border border-[#0B1215]/10 rounded-xl p-6 flex flex-col justify-between gap-5"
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
                    {category.teenSummary}
                  </p>
                  <div className="mt-4 pt-3 border-t border-[#0B1215]/10">
                    <p className="text-xs font-medium text-[#0B1215] mb-1.5">Helpful skills:</p>
                    <p className="text-xs text-[#475569]">
                      {category.teenSkillsNeeded.join(' · ')}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleSelectSkillFromMatcher(category.title)}
                  className="self-start text-xs font-medium text-[#047857] hover:text-[#065F46] underline underline-offset-4 cursor-pointer"
                >
                  Choose this skill →
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. GETTING STARTED */}
      <section id="getting-started" className="py-20 sm:py-24 bg-[#F8FAF9] border-t border-[#0B1215]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-6 space-y-6">
              <div>
                <p className="text-sm font-medium text-[#047857] mb-2">Getting Started</p>
                <h2 className="text-3xl sm:text-4xl font-display font-bold tracking-tight text-[#0B1215]">
                  Clear beginner guide before your first project
                </h2>
              </div>

              <div className="space-y-5">
                {TEEN_GETTING_STARTED.map((step, idx) => (
                  <div
                    key={step.title}
                    className="bg-white border border-[#0B1215]/10 rounded-xl p-5 flex items-start gap-4"
                  >
                    <span className="font-mono text-sm font-semibold text-[#047857] tabular-nums shrink-0 mt-0.5">
                      {String(idx + 1).padStart(2, '0')}.
                    </span>
                    <div>
                      <h3 className="text-base font-display font-semibold text-[#0B1215]">
                        {step.title}
                      </h3>
                      <p className="mt-1 text-sm text-[#475569] leading-relaxed">{step.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="bg-white border border-[#0B1215]/10 rounded-2xl p-6 sm:p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-lg bg-[#047857] text-white flex items-center justify-center shrink-0">
                    <Smartphone className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-xl font-display font-bold text-[#0B1215]">
                      Teenlancer Readiness Check
                    </h3>
                    <p className="text-xs text-[#475569]">
                      Confirm your eligibility &amp; get direct official app download links
                    </p>
                  </div>
                </div>

                <form onSubmit={handleChecklistSubmit} noValidate className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="teen-name"
                        className="block text-xs font-medium text-[#0B1215] mb-1.5"
                      >
                        Full Name *
                      </label>
                      <input
                        id="teen-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Your full name"
                        className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-[#F8FAF9] border border-[#0B1215]/15 rounded-lg text-[#0B1215] focus:border-[#047857] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="teen-age"
                        className="block text-xs font-medium text-[#0B1215] mb-1.5"
                      >
                        Age (14–25) *
                      </label>
                      <input
                        id="teen-age"
                        type="number"
                        min={14}
                        max={25}
                        required
                        value={age}
                        onChange={(e) => setAge(e.target.value)}
                        className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-[#F8FAF9] border border-[#0B1215]/15 rounded-lg text-[#0B1215] tabular-nums focus:border-[#047857] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="teen-email"
                      className="block text-xs font-medium text-[#0B1215] mb-1.5"
                    >
                      Email Address *
                    </label>
                    <input
                      id="teen-email"
                      type="email"
                      required
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-[#F8FAF9] border border-[#0B1215]/15 rounded-lg text-[#0B1215] focus:border-[#047857] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="teen-skill"
                      className="block text-xs font-medium text-[#0B1215] mb-1.5"
                    >
                      Primary Skill Interest *
                    </label>
                    <select
                      id="teen-skill"
                      value={selectedSkill}
                      onChange={(e) => setSelectedSkill(e.target.value)}
                      className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-[#F8FAF9] border border-[#0B1215]/15 rounded-lg text-[#0B1215] focus:border-[#047857] focus:outline-none"
                    >
                      {FUNNGRO_CATEGORIES.map((cat) => (
                        <option key={cat.id} value={cat.title}>
                          {cat.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  {checkError && (
                    <div
                      role="alert"
                      className="p-3.5 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800"
                    >
                      {checkError}
                    </div>
                  )}

                  {checkResult && (
                    <div
                      role="status"
                      className="p-4 rounded-lg bg-[#ECFDF5] border border-[#047857]/30 text-sm text-[#064E3B] space-y-2"
                    >
                      <div className="flex items-center gap-2 font-semibold">
                        <CheckCircle2 className="w-4 h-4 text-[#047857]" aria-hidden="true" />
                        <span>
                          Readiness Verified · <span className="font-mono">{checkResult.passId}</span>
                        </span>
                      </div>
                      <p className="text-xs leading-relaxed">{checkResult.message}</p>
                      <div className="pt-2 flex flex-wrap gap-3">
                        <a
                          href={FUNNGRO_VERIFIED_FACTS.socials.playStore}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white bg-[#047857] hover:bg-[#065F46] rounded-md transition-colors"
                        >
                          <span>Google Play Store</span>
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                        <a
                          href={FUNNGRO_VERIFIED_FACTS.socials.appStore}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#0B1215] bg-white border border-[#0B1215]/15 hover:bg-[#F1F5F3] rounded-md transition-colors"
                        >
                          <span>Apple App Store</span>
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={checkLoading}
                    className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 text-sm font-medium text-white bg-[#047857] hover:bg-[#065F46] disabled:opacity-60 rounded-lg transition-colors cursor-pointer"
                  >
                    <span>{checkLoading ? 'Checking Readiness...' : 'Verify Readiness & Get App Links'}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. FAQ SECTION */}
      <FaqAccordion
        items={TEEN_FAQS}
        heading="Common questions from teens & parents"
        subheading="Transparent answers about safety, zero joining fees, parental consent, and UPI payouts."
      />

      {/* 8. STRONG FINAL CTA */}
      <section className="py-16 sm:py-20 bg-[#0B1215] text-white border-t border-white/10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <p className="text-sm font-medium text-[#10B981]">Ready to Begin?</p>
          <h2 className="text-3xl sm:text-4xl font-display font-bold tracking-tight text-white">
            Join 70+ Lakh Indian Teenlancers building skills and earning responsibly
          </h2>
          <p className="text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Download the free Funngro app today, pick your first skill category, and start
            applying to live brand projects on your own schedule.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <a
              href={FUNNGRO_VERIFIED_FACTS.socials.playStore}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 text-sm font-medium text-[#0B1215] bg-[#10B981] hover:bg-[#34D399] rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <span>Download on Google Play</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={FUNNGRO_VERIFIED_FACTS.socials.appStore}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 text-sm font-medium text-white bg-white/10 hover:bg-white/15 border border-white/15 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <span>Download on App Store</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
