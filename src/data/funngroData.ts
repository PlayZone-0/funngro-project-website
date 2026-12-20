export interface FunngroCategory {
  id: string;
  slug: string;
  title: string;
  shortTag: string;
  companySummary: string;
  companyDeliverables: string[];
  teenSummary: string;
  teenSkillsNeeded: string[];
  typicalFormat: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const FUNNGRO_VERIFIED_FACTS = {
  brandName: 'Funngro',
  legalEntity: 'Wishbanc Technologies Private Limited',
  officialWebsite: 'https://www.funngro.com',
  registeredOffice:
    '2105 Wing F, Fantasy Land, CTS No 1, Opp Majas Depot, Jogeshwari East, J.V. Link Road, Mumbai, Maharashtra 400060, India',
  emails: {
    company: 'hello@funngro.com',
    teen: 'teenlancer@funngro.com',
  },
  socials: {
    instagram: 'https://www.instagram.com/funngro',
    youtube: 'https://www.youtube.com/@Funngro',
    linkedin: 'https://www.linkedin.com/company/funngro',
    x: 'https://twitter.com/funngro',
    playStore: 'https://play.google.com/store/apps/details?id=com.wishbanc.funngro',
    appStore: 'https://apps.apple.com/in/app/funngro/id1579361075',
  },
  stats: [
    {
      value: '70+ Lakh',
      label: 'Teenlancers Registered',
      detail: 'Young talent across India aged 14–25',
    },
    {
      value: '5,000+',
      label: 'Partner Brands & Companies',
      detail: 'Startups and consumer brands',
    },
    {
      value: '1,000+',
      label: 'Live Projects Hosted',
      detail: 'Remote, flexible project briefs',
    },
    {
      value: '12+',
      label: 'Digital Work Categories',
      detail: 'Marketing, creative, tech & research',
    },
  ],
  founders: [
    {
      name: 'Payal Jain',
      role: 'Co-Founder & CEO',
      background:
        'IIM Calcutta alumna with nearly two decades of corporate experience across Worldline, Syntel, and Capgemini, leading Funngro product strategy and teen empowerment vision.',
    },
    {
      name: 'Anik Jain',
      role: 'Co-Founder & CFO',
      background:
        'IIM Calcutta PGDCM graduate with 20 years in BFSI and insurtech leadership across ICICI Lombard, Reliance Life, Marsh, Mahindra, and as CEO of Symbo.',
    },
  ],
  sharkTank: {
    season: 'Shark Tank India Season 2',
    dealAmount: '₹50 Lakhs',
    equity: '4.16% Equity',
    sharks: [
      { name: 'Namita Thapar', allocation: '₹25 Lakhs for 2.08% equity' },
      { name: 'Amit Jain', allocation: '₹25 Lakhs for 2.08% equity' },
    ],
    summary:
      'Funngro pitched on Shark Tank India Season 2 and secured a joint ₹50 Lakh investment for 4.16% equity from Namita Thapar and Amit Jain, accelerating organic brand partnerships and Teenlancer adoption nationwide.',
  },
};

export const FUNNGRO_CATEGORIES: FunngroCategory[] = [
  {
    id: 'social-media-marketing',
    slug: 'social-media-marketing',
    title: 'Social Media Marketing',
    shortTag: 'Growth & Community',
    companySummary:
      'Launch high-volume social media campaigns, handle daily posting calendars, and spark authentic Gen-Z conversations on Instagram, YouTube Shorts, and LinkedIn.',
    companyDeliverables: [
      'Instagram Reels & Stories distribution',
      'Page moderation & community engagement',
      'Trend-aligned youth campaign calendars',
    ],
    teenSummary:
      'Manage brand social accounts, craft engaging captions, and share campaigns with your digital network to earn per project.',
    teenSkillsNeeded: ['Instagram & Shorts fluency', 'Caption writing', 'Trend awareness'],
    typicalFormat: 'Remote · Campaign-based',
  },
  {
    id: 'video-creation',
    slug: 'video-creation',
    title: 'Video Creation & Editing',
    shortTag: 'Short-Form & UGC',
    companySummary:
      'Produce vertical product explainers, testimonial reels, and sharp video edits tailored for youth attention spans without traditional studio retainers.',
    companyDeliverables: [
      'Reels & YouTube Shorts edits',
      'Authentic product unboxing & UGC clips',
      'Subtitled vertical ad variations',
    ],
    teenSummary:
      'Shoot and edit crisp vertical videos, reels, or product explainers using your smartphone or editing software.',
    teenSkillsNeeded: ['Reels / CapCut / Premiere editing', 'Storyboarding', 'Clean audio & framing'],
    typicalFormat: 'Remote · Per-deliverable',
  },
  {
    id: 'website-design',
    slug: 'website-design',
    title: 'Website Design',
    shortTag: 'UI/UX & No-Code',
    companySummary:
      'Collaborate with tech-native Teenlancers to design responsive landing pages, refresh product UI layouts, and prototype web experiences quickly.',
    companyDeliverables: [
      'Landing page UI wireframes & Figma kits',
      'Responsive portfolio & microsite builds',
      'Visual layout audits for Gen-Z users',
    ],
    teenSummary:
      'Design clean website layouts, landing pages, and UI prototypes for startups and small businesses.',
    teenSkillsNeeded: ['Figma or Webflow basics', 'HTML/CSS layout sense', 'Typography & spacing'],
    typicalFormat: 'Remote · Milestone-based',
  },
  {
    id: 'campus-ambassador',
    slug: 'campus-ambassador',
    title: 'Campus Ambassador',
    shortTag: 'College Outreach',
    companySummary:
      'Represent your brand directly inside high schools and college campuses across India through peer workshops, event activations, and grassroots awareness.',
    companyDeliverables: [
      'Campus awareness drives & peer onboarding',
      'College fest activations & feedback loops',
      'Localized student community leadership',
    ],
    teenSummary:
      'Become the official student face of leading brands on your campus, organize peer sessions, and build leadership experience.',
    teenSkillsNeeded: ['Communication', 'Peer networking', 'Event coordination'],
    typicalFormat: 'Hybrid / Campus · Flexible',
  },
  {
    id: 'influencer-marketing',
    slug: 'influencer-marketing',
    title: 'Influencer Marketing',
    shortTag: 'Nano & Micro Creators',
    companySummary:
      'Activate curated cohorts of nano and micro Teenlancer creators for credible product storytelling and hyper-local regional reach.',
    companyDeliverables: [
      'Coordinated creator shoutouts & reviews',
      'Regional language youth storytelling',
      'Structured brief compliance tracking',
    ],
    teenSummary:
      'Collaborate with consumer brands as a nano or micro creator to share honest stories and reels with your audience.',
    teenSkillsNeeded: ['On-camera confidence', 'Authentic storytelling', 'Audience engagement'],
    typicalFormat: 'Remote · Campaign-based',
  },
  {
    id: 'content-writing',
    slug: 'content-writing',
    title: 'Content Writing',
    shortTag: 'Blogs & Copy',
    companySummary:
      'Commission relatable blog articles, product descriptions, newsletters, and Gen-Z copywritten with fresh voice and speed.',
    companyDeliverables: [
      'SEO blog posts & listicles',
      'Product copy & app store descriptions',
      'Youth newsletter & script drafts',
    ],
    teenSummary:
      'Write articles, product descriptions, scripts, and brand copy while sharpening your editorial portfolio.',
    teenSkillsNeeded: ['Clear grammar & structure', 'Topic research', 'Creative tone'],
    typicalFormat: 'Remote · Per-article / brief',
  },
  {
    id: 'graphic-designing',
    slug: 'graphic-designing',
    title: 'Graphic Designing',
    shortTag: 'Brand Visuals',
    companySummary:
      'Get social carousels, digital posters, pitch deck slides, and brand creatives crafted by agile young designers.',
    companyDeliverables: [
      'Social media carousels & ad creatives',
      'Digital flyers, banners & thumbnails',
      'Presentation & pitch deck styling',
    ],
    teenSummary:
      'Create posters, thumbnails, social carousels, and brand visuals using Canva, Illustrator, or Figma.',
    teenSkillsNeeded: ['Visual hierarchy', 'Canva / Figma / Illustrator', 'Brand consistency'],
    typicalFormat: 'Remote · Per-design pack',
  },
  {
    id: 'app-website-testing',
    slug: 'app-website-testing',
    title: 'App & Website Testing',
    shortTag: 'QA & Youth UX',
    companySummary:
      'Stress-test mobile apps and websites across diverse Android and iOS devices to catch bugs, friction points, and onboarding drop-offs.',
    companyDeliverables: [
      'Cross-device bug reports with screen captures',
      'First-time user onboarding friction logs',
      'Feature usability feedback from Gen-Z users',
    ],
    teenSummary:
      'Test new mobile apps and websites, spot UI bugs, and write structured usability feedback for product teams.',
    teenSkillsNeeded: ['Attention to detail', 'Clear bug reporting', 'Smartphone & browser fluency'],
    typicalFormat: 'Remote · Task-based',
  },
  {
    id: 'research-surveys',
    slug: 'research-surveys',
    title: 'Research & Surveys',
    shortTag: 'Market Insights',
    companySummary:
      'Gather fast consumer insights, competitor benchmarks, and verified Gen-Z sentiment across Tier 1, Tier 2, and Tier 3 cities.',
    companyDeliverables: [
      'Structured consumer perception surveys',
      'Competitor pricing & feature audits',
      'Youth category preference reports',
    ],
    teenSummary:
      'Participate in structured brand research, gather market observations, and contribute honest youth perspectives.',
    teenSkillsNeeded: ['Analytical thinking', 'Accurate observation', 'Structured responses'],
    typicalFormat: 'Remote · Study-based',
  },
  {
    id: 'data-entry',
    slug: 'data-entry',
    title: 'Data Entry',
    shortTag: 'Operations & Catalog',
    companySummary:
      'Execute structured catalog tagging, CRM hygiene, lead sheet compilation, and digital verification tasks with guided quality checks.',
    companyDeliverables: [
      'E-commerce product catalog structuring',
      'Verified spreadsheet & directory updates',
      'Document digitization & formatting',
    ],
    teenSummary:
      'Organize spreadsheets, verify digital listings, and complete structured back-office tasks with precision.',
    teenSkillsNeeded: ['Spreadsheet accuracy', 'Fast typing', 'Detail verification'],
    typicalFormat: 'Remote · Batch-based',
  },
  {
    id: 'voice-over',
    slug: 'voice-over',
    title: 'Voice Over',
    shortTag: 'Audio & Narration',
    companySummary:
      'Source natural, expressive English and regional Indian voice-overs for product explainers, e-learning modules, and ad spots.',
    companyDeliverables: [
      'Explainer video & reel voice narration',
      'Multilingual Indian accent recordings',
      'Podcast intros & e-learning audio tracks',
    ],
    teenSummary:
      'Record crisp voice-overs and narrations for explainer videos, reels, and audio stories in English or regional languages.',
    teenSkillsNeeded: ['Clear diction', 'Voice modulation', 'Quiet recording setup'],
    typicalFormat: 'Remote · Script-based',
  },
  {
    id: 'mobile-app-development',
    slug: 'mobile-app-development',
    title: 'Mobile App Development',
    shortTag: 'Tech & Prototypes',
    companySummary:
      'Work with coding-savvy young developers on feature prototypes, QA automation helpers, and lightweight mobile builds.',
    companyDeliverables: [
      'MVP screens & interactive prototypes',
      'Front-end component modules',
      'API integration & bug fixes',
    ],
    teenSummary:
      'Build real mobile features, prototypes, and technical deliverables while growing your developer portfolio.',
    teenSkillsNeeded: ['React Native / Flutter / Android basics', 'Clean code habits', 'Git workflow'],
    typicalFormat: 'Remote · Milestone-based',
  },
];

export const COMPANY_WHY_CHOOSE = [
  {
    index: '01',
    title: 'Cost-Effective Project Execution',
    description:
      'Scope well-defined micro-projects and digital deliverables at startup-friendly budgets without locking capital into long-term agency retainers.',
  },
  {
    index: '02',
    title: 'Authentic Gen-Z Perspective',
    description:
      'Tap into 70+ Lakh digital natives aged 14–25 who natively understand short-form video, youth communities, and emerging consumer behavior.',
  },
  {
    index: '03',
    title: 'Pan-India & Multi-Language Reach',
    description:
      'Deploy campaigns, sampling, and app testing across metros as well as Tier 2 and Tier 3 cities with authentic regional representation.',
  },
  {
    index: '04',
    title: 'Structured Briefs & Quality Review',
    description:
      'Publish clear deliverables, review Teenlancer submissions before approval, and release payouts only when project standards are met.',
  },
];

export const COMPANY_HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Define Your Project Brief',
    description:
      'Select from 12+ digital categories, outline your deliverables, set your timeline, and specify the target budget per task or project.',
  },
  {
    step: '02',
    title: 'Match with Verified Teenlancers',
    description:
      'Relevant Teenlancers apply with their profiles and skills so you can shortlist candidates suited to your brand voice and goals.',
  },
  {
    step: '03',
    title: 'Track Execution & Submissions',
    description:
      'Teenlancers complete work remotely inside structured project workflows while your team reviews progress and deliverables.',
  },
  {
    step: '04',
    title: 'Approve Work & Release Payout',
    description:
      'Once your team approves the completed deliverables, Funngro handles seamless digital payouts directly to the Teenlancers.',
  },
];

