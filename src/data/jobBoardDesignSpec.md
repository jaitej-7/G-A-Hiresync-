# HireSync Public Job Board — UI Design Specification & Design Tokens

**Author:** UI Designer (`@ui-designer`)  
**Target Audience:** `@frontend-dev`, `@ux-designer`, `@coordinator`, `@qa-engineer`  
**Workspace:** `E:\RMS_FRONTEND_NEW`  
**Route:** `/jobs` (with route alias `/careers/jobs` if required)  
**Aesthetic:** Neo-clean SaaS, soft rounded geometry, subtle borders (`border-slate-200/80`), multi-color badge accents, and strict anti-all-caps sentence/title casing.

---

## 1. Visual Design Foundations & Design Tokens

### 1.1 Color Palette & Semantic Roles
| Token | Hex / Class | Description / Usage |
| :--- | :--- | :--- |
| **Surface Canvas** | `#FAFAF9` (`bg-[#FAFAF9]` or `bg-slate-50/50`) | Main page canvas background, matches HireSync site body |
| **Card White** | `#FFFFFF` (`bg-white`) | Clean white for job cards, filter panel, quick modal/drawer |
| **Primary Brand Accent**| `#2563EB` (`bg-blue-600`, `text-blue-600`) | Primary buttons, active tab indicators, focus rings |
| **Secondary Button Glow**| `#E5F942` (`bg-[#E5F942]`) | High-converting HireSync highlight pill (e.g., "Apply Now" or "Quick Apply") |
| **Borders & Dividers** | `border-slate-200/80` or `border-slate-200` | Standard border treatment across cards, inputs, and popovers |
| **Card Hover Shadow** | `hover:shadow-[0_20px_45px_-12px_rgba(15,23,42,0.08)]` | Smooth elevation transition on card hover |
| **Muted Surfaces** | `bg-slate-50` / `bg-slate-100/70` | Filter chips, search bar container, pill tags |

### 1.2 Pillar & Status Badge Color Coding (Multi-Colored System)
To align directly with HireSync's vibrant multi-color identity (seen in MegaMenu and Features Bento):

```typescript
export const BADGE_THEMES = {
  // Department / Category Pill Badges
  engineering: {
    bg: 'bg-blue-50',
    border: 'border-blue-200/60',
    text: 'text-blue-700',
    dot: 'bg-blue-600',
    iconBg: 'bg-[#2563EB]',
    icon: 'solar:code-2-bold-duotone'
  },
  product: {
    bg: 'bg-purple-50',
    border: 'border-purple-200/60',
    text: 'text-purple-700',
    dot: 'bg-purple-600',
    iconBg: 'bg-[#8B5CF6]',
    icon: 'solar:layers-bold-duotone'
  },
  design: {
    bg: 'bg-pink-50',
    border: 'border-pink-200/60',
    text: 'text-pink-700',
    dot: 'bg-pink-600',
    iconBg: 'bg-[#EC4899]',
    icon: 'solar:pallete-2-bold-duotone'
  },
  sales: {
    bg: 'bg-amber-50',
    border: 'border-amber-200/60',
    text: 'text-amber-800',
    dot: 'bg-amber-600',
    iconBg: 'bg-[#F59E0B]',
    icon: 'solar:graph-up-bold-duotone'
  },
  operations: {
    bg: 'bg-emerald-50',
    border: 'border-emerald-200/60',
    text: 'text-emerald-700',
    dot: 'bg-emerald-600',
    iconBg: 'bg-[#10B981]',
    icon: 'solar:shield-check-bold-duotone'
  },
  marketing: {
    bg: 'bg-cyan-50',
    border: 'border-cyan-200/60',
    text: 'text-cyan-800',
    dot: 'bg-cyan-600',
    iconBg: 'bg-[#06B6D4]',
    icon: 'solar:megaphone-bold-duotone'
  },

  // Priority & Flag Badges
  urgent: {
    badge: 'bg-rose-50 text-rose-700 border-rose-200/80',
    dot: 'bg-rose-500 animate-pulse',
    label: 'Urgent Backfill'
  },
  highCtc: {
    badge: 'bg-amber-50 text-amber-800 border-amber-200/80',
    dot: 'bg-amber-500',
    label: 'High CTC'
  },
  remote: {
    badge: 'bg-emerald-50 text-emerald-700 border-emerald-200/80',
    dot: 'bg-emerald-500',
    label: 'Remote / Anywhere'
  },
  hybrid: {
    badge: 'bg-indigo-50 text-indigo-700 border-indigo-200/80',
    dot: 'bg-indigo-500',
    label: 'Hybrid'
  },
  onsite: {
    badge: 'bg-slate-100 text-slate-700 border-slate-200',
    dot: 'bg-slate-500',
    label: 'On-site'
  },
  verified: {
    badge: 'bg-blue-50 text-blue-700 border-blue-200/70',
    dot: 'bg-blue-500',
    label: 'Verified Partner'
  }
};
```

