export const DEPARTMENT_THEMES = {
  Engineering: {
    bg: "bg-blue-50",
    border: "border-blue-200/60",
    text: "text-blue-700",
    dot: "bg-blue-600",
    iconBg: "bg-[#2563EB]",
    icon: "solar:code-2-bold-duotone"
  },
  Product: {
    bg: "bg-purple-50",
    border: "border-purple-200/60",
    text: "text-purple-700",
    dot: "bg-purple-600",
    iconBg: "bg-[#8B5CF6]",
    icon: "solar:layers-bold-duotone"
  },
  Design: {
    bg: "bg-pink-50",
    border: "border-pink-200/60",
    text: "text-pink-700",
    dot: "bg-pink-600",
    iconBg: "bg-[#EC4899]",
    icon: "solar:pallete-2-bold-duotone"
  },
  Sales: {
    bg: "bg-amber-50",
    border: "border-amber-200/60",
    text: "text-amber-800",
    dot: "bg-amber-600",
    iconBg: "bg-[#F59E0B]",
    icon: "solar:graph-up-bold-duotone"
  },
  Operations: {
    bg: "bg-emerald-50",
    border: "border-emerald-200/60",
    text: "text-emerald-700",
    dot: "bg-emerald-600",
    iconBg: "bg-[#10B981]",
    icon: "solar:shield-check-bold-duotone"
  },
  Marketing: {
    bg: "bg-cyan-50",
    border: "border-cyan-200/60",
    text: "text-cyan-800",
    dot: "bg-cyan-600",
    iconBg: "bg-[#06B6D4]",
    icon: "solar:megaphone-bold-duotone"
  }
};
export const MOCK_JOBS = [
  {
    id: "hs-job-01",
    slug: "senior-full-stack-engineer-react-node",
    title: "Senior Full Stack Engineer (React & Node.js)",
    department: "Engineering",
    clientName: "FinVanguard Technologies",
    clientIndustry: "Fintech & Digital Banking",
    partnerAgency: "Apex Talent Partners",
    clientLogoBg: "bg-[#2563EB]",
    clientLogoIcon: "solar:code-2-bold-duotone",
    location: "Bengaluru, India",
    workMode: "Hybrid",
    jobType: "Full Time",
    experienceMin: 4,
    experienceMax: 7,
    ctcMinLpa: 24,
    ctcMaxLpa: 36,
    urgentBackfill: true,
    featured: true,
    noticePeriodRequired: "30 Days",
    primarySkills: ["React", "TypeScript", "Node.js", "PostgreSQL", "Tailwind CSS"],
    secondarySkills: ["Redis", "Docker", "AWS ECS", "GraphQL"],
    postedDaysAgo: 1,
    applicantCount: 38,
    shortDescription: "Architect and scale high-concurrency ledger transaction engines and real-time merchant dashboards.",
    overview: "FinVanguard Technologies is partnering with HireSync and Apex Talent Partners to hire a Senior Full Stack Engineer who will lead the core merchant settlement interface handling $250M+ in quarterly transactions.",
    responsibilities: [
      "Architect robust web applications with TypeScript, React 18, and scalable Node.js microservices.",
      "Optimize database queries and schema designs on PostgreSQL for high throughput transaction pipelines.",
      "Collaborate with UI/UX designers to implement clean, neo-modern interfaces with sub-100ms response latencies.",
      "Participate in sprint code reviews and maintain strict automated test coverage across services."
    ],
    qualifications: [
      "4+ years of hands-on experience building production React and Node.js web applications.",
      "Strong grasp of state management, concurrency, RESTful APIs, and relational database indexing.",
      "Experience with distributed message queues (Kafka, BullMQ, or RabbitMQ) is a strong plus.",
      "B.Tech / B.E. in Computer Science or equivalent practical engineering experience."
    ],
    perks: ["Flexible hybrid work (2 days/week)", "Comprehensive family health cover", "Annual learning & hardware budget", "Quarterly performance bonuses"]
  },
  {
    id: "hs-job-02",
    slug: "lead-ai-ml-engineer-llm-rag",
    title: "Lead AI / ML Systems Engineer (LLM & RAG)",
    department: "Engineering",
    clientName: "Synthetix AI Labs",
    clientIndustry: "Artificial Intelligence & SaaS",
    partnerAgency: "Cognitive Search Consultancies",
    clientLogoBg: "bg-[#8B5CF6]",
    clientLogoIcon: "solar:cpu-bolt-bold-duotone",
    location: "Remote, India",
    workMode: "Remote",
    jobType: "Full Time",
    experienceMin: 5,
    experienceMax: 9,
    ctcMinLpa: 38,
    ctcMaxLpa: 55,
    urgentBackfill: true,
    featured: true,
    noticePeriodRequired: "Immediate",
    primarySkills: ["Python", "LangChain", "FastAPI", "Vector Databases", "PyTorch"],
    secondarySkills: ["LlamaIndex", "vLLM", "Docker", "Kubernetes"],
    postedDaysAgo: 2,
    applicantCount: 52,
    shortDescription: "Build next-generation multi-agent reasoning systems, dynamic embeddings, and autonomous RAG pipelines.",
    overview: "Synthetix AI Labs is seeking an experienced Lead AI / ML Systems Engineer via HireSync and Cognitive Search Consultancies to pioneer multi-agent workflow orchestration, custom fine-tuning routines, and low-latency retrieval pipelines.",
    responsibilities: [
      "Design and deploy production-grade RAG architectures with hybrid vector/keyword re-ranking mechanisms.",
      "Implement prompt evaluation benches, guardrails, and automated hallucination mitigations.",
      "Optimize model inferencing latencies using TensorRT-LLM and vLLM clusters on GCP/AWS.",
      "Mentor junior ML developers and establish best practices for prompt engineering and model lifecycle management."
    ],
    qualifications: [
      "5+ years in ML engineering with at least 2 years dedicated to modern LLM APIs, vector stores, and transformer architectures.",
      "Demonstrated expertise in Python, FastAPI, Docker, and distributed AI deployment.",
      "Published projects or open-source contributions in generative AI is highly advantageous."
    ],
    perks: ["100% remote anywhere in India", "High equity grant allocation", "Top-tier M3 Max MacBook Pro provided", "Health insurance with zero deduction"]
  },
  {
    id: "hs-job-03",
    slug: "principal-product-designer-design-systems",
    title: "Principal Product Designer (Design Systems & Web UI)",
    department: "Design",
    clientName: "CloudScale SaaS Corp",
    clientIndustry: "Cloud Infrastructure & DevTools",
    partnerAgency: "PixelCraft Executive Search",
    clientLogoBg: "bg-[#EC4899]",
    clientLogoIcon: "solar:pallete-2-bold-duotone",
    location: "Hyderabad, India",
    workMode: "Hybrid",
    jobType: "Full Time",
    experienceMin: 6,
    experienceMax: 10,
    ctcMinLpa: 28,
    ctcMaxLpa: 42,
    urgentBackfill: false,
    featured: true,
    noticePeriodRequired: "30 Days",
    primarySkills: ["Figma", "Design Systems", "Micro-interactions", "Design Tokens", "User Research"],
    secondarySkills: ["Framer Motion", "Tailwind CSS", "Accessibility (WCAG 2.1)"],
    postedDaysAgo: 3,
    applicantCount: 29,
    shortDescription: "Direct the unified design tokens, component library, and telemetry dashboard visuals across multi-cloud consoles.",
    overview: "CloudScale SaaS Corp is partnering with PixelCraft Executive Search on HireSync to hire a Principal Product Designer to spearhead the evolution of their global design system.",
    responsibilities: [
      "Govern and elevate the multi-tier Figma design system across 4 core product pillars.",
      "Create high-fidelity prototypes and motion specifications that guide frontend engineering implementation.",
      "Conduct user interviews with DevOps leads and engineering managers to distill complex cloud monitoring metrics into intuitive visual scorecards."
    ],
    qualifications: [
      "6+ years of specialized experience designing developer tools, B2B SaaS, or data-dense web platforms.",
      "Mastery of Figma (auto-layout, components, variables, tokens) and modern component frameworks.",
      "Impressive portfolio displaying structured systems thinking, hierarchy, and micro-interaction polish."
    ],
    perks: ["Hybrid work model (3 days flexible)", "Comprehensive health and wellness benefits", "Dedicated annual design conference allowance"]
  },
  {
    id: "hs-job-04",
    slug: "senior-product-manager-platform-billing",
    title: "Senior Product Manager (Billing & Subscriptions)",
    department: "Product",
    clientName: "Nexus Global Logistics",
    clientIndustry: "Supply Chain Tech",
    partnerAgency: "Stratum HR Solutions",
    clientLogoBg: "bg-[#8B5CF6]",
    clientLogoIcon: "solar:layers-bold-duotone",
    location: "Mumbai, India",
    workMode: "Hybrid",
    jobType: "Full Time",
    experienceMin: 5,
    experienceMax: 8,
    ctcMinLpa: 26,
    ctcMaxLpa: 38,
    urgentBackfill: false,
    featured: false,
    noticePeriodRequired: "Serving Notice",
    primarySkills: ["Product Strategy", "Fintech / Billing APIs", "Stripe / Adyen", "SQL & Product Analytics", "PRD Authoring"],
    secondarySkills: ["Mixpanel", "Jira", "Agile Scrum"],
    postedDaysAgo: 4,
    applicantCount: 44,
    shortDescription: "Own the global invoicing engine, multi-currency vendor settlement, and recurring contract workflows.",
    overview: "Nexus is expanding its core platform product team through Stratum HR Solutions on HireSync to lead end-to-end billing capabilities, dynamic vendor credit terms, and automated dispute resolution flows.",
    responsibilities: [
      "Define product roadmaps, requirements (PRDs), and acceptance criteria for milestone-based billing.",
      "Work alongside engineering, legal, and finance stakeholders to build automated revenue reconciliation modules.",
      "Track monetization KPIs, reduce churn by 20%, and improve payment checkout conversion."
    ],
    qualifications: [
      "5+ years in Product Management with direct exposure to B2B SaaS billing, payment gateways, or ERP invoicing.",
      "Proven analytical ability with SQL and telemetry dashboards."
    ],
    perks: ["Lucrative annual retention bonus", "Wellness stipends", "Hybrid office schedule"]
  },
  {
    id: "hs-job-05",
    slug: "enterprise-account-executive-saas",
    title: "Enterprise Account Executive (Strategic Accounts)",
    department: "Sales",
    clientName: "HyperStream Technologies",
    clientIndustry: "Enterprise Software & Cloud",
    partnerAgency: "Vanguard Recruitment Alliance",
    clientLogoBg: "bg-[#F59E0B]",
    clientLogoIcon: "solar:graph-up-bold-duotone",
    location: "Gurugram, India",
    workMode: "Hybrid",
    jobType: "Full Time",
    experienceMin: 4,
    experienceMax: 8,
    ctcMinLpa: 22,
    ctcMaxLpa: 34,
    urgentBackfill: true,
    featured: false,
    noticePeriodRequired: "15 Days",
    primarySkills: ["B2B SaaS Sales", "Enterprise Deal Closing", "MEDDPICC", "Salesforce CRM", "Client Presentations"],
    secondarySkills: ["Account-Based Marketing", "Contract Negotiation"],
    postedDaysAgo: 5,
    applicantCount: 21,
    shortDescription: "Drive multi-year enterprise license deals across Fortune 500 corporations and scale regional ARR.",
    overview: "HyperStream is scaling its enterprise go-to-market squad in NCR in collaboration with Vanguard Recruitment Alliance on HireSync. This role owns end-to-end sales pipelines from discovery through multi-stakeholder procurement.",
    responsibilities: [
      "Prospect, negotiate, and close enterprise deals with average annual contract values (ACV) of $50k - $200k.",
      "Build executive trust with CTOs, VP Human Resources, and procurement leadership.",
      "Collaborate with Solution Architects to run bespoke POCs demonstrating platform ROI."
    ],
    qualifications: [
      "4+ years closing enterprise SaaS deals in India or APAC with proven quota over-attainment.",
      "Exceptional consultative communication and executive pitching skills."
    ],
    perks: ["Uncapped performance commissions", "Car allowance & travel expense coverage", "Comprehensive family medical plan"]
  },
  {
    id: "hs-job-06",
    slug: "devops-site-reliability-engineer-aws-k8s",
    title: "Senior Site Reliability Engineer (AWS & Kubernetes)",
    department: "Engineering",
    clientName: "OmniVast Cloud Platforms",
    clientIndustry: "Data Engineering & Infrastructure",
    partnerAgency: "CloudNexus Talent Specialists",
    clientLogoBg: "bg-[#2563EB]",
    clientLogoIcon: "solar:shield-check-bold-duotone",
    location: "Pune, India",
    workMode: "Hybrid",
    jobType: "Full Time",
    experienceMin: 4,
    experienceMax: 7,
    ctcMinLpa: 22,
    ctcMaxLpa: 32,
    urgentBackfill: false,
    featured: false,
    noticePeriodRequired: "30 Days",
    primarySkills: ["AWS", "Kubernetes (EKS)", "Terraform", "Prometheus / Grafana", "CI/CD GitHub Actions"],
    secondarySkills: ["ArgoCD", "Python Scripting", "Bash", "Security Hardening"],
    postedDaysAgo: 6,
    applicantCount: 31,
    shortDescription: "Maintain 99.99% uptime across Kubernetes clusters and automate declarative GitOps infrastructure.",
    overview: "OmniVast is hiring an SRE via CloudNexus Talent Specialists on HireSync to manage highly resilient multi-region infrastructure and streamline CI/CD delivery pipelines.",
    responsibilities: [
      "Maintain and tune production AWS EKS clusters, load balancers, and distributed cache layers.",
      "Implement Terraform IAC blueprints and automate rollback pipelines with ArgoCD.",
      "Build real-time monitoring alerts, PagerDuty on-call rotations, and root cause analysis (RCA) reviews."
    ],
    qualifications: [
      "4+ years operating cloud infrastructure on AWS with production Kubernetes deployment experience.",
      "Solid command of Terraform and observability stacks (Prometheus, Grafana, OpenTelemetry)."
    ],
    perks: ["On-call allowance + comp off days", "Home office setup allowance", "Annual skill certification reimbursement"]
  }
];
export const DEPARTMENTS = [
  "All Roles",
  "Engineering",
  "Product",
  "Design",
  "Sales",
  "Operations",
  "Marketing"
];
export const LOCATIONS = [
  "All Locations",
  "Bengaluru, India",
  "Remote (India)",
  "Hyderabad, India",
  "Gurugram, India",
  "Pune, India"
];
export const WORK_MODES = [
  "All",
  "Remote",
  "Hybrid",
  "On-site"
];
export const EXPERIENCE_LEVELS = [
  { label: "All Experience", value: "All" },
  { label: "0 - 2 Yrs (Junior)", value: "0-2" },
  { label: "3 - 5 Yrs (Mid-Level)", value: "3-5" },
  { label: "5 - 8 Yrs (Senior)", value: "5-8" },
  { label: "8+ Yrs (Lead / Staff)", value: "8+" }
];