export const COMPANY_BENEFITS = [
  {
    title: 'Rapid Turnaround for Campaigns',
    metric: '1,000+ Live Projects',
    detail:
      'Mobilize creative, testing, and research cohorts quickly when launching new SKUs, mobile releases, or seasonal brand campaigns.',
  },
  {
    title: 'Fresh Talent Pipeline',
    metric: '5,000+ Brands Served',
    detail:
      'Spot proactive young designers, writers, marketers, and developers early while helping students build credible real-world portfolios.',
  },
  {
    title: 'Zero Recruitment Overhead',
    metric: '12+ Ready Categories',
    detail:
      'Skip lengthy hiring cycles for short-term creative, testing, and campus outreach initiatives with structured project onboarding.',
  },
];

export const COMPANY_FAQS: FaqItem[] = [
  {
    question: 'Who are Teenlancers on Funngro?',
    answer:
      'Teenlancers are motivated teenagers and young adults aged 14 to 25 across India who register on Funngro to gain practical work experience, build portfolios, and earn money through remote, skill-based projects.',
  },
  {
    question: 'What types of projects can companies post on Funngro?',
    answer:
      'Companies can post projects across 12+ categories including Social Media Marketing, Video Creation & Editing, Website Design, Campus Ambassador programs, Influencer Marketing, Content Writing, Graphic Designing, App & Website Testing, Research & Surveys, Data Entry, Voice Over, and Mobile App Development.',
  },
  {
    question: 'How does Funngro ensure work quality and safety compliance?',
    answer:
      'All projects are remote or structured brand activations with clear briefs and review milestones. Companies evaluate submissions before approving final payouts, and Funngro enforces strict safety guidelines and parental consent frameworks for underage participants.',
  },
  {
    question: 'How quickly can a brand launch a campaign or project?',
    answer:
      'Once you submit your company inquiry and finalize your project brief, campaigns can be structured and opened to relevant Teenlancers across India in a matter of days depending on scope and deliverables.',
  },
  {
    question: 'How do we get started as a company or brand?',
    answer:
      'Submit the project brief form on this page or write directly to hello@funngro.com with your category, objectives, and timeline. Our partnerships team will help structure your Teenlancer project.',
  },
];