---

## 2. Typography Guidelines (Strict Non-All-Caps Rule)

> **CRITICAL RULE**: NO forced all-caps (`uppercase`, `tracking-widest` with capitalized text) anywhere on the job board. All headings, labels, tags, filters, and CTAs must use standard **Sentence case** or **Title Case**.

- **Hero Title**: `text-3xl sm:text-5xl lg:text-[54px] font-extrabold text-slate-900 tracking-[-0.03em] leading-[1.15]`
- **Hero Eyebrow Pill**: `text-xs font-semibold text-slate-700` (e.g. `Platform Open Roles • 48 Active Positions`)
- **Job Card Title**: `text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors`
- **Department / Client Subtitle**: `text-xs font-medium text-slate-500`
- **Pill Badges & Meta Tags**: `text-xs font-semibold` (e.g. `3 - 5 Yrs Exp`, `₹28 - 35 LPA`, `Full Time`)
- **Body & Description**: `text-sm text-slate-600 leading-relaxed font-normal`
- **Stat / Numbers**: `font-bold text-slate-900 font-sans` (e.g. `₹32 LPA`, `124 applied`)

---

## 3. Component Architecture & UI Anatomy

### 3.1 Hero & Search Header Section
- **Background**: Soft ambient spotlight `bg-gradient-to-b from-blue-50/70 via-slate-50/30 to-transparent` with subtle radial blur.
- **Search Bar Container**:
  - Floats above the listing or anchors in the hero.
  - White pill / rounded-2xl container (`rounded-2xl sm:rounded-full bg-white p-2 sm:p-2.5 border border-slate-200/80 shadow-lg shadow-slate-200/50`).
  - Integrated 3-part layout:
    1. **Keyword / Role Search**: Input with `solar:magnifer-linear` icon. Placeholder: `"Search by title, skill (e.g. React, Python), or company..."`
    2. **Location Filter**: Select / Input with `solar:map-point-linear` icon. Options: `All Locations`, `Bengaluru`, `Mumbai`, `Gurugram`, `Hyderabad`, `Pune`, `Remote (India)`.
    3. **Action Button**: Primary `bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-xl sm:rounded-full text-sm shadow-sm transition-all`.

### 3.2 Filter Toolbar & Facets (Sticky or Sidebar Responsive)
- **Fast Filter Pills (Scrollable horizontally on mobile/desktop)**:
  - `All Roles`, `Engineering`, `Product & Design`, `Sales & Marketing`, `Remote Only`, `Urgent Backfill`, `High CTC (30+ LPA)`.
  - Active State: `bg-slate-900 text-white font-semibold shadow-xs`
  - Inactive State: `bg-white hover:bg-slate-100 text-slate-600 border border-slate-200/80 font-medium`
- **Secondary Dropdowns**:
  - Experience Level (`Fresher (0-1y)`, `Mid-level (2-5y)`, `Senior (5-8y)`, `Lead / Principal (8y+)`)
  - Employment Type (`Full-time`, `Contract`, `Internship`)
  - Sort By (`Most Recent`, `Highest CTC`, `Urgency`, `Most Applicants`)

### 3.3 Job Card Anatomy (Modern Neo-Clean Card)
- **Container**: `group relative rounded-2xl sm:rounded-3xl border border-slate-200/80 bg-white p-5 sm:p-6 shadow-xs hover:shadow-xl hover:border-blue-200 transition-all duration-300 flex flex-col justify-between`
- **Header**:
  - Left: Multi-colored company/category icon badge (`w-11 h-11 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl flex items-center justify-center text-white shadow-xs`).
  - Middle: Job Title + Company / Client tag + Location pin.
  - Right: Urgent / High CTC pill + Bookmark/Save button (`solar:bookmark-linear`).
