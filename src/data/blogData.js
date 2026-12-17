import blogHowAiWorksHero from "../assets/blog/blog-how-ai-works-hero.webp";
import blogHowAiWorksSection1 from "../assets/blog/blog-how-ai-works-section-1.webp";
import blogHowAiWorksSection2 from "../assets/blog/blog-how-ai-works-section-2.webp";
import blogHowAiWorksSection3 from "../assets/blog/blog-how-ai-works-section-3.webp";
import blogSourcing from "../assets/blog/blog-sourcing-automation.webp";
import blogBiasReduction from "../assets/blog/blog-bias-reduction.webp";
import blogBgvCompliance from "../assets/blog/blog-bgv-compliance.webp";
import blogTalentVaults from "../assets/blog/blog-talent-vaults.webp";
import blogCandidateDropout from "../assets/blog/blog-candidate-dropout.webp";
import blogTimeToHire from "../assets/blog/blog-time-to-hire.webp";
import blogInterviewScorecards from "../assets/blog/blog-interview-scorecards.webp";
import blogMilestoneBilling from "../assets/blog/blog-milestone-billing.webp";
export const BLOG_AUTHORS = {
  elena: {
    name: "Elena Rostova",
    role: "Lead Talent AI Architect",
    avatarInitial: "ER",
    credentials: "M.S. in Machine Learning, NLP Fairness Researcher",
    bio: "Elena specializes in semantic vector matching and ethical AI frameworks in enterprise recruitment. She has led candidate intelligence systems for over a decade.",
    linkedIn: "https://www.linkedin.com/company/gahiresync"
  },
  rajesh: {
    name: "Rajesh Varma",
    role: "VP of Enterprise Recruitment Operations",
    avatarInitial: "RV",
    credentials: "15+ Years Agency & Enterprise Staffing Leadership",
    bio: "Rajesh oversees recruitment vendor ecosystems and candidate pipeline architecture, focusing on multi-vendor zero-leak vaults and tenure-based milestone payout economics.",
    linkedIn: "https://www.linkedin.com/company/gahiresync"
  },
  marcus: {
    name: "Dr. Marcus Vance, SPHR",
    role: "Head of People Analytics & Assessment",
    avatarInitial: "MV",
    credentials: "Ph.D. Organizational Psychology, Senior Certified HR Professional",
    bio: "Dr. Vance advises enterprise talent acquisition teams on candidate dropout prevention, structured scorecard calibration, and algorithmic bias elimination.",
    linkedIn: "https://www.linkedin.com/company/gahiresync"
  }
};
export const BLOG_POSTS = [
  {
    id: 0,
    slug: "how-hiresync-ai-works",
    title: "How G A Hiresync\u2019s AI Works Alongside HR Teams to Enhance Hiring, Not Replace It.",
    excerpt: "Hiring the right talent is one of the most important decisions any company can make. Discover how AI automates administrative screening, eliminates unconscious bias, and empowers HR teams to focus on holistic candidate evaluation.",
    image: blogHowAiWorksHero,
    category: "AI Technology",
    badge: "Featured Insight",
    tags: ["AI-HR", "Recruitment Copilots", "Ethical AI", "Talent Sourcing"],
    author: BLOG_AUTHORS.elena.name,
    authorRole: BLOG_AUTHORS.elena.role,
    authorAvatar: BLOG_AUTHORS.elena.avatarInitial,
    authorDetails: BLOG_AUTHORS.elena,
    date: "March 24, 2025",
    isoDate: "2025-03-24T08:00:00Z",
    readTime: "5 min read",
    sectionImages: [blogHowAiWorksSection1, blogHowAiWorksSection2, blogHowAiWorksSection3],
    citations: [
      { title: "Equal Employment Opportunity Commission Guidance on Algorithmic Hiring", source: "EEOC Regulatory Guidelines", url: "https://www.eeoc.gov" },
      { title: "The Future of Human-in-the-Loop AI for Talent Acquisition", source: "Harvard Business Review, 2024" },
      { title: "Standardizing Vector Embeddings for Job Description Matching", source: "IEEE Computational Intelligence Society" }
    ],
    content: `
            <div class="space-y-12 text-neutral-700 leading-relaxed font-normal">
                <!-- Section 1 -->
                <div>
                    <h2 class="text-2xl md:text-3xl font-bold text-neutral-900 mb-5 tracking-tight">The Role of AI in Recruitment</h2>
                    <p class="mb-5 text-base md:text-lg text-neutral-600 leading-relaxed">
                        Hiring the right talent is one of the most important decisions any company can make, and as HR professionals, you know that recruitment is about more than just checking boxes on a resume. It's about finding people who will thrive in your organization, align with your culture, and help drive success.
                    </p>
                    <p class="mb-5 text-base md:text-lg text-neutral-600 leading-relaxed">
                        While technology is changing the recruitment landscape, it\u2019s essential to remember that AI isn\u2019t here to replace human recruiters; it\u2019s here to make your job easier, more efficient, and more insightful. At G A Hiresync, we believe in the power of collaboration\u2014AI and HR teams working together to build the best hiring experience possible.
                    </p>
                    <p class="text-base md:text-lg text-neutral-600 leading-relaxed">
                        With the help of AI, HR professionals can automate repetitive tasks, sift through data faster, and focus on what truly matters: connecting with candidates, evaluating them holistically, and making well-informed decisions. AI is here to complement the invaluable skills and intuition you already bring to the table, enhancing your ability to find the best talent without compromising on the human touch that is so crucial to successful recruitment.
                    </p>
                </div>

                <!-- Visual Section Collage -->
                <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 my-10">
                    <div class="rounded-3xl overflow-hidden shadow-lg border border-neutral-200/80 aspect-[4/3] lg:aspect-auto lg:h-[500px]">
                        <img src="${blogHowAiWorksSection1}" alt="AI Candidate Assessment Dashboard" class="w-full h-full object-cover" />
                    </div>
                    <div class="flex flex-col gap-6 h-full justify-between">
                        <div class="rounded-3xl overflow-hidden shadow-lg border border-neutral-200/80 h-[240px]">
                            <img src="${blogHowAiWorksSection2}" alt="Recruiter Workflow Automation" class="w-full h-full object-cover" />
                        </div>
                        <div class="rounded-3xl overflow-hidden shadow-lg border border-neutral-200/80 h-[240px]">
                            <img src="${blogHowAiWorksSection3}" alt="Predictive Analytics in HR" class="w-full h-full object-cover" />
                        </div>
                    </div>
                </div>

                <!-- Section 2 -->
                <div>
                    <h2 class="text-2xl md:text-3xl font-bold text-neutral-900 mb-5 tracking-tight">Enhancing Recruitment with AI: A Collaborative Approach</h2>
                    <p class="mb-6 text-base md:text-lg text-neutral-600 leading-relaxed">
                        AI and HR collaboration in hiring is not about replacing the human element in recruitment, but rather augmenting it. G A Hiresync\u2019s AI tools are designed to complement human expertise, helping recruiters make more informed decisions faster. Here\u2019s how AI enhances recruitment in a way that allows HR teams to focus on what they do best:
                    </p>

                    <div class="space-y-6">
                        <div class="p-6 rounded-2xl bg-neutral-50 border border-neutral-200/70">
                            <h3 class="text-lg font-bold text-neutral-900 mb-2">1. AI-Powered Candidate Screening</h3>
                            <p class="text-neutral-600 text-sm md:text-base leading-relaxed">
                                One of the most time-consuming tasks for HR teams is sifting through countless resumes and cover letters. AI can quickly analyze resumes and application forms, identifying key skills, experience, and qualifications that match the job description. This AI-assisted recruitment process significantly reduces the time spent on manual screening, allowing recruiters to focus on assessing cultural fit and other subjective aspects that AI simply can\u2019t capture.
                            </p>
                        </div>

                        <div class="p-6 rounded-2xl bg-neutral-50 border border-neutral-200/70">
                            <h3 class="text-lg font-bold text-neutral-900 mb-2">2. Intelligent Candidate Matching</h3>
                            <p class="text-neutral-600 text-sm md:text-base leading-relaxed">
                                AI technology in HR recruitment goes beyond resume screening. AI can match candidates with job opportunities based on skills, experience, and even cultural fit, using sophisticated algorithms. AI helps HR professionals identify the most suitable candidates for a role by evaluating a candidate's history, skills, and behaviors. This AI-driven approach ensures that HR teams focus their efforts on candidates who are most likely to succeed in the role, increasing the chances of a successful hire.
                            </p>
                        </div>

                        <div class="p-6 rounded-2xl bg-neutral-50 border border-neutral-200/70">
                            <h3 class="text-lg font-bold text-neutral-900 mb-2">3. Data-Driven Decision-Making</h3>
                            <p class="text-neutral-600 text-sm md:text-base leading-relaxed">
                                HR professionals make better decisions when they have the right data. AI provides valuable insights by analyzing patterns in candidate applications, interview outcomes, and job performance. These insights can guide HR teams in adjusting their strategies to attract and retain the best talent. The result is a more informed and effective hiring process that helps HR professionals optimize their efforts and improve outcomes.
                            </p>
                        </div>

                        <div class="p-6 rounded-2xl bg-neutral-50 border border-neutral-200/70">
                            <h3 class="text-lg font-bold text-neutral-900 mb-2">4. Bias Reduction</h3>
                            <p class="text-neutral-600 text-sm md:text-base leading-relaxed">
                                AI can help eliminate unconscious bias in the recruitment process. By using data-driven decision-making instead of relying solely on human judgment, AI ensures that candidates are assessed based on their qualifications and experience, rather than subjective factors like gender, age, or ethnicity. This helps create a more inclusive hiring process and fosters diversity within organizations.
                            </p>
                        </div>
                    </div>
                </div>

                <!-- Section 3 -->
                <div>
                    <h2 class="text-2xl md:text-3xl font-bold text-neutral-900 mb-5 tracking-tight">The Human-AI Partnership in Recruitment</h2>
                    <p class="mb-5 text-base md:text-lg text-neutral-600 leading-relaxed">
                        While AI brings efficiency and speed to the recruitment process, it is the human-AI partnership in recruitment that truly makes it effective. At G A Hiresync, we view AI as a partner that amplifies the strengths of human recruiters, rather than replacing them.
                    </p>
                    <p class="text-base md:text-lg text-neutral-600 leading-relaxed">
                        For example, while AI can handle tasks such as resume parsing, candidate matching, and scheduling interviews, human recruiters bring their emotional intelligence, intuition, and experience to the table. Human recruiters are skilled at evaluating candidates\u2019 soft skills, understanding team dynamics, and building relationships that go beyond the resume. These human qualities are critical in assessing whether a candidate will thrive within a company\u2019s culture or be successful in the long term.
                    </p>
                </div>

                <!-- Section 4 -->
                <div>
                    <h2 class="text-2xl md:text-3xl font-bold text-neutral-900 mb-5 tracking-tight">AI to Improve Recruitment Efficiency</h2>
                    <p class="text-base md:text-lg text-neutral-600 leading-relaxed">
                        Recruitment is a dynamic and time-sensitive process, where efficiency can significantly impact an organization\u2019s ability to secure top talent. AI to improve recruitment efficiency ensures that HR teams can move candidates through the hiring pipeline faster, without sacrificing the quality of the decision-making process. AI automates manual tasks such as screening resumes, scheduling interviews, and conducting initial assessments, leaving HR professionals dedicated to high-value strategic hiring decisions.
                    </p>
                </div>

                <!-- Section 5 -->
                <div>
                    <h2 class="text-2xl md:text-3xl font-bold text-neutral-900 mb-5 tracking-tight">The Future of HR with AI Technology</h2>
                    <p class="text-base md:text-lg text-neutral-600 leading-relaxed">
                        The future of HR with AI technology is bright. As AI continues to evolve, its role in recruitment will only expand. AI-driven tools will become more sophisticated, enabling HR teams to work more seamlessly with technology to enhance every stage of the hiring process. At G A Hiresync, our platform is engineered to keep HR teams at the forefront of this revolution.
                    </p>
                </div>

                <!-- Section 6 -->
                <div>
                    <h2 class="text-2xl md:text-3xl font-bold text-neutral-900 mb-5 tracking-tight">AI Recruitment Benefits for HR Professionals</h2>
                    <p class="text-base md:text-lg text-neutral-600 leading-relaxed">
                        The benefits for HR professionals are clear: from reducing time-to-hire to elevating shortlist fidelity, AI transforms how organizations attract talent. Perhaps most importantly, AI equips teams to build stronger, more diverse, and more inclusive organizations while freeing recruiters from repetitive paperwork.
                    </p>
                </div>

                <!-- Conclusion -->
                <div class="p-8 rounded-3xl bg-neutral-900 text-white">
                    <h2 class="text-2xl font-bold text-white mb-4">Conclusion</h2>
                    <p class="text-neutral-300 leading-relaxed text-base md:text-lg">
                        In conclusion, AI is not here to replace human recruiters but to work alongside them to enhance the hiring process. By leveraging AI-assisted tools, HR professionals can automate repetitive tasks, reduce bias, and make better, data-driven decisions. At G A Hiresync, we are committed to helping HR teams harness the power of AI while maintaining the human touch that is so essential to successful recruitment.
                    </p>
                </div>
            </div>
        `
  },
  {
    id: 1,
    slug: "automate-sourcing-pipeline",
    title: "5 Strategies to Automate Your Candidate Sourcing Pipeline in 2026",
    excerpt: "Eliminate tedious manual Boolean strings. Discover how autonomous talent crawlers discover verified profiles across LinkedIn and private talent banks in seconds.",
    image: blogSourcing,
    category: "Recruitment",
    tags: ["Sourcing", "Autonomous Crawlers", "Pipeline Automation"],
    author: BLOG_AUTHORS.rajesh.name,
    authorRole: BLOG_AUTHORS.rajesh.role,
    authorAvatar: BLOG_AUTHORS.rajesh.avatarInitial,
    authorDetails: BLOG_AUTHORS.rajesh,
    date: "March 20, 2025",
    isoDate: "2025-03-20T08:00:00Z",
    readTime: "4 min read"
  },
  {
    id: 2,
    slug: "mitigating-bias-resume-screening",
    title: "Mitigating Bias in Resume Screening with Calibrated Semantic Matching",
    excerpt: "Why keyword-based ATS filters fail qualified candidates and how modern vector-based semantic scoring levels the playing field for diverse talent pools.",
    image: blogBiasReduction,
    category: "AI Technology",
    tags: ["Bias Reduction", "Semantic Search", "Diversity & Inclusion"],
    author: BLOG_AUTHORS.elena.name,
    authorRole: BLOG_AUTHORS.elena.role,
    authorAvatar: BLOG_AUTHORS.elena.avatarInitial,
    authorDetails: BLOG_AUTHORS.elena,
    date: "March 15, 2025",
    isoDate: "2025-03-15T08:00:00Z",
    readTime: "6 min read"
  },
  {
    id: 3,
    slug: "closing-loop-bgv-compliance",
    title: "Closing the Loop on Background Verification: Real-Time BGV Compliance",
    excerpt: "How automated Aadhaar, PAN, degree, and relieving letter audits prevent candidate credential forgery before offer rollout and protect client trust.",
    image: blogBgvCompliance,
    category: "HR Best Practices",
    tags: ["BGV Audit", "Compliance", "Fraud Prevention"],
    author: BLOG_AUTHORS.rajesh.name,
    authorRole: BLOG_AUTHORS.rajesh.role,
    authorAvatar: BLOG_AUTHORS.rajesh.avatarInitial,
    authorDetails: BLOG_AUTHORS.rajesh,
    date: "March 10, 2025",
    isoDate: "2025-03-10T08:00:00Z",
    readTime: "5 min read"
  },
  {
    id: 4,
    slug: "zero-leak-talent-vaults",
    title: "The Future of Agency-Enterprise Collaboration: Zero-Leak Talent Vaults",
    excerpt: "Multi-tenant recruitment architecture that allows competing recruitment vendors to submit profiles without cross-vendor leaks or candidate data theft.",
    image: blogTalentVaults,
    category: "Recruitment",
    tags: ["Data Isolation", "Multi-Tenant", "Enterprise Vaults"],
    author: BLOG_AUTHORS.rajesh.name,
    authorRole: BLOG_AUTHORS.rajesh.role,
    authorAvatar: BLOG_AUTHORS.rajesh.avatarInitial,
    authorDetails: BLOG_AUTHORS.rajesh,
    date: "March 05, 2025",
    isoDate: "2025-03-05T08:00:00Z",
    readTime: "4 min read"
  },
  {
    id: 5,
    slug: "solving-candidate-dropout",
    title: "Solving Candidate Dropout: Predictive Joining Probability & Calibration",
    excerpt: "Anticipate offer rejections before they happen. How machine learning evaluates CTC counter-offers, notice period buyouts, and applicant sentiment.",
    image: blogCandidateDropout,
    category: "HR Best Practices",
    tags: ["Joining Probability", "Candidate Experience", "Offer Stage"],
    author: BLOG_AUTHORS.marcus.name,
    authorRole: BLOG_AUTHORS.marcus.role,
    authorAvatar: BLOG_AUTHORS.marcus.avatarInitial,
    authorDetails: BLOG_AUTHORS.marcus,
    date: "February 28, 2025",
    isoDate: "2025-02-28T08:00:00Z",
    readTime: "5 min read"
  },
  {
    id: 6,
    slug: "reducing-time-to-hire-ai-agents",
    title: "From Requisition to Offer: Reducing Time-to-Hire by 64% with AI Agents",
    excerpt: "Case study on how 13 autonomous AI co-pilots manage JD creation, candidate slot selection, and interview scorecard consolidation autonomously.",
    image: blogTimeToHire,
    category: "AI Technology",
    tags: ["AI Agents", "Velocity", "Case Study"],
    author: BLOG_AUTHORS.elena.name,
    authorRole: BLOG_AUTHORS.elena.role,
    authorAvatar: BLOG_AUTHORS.elena.avatarInitial,
    authorDetails: BLOG_AUTHORS.elena,
    date: "February 20, 2025",
    isoDate: "2025-02-20T08:00:00Z",
    readTime: "7 min read"
  },
  {
    id: 7,
    slug: "technical-interview-scorecards",
    title: "Standardizing Technical Interview Scorecards across Multi-Vendor Panels",
    excerpt: "Achieve objective engineering assessments with structured evaluation rubrics, live coding benchmarks, and centralized panel calibration feedback.",
    image: blogInterviewScorecards,
    category: "Company News",
    tags: ["Scorecards", "Technical Panels", "Evaluation Standards"],
    author: BLOG_AUTHORS.marcus.name,
    authorRole: BLOG_AUTHORS.marcus.role,
    authorAvatar: BLOG_AUTHORS.marcus.avatarInitial,
    authorDetails: BLOG_AUTHORS.marcus,
    date: "February 12, 2025",
    isoDate: "2025-02-12T08:00:00Z",
    readTime: "5 min read"
  },
  {
    id: 8,
    slug: "tenure-milestone-billing-economics",
    title: "Tenure-Based Milestone Billing: Transforming Agency Payout Economics",
    excerpt: "Moving away from manual payment chasing: how automated Day 30, 60, and 90 retention triggers automate invoicing and manage 90-day guarantees.",
    image: blogMilestoneBilling,
    category: "Recruitment",
    tags: ["Fintech", "Billing Automation", "Retention Guarantees"],
    author: BLOG_AUTHORS.rajesh.name,
    authorRole: BLOG_AUTHORS.rajesh.role,
    authorAvatar: BLOG_AUTHORS.rajesh.avatarInitial,
    authorDetails: BLOG_AUTHORS.rajesh,
    date: "February 05, 2025",
    isoDate: "2025-02-05T08:00:00Z",
    readTime: "6 min read"
  }
];