export const TEEN_HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Download App & Build Profile',
    description:
      'Install the free Funngro app from Google Play or the Apple App Store, register your account, and list your skills and interests.',
  },
  {
    step: '02',
    title: 'Explore Live Projects',
    description:
      'Browse 12+ categories ranging from Video Creation and Graphic Design to App Testing and Content Writing.',
  },
  {
    step: '03',
    title: 'Apply & Deliver Quality Work',
    description:
      'Read the company brief carefully, submit your application, and complete your project remotely around school or college hours.',
  },
  {
    step: '04',
    title: 'Get Approved & Paid via UPI',
    description:
      'Once the company approves your submission, your earnings are credited securely and can be withdrawn via UPI or bank transfer.',
  },
];

export const TEEN_BENEFITS = [
  {
    title: 'Zero Joining or Registration Fee',
    description:
      'Funngro is completely free for Teenlancers. You never have to pay a single rupee to apply for projects or withdraw your earnings.',
  },
  {
    title: 'Real-World Corporate Experience',
    description:
      'Work on genuine briefs from startups and consumer brands so your resume stands out before you even graduate.',
  },
  {
    title: '100% Flexible Around Studies',
    description:
      'Pick remote projects that fit your exam schedule, weekends, and college timetable without rigid office hours.',
  },
  {
    title: 'Smart Financial Independence',
    description:
      'Learn how to earn your own pocket money responsibly, track project income, and build early money-management habits.',
  },
];