- **Meta Chips Bar (Middle)**:
  - Experience chip with `solar:briefcase-linear` (`3 - 6 Yrs`)
  - Salary / CTC chip with `solar:wallet-money-linear` (`₹24 - 36 LPA`)
  - Work Mode chip with `solar:buildings-linear` or `solar:laptop-linear` (`Hybrid • Bengaluru`)
  - Notice Period chip (`Immediate` or `< 30 Days`)
- **Key Skills Chips**:
  - Horizontal tags: `React`, `TypeScript`, `Next.js`, `Tailwind CSS`. Styled as `bg-slate-50 border border-slate-200/60 text-slate-700 text-xs px-2.5 py-1 rounded-lg font-medium`.
- **Card Footer**:
  - Left: Posted time (`2 days ago`) + `Verified Partner Mandate` badge.
  - Right: Secondary "View Details" button + Primary "Apply Now" or "Quick View" action.

### 3.4 Job Details Modal / Motion Drawer
- Utilizes `framer-motion` sliding drawer or center modal with backdrop blur (`backdrop-blur-md bg-slate-900/40`).
- **Header**: Job Title, Department, Compensation, Location, Work Mode, and "Quick Apply" CTA.
- **Tabs / Sections**:
  1. **Overview & Mandate Highlights**: Requisition overview, team background.
  2. **Responsibilities & Deliverables**: Clear bulleted list.
  3. **Candidate Requirements & Skills**: Primary skills (mandatory) vs secondary skills (nice to have).
  4. **Perks & Compensation Breakdown**: CTC range, notice period requirement, benefits.
- **Application Drawer/Form**:
  - Candidate Name, Email, Phone Number, LinkedIn URL, Portfolio URL, Notice Period dropdown, and Resume File upload dropzone (`border-dashed border-2 border-slate-200 bg-slate-50/60 rounded-2xl p-6 text-center hover:bg-blue-50/30 transition-colors`).

---

## 4. Ready-to-Use Tailwind CSS Class Mappings

```typescript
export const UI_CLASSES = {
  // Page container
  pageWrapper: "min-h-screen bg-[#FAFAF9] text-slate-950 pt-24 pb-20 selection:bg-blue-100 selection:text-blue-900",
  container: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
  
  // Hero section
  heroSection: "relative pt-12 pb-10 text-center flex flex-col items-center",
  heroBadge: "inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-slate-200 bg-white text-xs font-semibold text-slate-700 mb-4 shadow-2xs",
  heroTitle: "text-3xl sm:text-5xl lg:text-[54px] tracking-[-0.035em] font-extrabold text-slate-900 mb-4 leading-[1.14] max-w-3xl",
  heroSubtitle: "text-base sm:text-lg text-slate-600 max-w-2xl mx-auto font-normal leading-relaxed mb-8",
  
  // Search bar
  searchCard: "w-full max-w-4xl bg-white rounded-2xl sm:rounded-full border border-slate-200/90 p-2 sm:p-2.5 shadow-[0_12px_36px_-12px_rgba(15,23,42,0.08)] flex flex-col sm:flex-row items-center gap-2",
  searchInputGroup: "flex items-center gap-2.5 flex-1 px-4 py-2.5 w-full",
  searchDivider: "hidden sm:block h-8 w-px bg-slate-200",
  searchButton: "w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl sm:rounded-full bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold shadow-xs transition-colors cursor-pointer",

  // Filter Chips Bar
  filterRow: "flex items-center gap-2 overflow-x-auto no-scrollbar py-3 my-6",
  filterChipActive: "px-4 py-2 rounded-full text-xs font-semibold bg-slate-900 text-white shadow-xs cursor-pointer transition-all shrink-0",
  filterChipInactive: "px-4 py-2 rounded-full text-xs font-medium bg-white hover:bg-slate-50 text-slate-600 border border-slate-200/80 cursor-pointer transition-all shrink-0",
  
  // Job Card
  jobCard: "group relative rounded-2xl sm:rounded-3xl border border-slate-200/80 bg-white p-5 sm:p-6 shadow-xs hover:shadow-xl hover:border-blue-200 transition-all duration-300 flex flex-col justify-between",
  jobIconWrapper: "w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 shadow-xs",
  jobTitle: "text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors cursor-pointer line-clamp-1",
  jobCompany: "text-xs font-medium text-slate-500 flex items-center gap-1.5",
  metaChip: "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-slate-50 text-slate-600 border border-slate-200/60",
  skillTag: "px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-100/70 text-slate-700 border border-slate-200/60",
  applyButtonPrimary: "inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-colors cursor-pointer",
  applyButtonSecondary: "inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-full border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold transition-colors cursor-pointer",
  
  // Drawer / Modal
  modalBackdrop: "fixed inset-0 z-50 bg-slate-950/40 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6",
  modalDialog: "relative w-full max-w-3xl max-h-[90vh] bg-white rounded-3xl border border-slate-200 shadow-2xl flex flex-col overflow-hidden",
  modalHeader: "p-6 sm:p-8 border-b border-slate-100 flex items-start justify-between bg-slate-50/50",
  modalBody: "p-6 sm:p-8 overflow-y-auto space-y-6 flex-1",
  modalFooter: "p-4 sm:p-6 border-t border-slate-100 flex items-center justify-between bg-white"
};
```