export const TEEN_GETTING_STARTED = [
  {
    title: 'Confirm Eligibility (Ages 14–25)',
    detail:
      'Funngro welcomes teens and young adults aged 14–25 across India. Minors complete onboarding with parental consent and safety guidelines.',
  },
  {
    title: 'Pick 1–2 Focus Skills First',
    detail:
      'Instead of applying to everything, start with what you already enjoy—like editing reels, designing in Canva, writing blogs, or testing apps.',
  },
  {
    title: 'Create 2–3 Mini Sample Pieces',
    detail:
      'Keep a couple of sample edits, designs, or writing links ready so companies immediately see your quality when reviewing applications.',
  },
  {
    title: 'Set Up UPI / Bank Withdrawal',
    detail:
      'Ensure you have a valid UPI ID or linked account ready in the app so approved project payouts transfer smoothly.',
  },
];

export const TEEN_FAQS: FaqItem[] = [
  {
    question: 'Do I need to pay any money to join Funngro?',
    answer:
      'No. Joining Funngro as a Teenlancer is 100% free. There are zero registration charges, no hidden deposits, and no paid unlocks required to apply for projects.',
  },
  {
    question: 'Who can become a Teenlancer on Funngro?',
    answer:
      'Young individuals aged 14 to 25 in India can register on Funngro. If you are under 18, parental awareness and consent are part of keeping your journey safe and transparent.',
  },
  {
    question: 'How and when do I receive my earnings?',
    answer:
      'After you submit your project deliverables and the company approves your work, your earnings are credited in the Funngro app and can be withdrawn securely via UPI or direct bank transfer.',
  },
  {
    question: 'Can I work if I am a beginner with no prior job experience?',
    answer:
      'Yes! Many categories like App & Website Testing, Research & Surveys, Social Media Marketing, and Campus Ambassador programs are beginner-friendly as long as you follow the project brief carefully.',
  },
  {
    question: 'Will Funngro projects affect my school or college studies?',
    answer:
      'No—you choose when and which projects to apply for. Most projects are remote and flexible so you can work after classes or on weekends.',
  },
];