---

## 5. Comprehensive Mock Data Structure for HireSync Job Board

```typescript
export interface JobPosition {
  id: string;
  slug: string;
  title: string;
  department: 'Engineering' | 'Product' | 'Design' | 'Sales' | 'Operations' | 'Marketing';
  clientName: string;
  clientIndustry: string;
  clientLogoBg: string;
  clientLogoIcon: string;
  location: string;
  workMode: 'Remote' | 'Hybrid' | 'On-site';
  jobType: 'Full Time' | 'Contract' | 'Part Time';
  experienceMin: number;
  experienceMax: number;
  ctcMinLpa: number;
  ctcMaxLpa: number;
  urgentBackfill: boolean;
  featured: boolean;
  noticePeriodRequired: 'Immediate' | '15 Days' | '30 Days' | 'Serving Notice';
  primarySkills: string[];
  secondarySkills: string[];
  postedDaysAgo: number;
  applicantCount: number;
  shortDescription: string;
  overview: string;
  responsibilities: string[];
  qualifications: string[];
  perks: string[];
}

export const MOCK_JOBS: JobPosition[] = [
  {
    id: 'hs-job-01',
    slug: 'senior-full-stack-engineer-react-node',
    title: 'Senior Full Stack Engineer (React & Node.js)',
    department: 'Engineering',
    clientName: 'FinVanguard Technologies',
    clientIndustry: 'Fintech & Digital Banking',
    clientLogoBg: 'bg-[#2563EB]',
    clientLogoIcon: 'solar:code-2-bold-duotone',
    location: 'Bengaluru, India',
    workMode: 'Hybrid',
    jobType: 'Full Time',
    experienceMin: 4,
    experienceMax: 7,
    ctcMinLpa: 24,
    ctcMaxLpa: 36,
    urgentBackfill: true,
    featured: true,
    noticePeriodRequired: '30 Days',
    primarySkills: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Tailwind CSS'],
    secondarySkills: ['Redis', 'Docker', 'AWS ECS', 'GraphQL'],
    postedDaysAgo: 1,
    applicantCount: 38,
    shortDescription: 'Architect and scale high-concurrency ledger transaction engines and real-time merchant dashboards.',
    overview: 'FinVanguard is partnering with HireSync to hire a Senior Full Stack Engineer who will lead the core merchant settlement interface handling $250M+ in quarterly transactions.',
    responsibilities: [
      'Architect robust web applications with TypeScript, React 18, and scalable Node.js microservices.',
      'Optimize database queries and schema designs on PostgreSQL for high throughput transaction pipelines.',
      'Collaborate with UI/UX designers to implement clean, neo-modern interfaces with sub-100ms response latencies.',
      'Participate in sprint code reviews and maintain strict automated test coverage across services.'
    ],
    qualifications: [
      '4+ years of hands-on experience building production React and Node.js web applications.',
      'Strong grasp of state management, concurrency, RESTful APIs, and relational database indexing.',
      'Experience with distributed message queues (Kafka, BullMQ, or RabbitMQ) is a strong plus.',
      'B.Tech / B.E. in Computer Science or equivalent practical engineering experience.'
    ],
    perks: ['Flexible hybrid work (2 days/week)', 'Comprehensive family health cover', 'Annual learning & hardware budget', 'Quarterly performance bonuses']
  },
  {
    id: 'hs-job-02',
    slug: 'lead-ai-ml-engineer-llm-rag',
    title: 'Lead AI / ML Systems Engineer (LLM & RAG)',
    department: 'Engineering',
    clientName: 'Synthetix AI Labs',
    clientIndustry: 'Artificial Intelligence & SaaS',
    clientLogoBg: 'bg-[#8B5CF6]',
    clientLogoIcon: 'solar:cpu-bolt-bold-duotone',
    location: 'Remote, India',
    workMode: 'Remote',
    jobType: 'Full Time',
    experienceMin: 5,
    experienceMax: 9,
    ctcMinLpa: 38,
    ctcMaxLpa: 55,
    urgentBackfill: true,
    featured: true,
    noticePeriodRequired: 'Immediate',
    primarySkills: ['Python', 'LangChain', 'FastAPI', 'Vector Databases (Pinecone/Milvus)', 'PyTorch'],
    secondarySkills: ['LlamaIndex', 'vLLM', 'Docker', 'Kubernetes'],
    postedDaysAgo: 2,
    applicantCount: 52,
    shortDescription: 'Build next-generation multi-agent reasoning systems, dynamic embeddings, and autonomous RAG pipelines.',
    overview: 'Synthetix AI Labs is seeking an experienced Lead AI / ML Systems Engineer to pioneer multi-agent workflow orchestration, custom fine-tuning routines, and low-latency retrieval pipelines for enterprise clients.',
    responsibilities: [
      'Design and deploy production-grade RAG architectures with hybrid vector/keyword re-ranking mechanisms.',
      'Implement prompt evaluation benches, guardrails, and automated hallucination mitigations.',
      'Optimize model inferencing latencies using TensorRT-LLM and vLLM clusters on GCP/AWS.',
      'Mentor junior ML developers and establish best practices for prompt engineering and model lifecycle management.'
    ],
    qualifications: [
      '5+ years in ML engineering with at least 2 years dedicated to modern LLM APIs, vector stores, and transformer architectures.',
      'Demonstrated expertise in Python, FastAPI, Docker, and distributed AI deployment.',
      'Published projects or open-source contributions in generative AI is highly advantageous.'
    ],
    perks: ['100% remote anywhere in India', 'High equity grant allocation', 'Top-tier M3 Max MacBook Pro provided', 'Health insurance with zero deduction']
  },
  {
    id: 'hs-job-03',
    slug: 'principal-product-designer-design-systems',
    title: 'Principal Product Designer (Design Systems & Web UI)',
    department: 'Design',
    clientName: 'CloudScale SaaS Corp',
    clientIndustry: 'Cloud Infrastructure & DevTools',
    clientLogoBg: 'bg-[#EC4899]',
    clientLogoIcon: 'solar:pallete-2-bold-duotone',
    location: 'Hyderabad, India',
    workMode: 'Hybrid',
    jobType: 'Full Time',
    experienceMin: 6,
    experienceMax: 10,
    ctcMinLpa: 28,
    ctcMaxLpa: 42,
    urgentBackfill: false,
    featured: true,
    noticePeriodRequired: '30 Days',
    primarySkills: ['Figma', 'Design Systems', 'Micro-interactions', 'Design Tokens', 'User Research'],
    secondarySkills: ['Framer Motion', 'Tailwind CSS', 'Accessibility (WCAG 2.1)'],
    postedDaysAgo: 3,
    applicantCount: 29,
    shortDescription: 'Direct the unified design tokens, component library, and telemetry dashboard visuals across multi-cloud consoles.',
    overview: 'CloudScale is looking for a Principal Product Designer to spearhead the evolution of their global design system and deliver breathtaking developer experiences across desktop and cloud interfaces.',
    responsibilities: [
      'Govern and elevate the multi-tier Figma design system across 4 core product pillars.',
      'Create high-fidelity prototypes and motion specifications that guide frontend engineering implementation.',
      'Conduct user interviews with DevOps leads and engineering managers to distill complex cloud monitoring metrics into intuitive visual scorecards.'
    ],
    qualifications: [
      '6+ years of specialized experience designing developer tools, B2B SaaS, or data-dense web platforms.',
      'Mastery of Figma (auto-layout, components, variables, tokens) and modern component frameworks.',
      'Impressive portfolio displaying structured systems thinking, hierarchy, and micro-interaction polish.'
    ],
    perks: ['Hybrid work model (3 days flexible)', 'Comprehensive health and wellness benefits', 'Dedicated annual design conference allowance']
  },
  {
    id: 'hs-job-04',
    slug: 'senior-product-manager-platform-billing',
    title: 'Senior Product Manager (Billing & Subscriptions)',
    department: 'Product',
    clientName: 'Nexus Global Logistics',
    clientIndustry: 'Supply Chain Tech',
    clientLogoBg: 'bg-[#8B5CF6]',
    clientLogoIcon: 'solar:layers-bold-duotone',
    location: 'Mumbai, India',
    workMode: 'Hybrid',
    jobType: 'Full Time',
    experienceMin: 5,
    experienceMax: 8,
    ctcMinLpa: 26,
    ctcMaxLpa: 38,
    urgentBackfill: false,
    featured: false,
    noticePeriodRequired: 'Serving Notice',
    primarySkills: ['Product Strategy', 'Fintech / Billing APIs', 'Stripe / Adyen', 'SQL & Product Analytics', 'PRD Authoring'],
    secondarySkills: ['Mixpanel', 'Jira', 'Agile Scrum'],
    postedDaysAgo: 4,
    applicantCount: 44,
    shortDescription: 'Own the global invoicing engine, multi-currency vendor settlement, and recurring contract workflows.',
    overview: 'Nexus is expanding its core platform product team to lead end-to-end billing capabilities, dynamic vendor credit terms, and automated dispute resolution flows.',
    responsibilities: [
      'Define product roadmaps, requirements (PRDs), and acceptance criteria for milestone-based billing.',
      'Work alongside engineering, legal, and finance stakeholders to build automated revenue reconciliation modules.',
      'Track monetization KPIs, reduce churn by 20%, and improve payment checkout conversion.'
    ],
    qualifications: [
      '5+ years in Product Management with direct exposure to B2B SaaS billing, payment gateways, or ERP invoicing.',
      'Proven analytical ability with SQL and telemetry dashboards.'
    ],
    perks: ['Lucrative annual retention bonus', 'Wellness stipends', 'Hybrid office schedule']
  },
  {
    id: 'hs-job-05',
    slug: 'enterprise-account-executive-saas',
    title: 'Enterprise Account Executive (Strategic Accounts)',
    department: 'Sales',
    clientName: 'HyperStream Technologies',
    clientIndustry: 'Enterprise Software & Cloud',
    clientLogoBg: 'bg-[#F59E0B]',
    clientLogoIcon: 'solar:graph-up-bold-duotone',
    location: 'Gurugram / NCR, India',
    workMode: 'Hybrid',
    jobType: 'Full Time',
    experienceMin: 4,
    experienceMax: 8,
    ctcMinLpa: 22,
    ctcMaxLpa: 34,
    urgentBackfill: true,
    featured: false,
    noticePeriodRequired: '15 Days',
    primarySkills: ['B2B SaaS Sales', 'Enterprise Deal Closing', 'MEDDPICC', 'Salesforce CRM', 'Client Presentations'],
    secondarySkills: ['Account-Based Marketing', 'Contract Negotiation'],
    postedDaysAgo: 5,
    applicantCount: 21,
    shortDescription: 'Drive multi-year enterprise license deals across Fortune 500 corporations and scale regional ARR.',
    overview: 'HyperStream is scaling its enterprise go-to-market squad in NCR. This role owns end-to-end sales pipelines from discovery through multi-stakeholder procurement and legal contract closure.',
    responsibilities: [
      'Prospect, negotiate, and close enterprise deals with average annual contract values (ACV) of $50k - $200k.',
      'Build executive trust with CTOs, VP Human Resources, and procurement leadership.',
      'Collaborate with Solution Architects to run bespoke POCs demonstrating platform ROI.'
    ],
    qualifications: [
      '4+ years closing enterprise SaaS deals in India or APAC with proven quota over-attainment.',
      'Exceptional consultative communication and executive pitching skills.'
    ],
    perks: ['Uncapped performance commissions', 'Car allowance & travel expense coverage', 'Comprehensive family medical plan']
  },
  {
    id: 'hs-job-06',
    slug: 'devops-site-reliability-engineer-aws-k8s',
    title: 'Senior Site Reliability Engineer (AWS & Kubernetes)',
    department: 'Engineering',
    clientName: 'OmniVast Cloud Platforms',
    clientIndustry: 'Data Engineering & Infrastructure',
    clientLogoBg: 'bg-[#2563EB]',
    clientLogoIcon: 'solar:shield-check-bold-duotone',
    location: 'Pune, India',
    workMode: 'Hybrid',
    jobType: 'Full Time',
    experienceMin: 4,
    experienceMax: 7,
    ctcMinLpa: 22,
    ctcMaxLpa: 32,
    urgentBackfill: false,
    featured: false,
    noticePeriodRequired: '30 Days',
    primarySkills: ['AWS', 'Kubernetes (EKS)', 'Terraform', 'Prometheus / Grafana', 'CI/CD GitHub Actions'],
    secondarySkills: ['ArgoCD', 'Python Scripting', 'Bash', 'Security Hardening'],
    postedDaysAgo: 6,
    applicantCount: 31,
    shortDescription: 'Maintain 99.99% uptime across Kubernetes clusters and automate declarative GitOps infrastructure.',
    overview: 'OmniVast is hiring an SRE to manage highly resilient multi-region infrastructure and streamline CI/CD delivery pipelines.',
    responsibilities: [
      'Maintain and tune production AWS EKS clusters, load balancers, and distributed cache layers.',
      'Implement Terraform IAC blueprints and automate rollback pipelines with ArgoCD.',
      'Build real-time monitoring alerts, PagerDuty on-call rotations, and root cause analysis (RCA) reviews.'
    ],
    qualifications: [
      '4+ years operating cloud infrastructure on AWS with production Kubernetes deployment experience.',
      'Solid command of Terraform and observability stacks (Prometheus, Grafana, OpenTelemetry).'
    ],
    perks: ['On-call allowance + comp off days', 'Home office setup allowance', 'Annual skill certification reimbursement']
  }
];
```

---

## 6. Interactive States & Micro-interactions Guide
1. **Card Hover**: 
   - Border transitions from `border-slate-200/80` to `border-blue-200`.
   - Title transitions from `text-slate-900` to `text-blue-600`.
   - Box shadow elevates to `hover:shadow-xl`.
   - Subtitle badge slightly scales (`group-hover:scale-105 transition-transform`).
2. **Filter Chip Toggle**:
   - Smooth `framer-motion` layout transition or Tailwind `transition-all duration-200`.
   - Active chip displays dark badge with high contrast (`bg-slate-900 text-white`).
3. **Quick Apply Action**:
   - Opens slide-in Motion Drawer or centered Modal.
   - Smooth focus trapping, Esc key dismiss, and backdrop blur.
4. **Empty State (Zero Results)**:
   - Friendly neo-clean illustration / Solar icon (`solar:magnifer-bug-linear`).
   - Title: "No open positions match your search criteria".
   - Helper: "Try clearing specific filters or searching for broader terms like 'React' or 'Engineering'."
   - "Reset All Filters" pill button.

---

## 7. Navbar Link Integration Recommendation
In `src/website/components/layout/Navbar.tsx`:
Add a direct pill link in the desktop navigation bar between `About` and `Pricing`:
```tsx
<Link 
  to="/jobs" 
  className={`hover:text-slate-950 px-3.5 py-2 rounded-full transition-all duration-200 ${
    location.pathname === '/jobs' ? 'text-slate-950 bg-slate-100 font-semibold' : 'hover:bg-slate-50'
  }`}
>
  Jobs
  <span className="ml-1.5 px-1.5 py-0.5 rounded-full bg-blue-50 text-[10px] font-bold text-blue-700 border border-blue-200/50">
    Hiring
  </span>
</Link>
```
Also update `Footer.tsx` under Platform / Careers column to point to `/jobs`.
