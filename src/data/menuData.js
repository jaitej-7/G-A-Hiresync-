import AiJobDescriptionSvg from "../assets/Features/AI recuriter tool/Ai JOb descrptiodescription Generator.svg";
import JdParsingSvg from "../assets/Features/AI recuriter tool/jd parshing.svg";
import ContainerSvg from "../assets/Features/AI recuriter tool/Container.svg";
import ResumeParsingSvg from "../assets/Features/AI recuriter tool/Resume parshing.svg";
import SummaryPopupSvg from "../assets/Features/AI recuriter tool/Summery popup.svg";
import CandidateProfileSvg from "../assets/Features/Candidate intelligence/Candidate Profile.svg";
import ResumeBankBuilderSvg from "../assets/Features/Candidate intelligence/Resume Bank builder.svg";
import ResumeBnkSvg from "../assets/Features/Candidate intelligence/Resume Bnk.svg";
import ResumeComparisonSvg from "../assets/Features/Candidate intelligence/Resume Comparison.svg";
import JobPostNegotiationsSvg from "../assets/Features/negotiations/Job post negotiaons.svg";
import TcNegotiationsSvg from "../assets/Features/negotiations/T&c negtiations.svg";
import FunnelAnalysisSvg from "../assets/Features/Recuritement insights/Funnel Analysis.svg";
import HiringAnalyticsSvg from "../assets/Features/Recuritement insights/hiring analytics.svg";
import RecruiterPerformanceSvg from "../assets/Features/Recuritement insights/Recuriter performace.svg";
import HirexaModalPng from "../assets/Features/AI recuriter tool/hirexa-modal.webp";
export const ASSETS = {
  Container: ContainerSvg,
  SummeryPopup: SummaryPopupSvg,
  ResumeParsing: ResumeParsingSvg,
  ResumeBank: ResumeBnkSvg,
  CandProfile: CandidateProfileSvg,
  ResumeComparison: ResumeComparisonSvg,
  AiJobDescription: AiJobDescriptionSvg,
  HirexaModal: HirexaModalPng,
  JdParsing: JdParsingSvg,
  ResumeBankBuilder: ResumeBankBuilderSvg,
  JobPostNegotiations: JobPostNegotiationsSvg,
  TcNegotiations: TcNegotiationsSvg,
  FunnelAnalysis: FunnelAnalysisSvg,
  HiringAnalytics: HiringAnalyticsSvg,
  RecruiterPerformance: RecruiterPerformanceSvg
};
export const menuData = {
  platform: {
    title: "Features",
    items: [
      {
        slug: "jobs",
        title: "Jobs & AI Copilot",
        seoTitle: "Jobs & AI Copilot: AI Job Management | G A Hiresync",
        seoDescription: "Build and parse JDs, align on edits, assign recruiters and track every job with G A Hiresync Jobs & AI Copilot.",
        description: "A slow or unclear job brief delays the whole hire. Jobs & AI Copilot helps you build the JD, agree on changes, assign the right recruiter and follow progress in one place, with Gemini-powered JD and skill creation, PDF and Word JD parsing, AI matching thresholds and a global AI assistant.",
        icon: "solar:document-text-bold-duotone",
        capabilities: [
          {
            title: "Generative JD (Sarathi)",
            description: "Sarathi interacts with you to fill the complete JD form in 3–5 minutes, with built-in JD parsing to extract details from your PDF or Word JD document.",
            icon: "solar:document-text-bold-duotone",
            howItWorks: [
              { label: "Share requirements", text: "Answer guided prompts or upload an existing PDF/Word JD." },
              { label: "Auto-populate", text: "Sarathi extracts skills, experience, and role expectations." },
              { label: "Publish", text: "Review and launch the structured JD in minutes." }
            ],
            whyTeamsUseIt: [
              "Complete JDs in 3–5 minutes",
              "Consistent role structure",
              "No manual copy-pasting from docs"
            ]
          },
          {
            title: "Collaborative JD Edit Requests",
            description: "Help agencies and organizations align on the proper JD with up to 3 structured edit requests after job submission.",
            icon: "solar:pen-new-square-bold-duotone",
            howItWorks: [
              { label: "Request", text: "Propose up to 3 structured edits on a submitted JD." },
              { label: "Review", text: "The client or agency reviews and approves changes." },
              { label: "Align", text: "Recruiters work from the finalized specification." }
            ],
            whyTeamsUseIt: [
              "Clear audit trail of JD changes",
              "Fewer back-and-forth emails",
              "Faster alignment before sourcing"
            ]
          },
          {
            title: "Recruiter Allocation Agent (Yogya)",
            description: "Assistant that suggests the best-fit recruiter for the JD according to past work and current workload.",
            icon: "solar:user-plus-bold-duotone",
            howItWorks: [
              { label: "Analyze", text: "Yogya evaluates recruiter domain history and active workload." },
              { label: "Suggest", text: "Recommends the best-fit recruiter for the open role." },
              { label: "Assign", text: "Managers confirm allocation in one click." }
            ],
            whyTeamsUseIt: [
              "Balanced team workloads",
              "Higher domain-fit assignments",
              "Clearer ownership per role"
            ]
          },
          {
            title: "Market Analysis Agent (Nipuna)",
            description: "Instant executive pulse on job health, acceptance signals, profiles sent, and pending actions.",
            icon: "solar:chart-square-bold-duotone",
            howItWorks: [
              { label: "Scan", text: "Nipuna evaluates role requirements against market signals." },
              { label: "Surface", text: "Highlights job health, acceptance signals, and bottlenecks." },
              { label: "Act", text: "Helps teams calibrate expectations early." }
            ],
            whyTeamsUseIt: [
              "Instant job health visibility",
              "Data-backed requisition calibration",
              "Early bottleneck detection"
            ]
          },
          {
            title: "Job Summary AI (Vivarna)",
            description: "Gives managers an instant overall glance of job progress, profiles sent, pending actions, and closures.",
            icon: "solar:clipboard-list-bold-duotone",
            howItWorks: [
              { label: "Aggregate", text: "Collects live pipeline activity for each open role." },
              { label: "Summarize", text: "Generates a concise status brief for managers." },
              { label: "Follow up", text: "Pinpoints pending actions and next steps." }
            ],
            whyTeamsUseIt: [
              "No manual status reports",
              "Instant manager visibility",
              "Faster follow-up on stalled roles"
            ]
          },
          {
            title: "Global AI Assistant (Mithwa AI)",
            description: "Always-available conversational copilot inside G A Hiresync. Ask natural-language questions about active jobs, live pipeline counts, and role requirements.",
            icon: "solar:chat-round-line-bold-duotone",
            howItWorks: [
              { label: "Ask", text: "Type natural-language questions about jobs, candidates, or pipeline status." },
              { label: "Retrieve", text: "Mithwa AI pulls live workspace context and pending actions." },
              { label: "Act", text: "Get instant answers without digging through multiple tabs." }
            ],
            whyTeamsUseIt: [
              "Faster answers on job status",
              "No manual filter hunting",
              "Always available across the workspace"
            ]
          }
        ],
        featureCards: [
          {
            headerTitle: "GENERATIVE JD & SKILLS",
            heading: "Generative JD Creator",
            bodyText: "Cut job-creation time from 45+ minutes to under 2 minutes. Generate structured job descriptions with auto-generated skill matrices and missing-skill detection.",
            image: ASSETS.AiJobDescription
          },
          {
            headerTitle: "GLOBAL AI ASSISTANT",
            heading: "Hirexa AI Recruiting Assistant",
            bodyText: "Query active jobs and live pipeline metrics in natural language. Check profiles sent, pending actions, selections, and rejections without navigating multiple dashboards.",
            image: ASSETS.HirexaModal
          },
          {
            headerTitle: "JD PARSING & EDIT REQUESTS",
            heading: "Interactive AI Job Description & Edit Workspace",
            bodyText: "Convert unstructured PDF or Word job specs into live G A Hiresync requisitions automatically, and refine salary, skills, or rounds through audited Client\u2013Agency Edit Requests.",
            image: ASSETS.JdParsing
          },
          {
            headerTitle: "THRESHOLD & ACCEPTANCE AI",
            heading: "AI Market Feasibility & Relevance Engine",
            bodyText: "Receive AI Job Post Summaries, Job Acceptance Analysis, and recommended matching score thresholds (e.g., 60% vs 80%) tailored to role complexity.",
            image: ASSETS.SummeryPopup
          }
        ],
        faqs: [
          {
            question: "How does Generative JD (Sarathi) create and parse job descriptions?",
            answer: "Sarathi interacts with you to fill the complete JD form in 3–5 minutes, and includes built-in JD parsing to extract structured requirements directly from uploaded PDF or Word documents."
          },
          {
            question: "How many Collaborative JD Edit Requests are allowed?",
            answer: "Agencies and client organizations can submit up to 3 structured edit requests after job submission, with every change tracked and timestamped."
          },
          {
            question: "How does Recruiter Allocation Agent (Yogya) assign jobs?",
            answer: "Yogya evaluates job requirements against each recruiter's past performance and current workload to recommend the best-fit recruiter."
          },
          {
            question: "What do Nipuna, Vivarna, and Mithwa AI do?",
            answer: "Nipuna provides market standard analysis, Vivarna gives managers an instant overall glance of job progress, and Mithwa AI is your always-available workspace assistant."
          }
        ]},
      {
        slug: "sourcing",
        title: "Talent Intelligence & Sourcing",
        seoTitle: "Talent Intelligence & AI Sourcing Software | G A Hiresync",
        seoDescription: "Build a clean resume bank, search it in plain English and source candidates with AI, job boards and LinkedIn in G A Hiresync.",
        description: "Centralized resume bank with bulk upload, automatic deduplication, plain-English Smart Search, and an AI Online / LinkedIn Sourcing Agent.",
        icon: "solar:database-bold-duotone",
        capabilities: [
          {
            title: "LinkedIn & AI Sourcing (Anvesha)",
            description: "Writing a precise Boolean string takes practice, and one misplaced bracket can hide the right people. Anvesha generates X-Ray and Boolean searches for your role and helps you bring matching profiles into your workspace.",
            icon: "solar:magic-stick-3-bold-duotone",
            howItWorks: [
              { label: "Define the role", text: "Share the skills and requirements you are hiring for." },
              { label: "Generate the search", text: "Anvesha creates X-Ray and Boolean search strings." },
              { label: "Bring in matches", text: "Pull matching candidate profiles from LinkedIn bios into G A Hiresync." }
            ],
            whyTeamsUseIt: [
              "Less time building search strings",
              "Wider reach beyond your existing database",
              "Sourced profiles kept with your other candidates"
            ]
          },
          {
            title: "Smart Search (Drishti)",
            description: "Drishti generates suitable skills for your search, lets you add custom skills, and filters profiles from G A Hiresync's associated agency resume bank with an adjustable AI matching threshold.",
            icon: "solar:magnifer-bold-duotone",
            howItWorks: [
              { label: "Select skills", text: "Use AI-suggested skills or add your own criteria." },
              { label: "Set threshold", text: "Adjust the AI matching threshold for your role." },
              { label: "Filter bank", text: "Surface matching profiles from your resume bank." }
            ],
            whyTeamsUseIt: [
              "Plain-English resume bank search",
              "Adjustable matching precision",
              "Rediscover existing vetted talent"
            ]
          },
          {
            title: "Public Job Board",
            description: "Publish open roles publicly for inbound applications, with candidate profiles automatically allocated to the dedicated recruiter board for filtering.",
            icon: "solar:globe-bold-duotone",
            howItWorks: [
              { label: "Publish", text: "List approved open roles on the Public Job Board." },
              { label: "Collect", text: "Candidates apply directly with their resumes." },
              { label: "Route", text: "Applications flow straight to the recruiter board." }
            ],
            whyTeamsUseIt: [
              "Zero manual applicant entry",
              "Inbound and outbound talent in one place",
              "Cleaner recruiter triage"
            ]
          },
          {
            title: "Direct LinkedIn Job Posting",
            description: "Publish open roles directly to LinkedIn from G A Hiresync and sync inbound applicants into your recruiter workspace.",
            icon: "solar:share-circle-bold-duotone",
            howItWorks: [
              { label: "Connect", text: "Select your approved job requisition." },
              { label: "Post", text: "Publish the role directly to LinkedIn." },
              { label: "Sync", text: "Review inbound applicants inside G A Hiresync." }
            ],
            whyTeamsUseIt: [
              "Faster job distribution",
              "Centralized applicant tracking",
              "No switching between tabs"
            ]
          }
        ],
        featureCards: [
          {
            headerTitle: "ONLINE SOURCING AGENT",
            heading: "Autonomous Sourcing Crawler",
            bodyText: "When an open role needs fresh external profiles fast, discover verified LinkedIn talent and track sourced-profile status directly inside G A Hiresync without external spreadsheets.",
            image: ASSETS.Container
          },
          {
            headerTitle: "RESUME BANK & DEDUPLICATION",
            heading: "G A Hiresync Database",
            bodyText: "Every resume ever sourced becomes a permanent, searchable asset. Built-in deduplication detects existing candidate records and merges or flags duplicates before client submission.",
            image: ASSETS.ResumeBank
          },
          {
            headerTitle: "PLAIN-ENGLISH SMART SEARCH",
            heading: "Smart Database Search & Talent Bank",
            bodyText: "Find matching candidates in natural language with semantic relevance ranking\u2014surfacing qualified talent even when resume wording differs from exact keywords.",
            image: ASSETS.ResumeParsing
          }
        ],
        faqs: [
          {
            question: "How does LinkedIn & AI Sourcing (Anvesha) find candidates?",
            answer: "Anvesha automatically generates X-Ray and Boolean search strings to extract and pull matching candidate profiles from LinkedIn bios directly into G A Hiresync."
          },
          {
            question: "How does Smart Search (Drishti) filter profiles?",
            answer: "Drishti generates suitable skills to filter profiles from G A Hiresync's associated agency resume bank, lets users add custom skills, and provides an adjustable AI matching threshold."
          },
          {
            question: "Where do Public Job Board applications go?",
            answer: "Inbound candidate profiles from the Public Job Board are automatically allocated to the dedicated recruiter board for filtering."
          }
        ]},
      {
        slug: "screening",
        title: "Candidate Screening & Evaluations",
        seoTitle: "AI Candidate Screening and Evaluation | G A Hiresync",
        seoDescription: "Score resumes, run structured interviews with 1\u201310 scorecards and compare candidates side by side with G A Hiresync.",
        description: "Multi-dimensional resume scoring, structured 1\u201310 evaluation scorecards, dedicated Interviewer Conduct Portal, and side-by-side comparison.",
        icon: "solar:user-check-bold-duotone",
        capabilities: [
          {
            title: "AI Screening & Resume Score (Pratibha)",
            description: "Pratibha parses and scores each resume against the JD, telling you whether the profile is properly aligned with the given JD or not.",
            icon: "solar:cpu-bolt-bold-duotone",
            howItWorks: [
              { label: "Upload", text: "Resumes enter from sourcing or applications." },
              { label: "Score", text: "Pratibha checks candidate-to-JD alignment." },
              { label: "Shortlist", text: "Recruiters review fitment scores and advance matches." }
            ],
            whyTeamsUseIt: [
              "Consistent resume evaluation",
              "Faster initial screening",
              "Clear JD alignment visibility"
            ]
          },
          {
            title: "Live Interview Scoring (Prashna)",
            description: "Prashna helps recruiters evaluate candidate technical skills manually, assisted by AI-generated questions tailored to the JD.",
            icon: "solar:clipboard-check-bold-duotone",
            howItWorks: [
              { label: "Prepare", text: "Prashna suggests role-specific technical questions." },
              { label: "Evaluate", text: "Recruiters rate candidate skill sets on a 1–10 rubric." },
              { label: "Record", text: "Structured scores stay attached to the candidate profile." }
            ],
            whyTeamsUseIt: [
              "Structured skill-set evaluation",
              "Human-led scoring with AI question support",
              "Comparable candidate feedback"
            ]
          },
          {
            title: "Resume Comparison (Samiksha)",
            description: "Objective side-by-side comparison of 3 shortlisted candidates across skills, experience, compensation, and evaluation scores.",
            icon: "solar:users-group-two-rounded-bold-duotone",
            howItWorks: [
              { label: "Select", text: "Pick up to 3 shortlisted finalists." },
              { label: "Compare", text: "View skills, experience, compensation, and scores side by side." },
              { label: "Decide", text: "Share clear evidence with hiring managers." }
            ],
            whyTeamsUseIt: [
              "Side-by-side clarity",
              "Faster hiring manager sign-off",
              "No manual comparison spreadsheets"
            ]
          },
          {
            title: "Dedicated Interviewer Portal",
            description: "A focused workspace for panelists to view assigned interviews, review candidate resumes, and submit structured skill scores.",
            icon: "solar:user-check-bold-duotone",
            howItWorks: [
              { label: "Access", text: "Panelists log into their dedicated interview queue." },
              { label: "Review", text: "Check candidate resumes and JD context." },
              { label: "Submit", text: "Record structured evaluation feedback." }
            ],
            whyTeamsUseIt: [
              "Distraction-free panelist workspace",
              "Role-based data isolation",
              "Faster interview feedback turnaround"
            ]
          },
          {
            title: "Gatherly (Live Conduct Workspace)",
            description: "Built-in Gatherly video rooms inside G A Hiresync let teams schedule and conduct interviews in-app, delivering full transcriptions and an AI summary.",
            icon: "solar:videocamera-record-bold-duotone",
            howItWorks: [
              { label: "Schedule", text: "Book live interview rooms inside G A Hiresync." },
              { label: "Conduct", text: "Run video interviews with no separate app required." },
              { label: "Review", text: "Access full transcriptions and AI interview summaries." }
            ],
            whyTeamsUseIt: [
              "No external video app needed",
              "Automatic transcripts and summaries",
              "Interview records kept with the candidate"
            ]
          }
        ],
        featureCards: [
          {
            headerTitle: "AI SCREENING & FITMENT",
            heading: "AI Screening & Resume Fitment Score",
            bodyText: "Auto-screen incoming resumes against job requirements with Pratibha AI Fitment Scoring, and calibrate shortlist quality with structured skill-set evaluations.",
            image: ASSETS.ResumeParsing
          },
          {
            headerTitle: "INTERVIEWER CONDUCT PORTAL",
            heading: "Human Evaluation & Skill Rating Scorecard",
            bodyText: "Engineering leads and hiring managers get a distraction-free Interviewer Portal to review candidate resumes, conduct rounds, and submit structured 1\u201310 competency scorecards\u2014with sensitive billing data hidden.",
            image: ASSETS.CandProfile
          },
          {
            headerTitle: "SIDE-BY-SIDE COMPARISON",
            heading: "3-Candidate Decision Grid",
            bodyText: "Shortlist finalists objectively by comparing skill fit, experience, CTC, and panelist ratings side by side with data-backed justification for clients.",
            image: ASSETS.ResumeComparison
          }
        ],
        faqs: [
          {
            question: "What does the Dedicated Interviewer Portal include?",
            answer: "Technical and hiring interviewers get a focused workspace (Overview, Assigned Interviews, Conduct, and Calendar) to review candidate resumes and submit structured evaluation scorecards without seeing agency commercial or billing data."
          },
          {
            question: "What does the 3-Candidate Compare Matrix evaluate?",
            answer: "It displays a side-by-side comparison across finalists simultaneously\u2014contrasting skill match, experience, current vs. expected CTC, notice period, and structured scorecard ratings."
          }
        ]
      },
      {
        slug: "pipeline",
        title: "Scheduling, Pipeline & Analytics",
        seoTitle: "Hiring Pipeline and Analytics Software | G A Hiresync",
        seoDescription: "Track every candidate from screening to joining, schedule interviews, monitor reconfirmations and analyze your hiring funnel.",
        description: "Multi-stage active pipeline with audited overrides, tabbed role-based interview calendars, candidate reconfirmations, and hiring funnel analytics.",
        icon: "solar:tuning-bold-duotone",
        capabilities: [
          {
            title: "Multi-Stage Pipeline",
            description: "End-to-end pipeline monitoring for every candidate profile from Screening through Joined and Replacement, so you can check any candidate's status at a single glance.",
            icon: "solar:tuning-bold-duotone",
            howItWorks: [
              { label: "Enter", text: "A candidate begins at screening." },
              { label: "Progress", text: "Their stage updates as hiring moves on, with audited overrides for exceptions." },
              { label: "Check", text: "See any candidate's current status at a glance." }
            ],
            whyTeamsUseIt: [
              "No separate tracker to maintain",
              "A record of manual stage overrides",
              "Stalled candidates easier to identify"
            ]
          },
          {
            title: "Candidate Reconfirmations",
            description: "Systematically monitor pre-joining candidate commitment and track hesitation early before the joining date.",
            icon: "solar:check-circle-bold-duotone",
            howItWorks: [
              { label: "Schedule", text: "Trigger structured pre-joining check-ins." },
              { label: "Capture", text: "Record candidate confirmation updates and concerns." },
              { label: "Act", text: "Flag follow-up needs or prepare backups early." }
            ],
            whyTeamsUseIt: [
              "Early visibility into hesitation",
              "Consistent pre-joining follow-up",
              "Fewer last-minute joining surprises"
            ]
          },
          {
            title: "Client & Recruiter Scheduling",
            description: "Schedule and monitor interview bookings across Schedule, Upcoming, Pending, Completed, and Not-Completed tabs for clients and recruiters.",
            icon: "solar:calendar-bold-duotone",
            howItWorks: [
              { label: "Book", text: "Coordinate interview slots across clients and recruiters." },
              { label: "Track", text: "Monitor Pending, Completed, and Not-Completed tabs." },
              { label: "Follow up", text: "Spot missed feedback before pipelines stall." }
            ],
            whyTeamsUseIt: [
              "Role-based calendar clarity",
              "Pending feedback stays visible",
              "Fewer scheduling delays"
            ]
          },
          {
            title: "Hiring Analytics & Outcomes",
            description: "Track funnel drop-off rates, time-to-fill, recruiter outcomes delivered, and historical job delivery for data-driven reviews.",
            icon: "solar:pulse-2-bold-duotone",
            howItWorks: [
              { label: "Measure", text: "Capture stage conversion, time-to-fill, and closure metrics." },
              { label: "Compare", text: "Review recruiter outcomes and historical job delivery." },
              { label: "Improve", text: "Use funnel data to refine sourcing and screening." }
            ],
            whyTeamsUseIt: [
              "Reviews backed by data",
              "Clearer funnel drop-off visibility",
              "Measurable recruiter outcomes"
            ]
          }
        ],
        featureCards: [
          {
            headerTitle: "PIPELINE & RECONFIRMATIONS",
            heading: "Automated Candidate Pipeline Telemetry",
            bodyText: "Monitor Screening, Round 1, Round 2, Offered, Joined, and Dropped stages in real time\u2014with Mandatory Override controls and pre-joining Candidate Reconfirmations to protect offer-to-joining ratios.",
            image: ASSETS.FunnelAnalysis
          },
          {
            headerTitle: "TABBED INTERVIEW CALENDARS",
            heading: "Automated Interview Scheduling",
            bodyText: "Eliminate scheduling chaos with role-specific calendars and Schedule, Upcoming, Pending, Completed, and Not-Completed tabs so overdue interviewer feedback is never missed.",
            image: ASSETS.CandProfile
          },
          {
            headerTitle: "ANALYTICS & RECRUITER OUTCOMES",
            heading: "Recruiter Delivery & Allocation Matrix",
            bodyText: "Measure stage-by-stage funnel drop-offs, time-to-fill, and individual recruiter outcomes delivered\u2014giving leadership objective metrics for coaching and client QBRs.",
            image: ASSETS.HiringAnalytics
          }
        ],
        faqs: [
          {
            question: "How do Candidate Reconfirmations prevent offer-to-joining drop-offs?",
            answer: "While offered candidates serve notice periods, recruiters run scheduled reconfirmation checkpoints inside G A Hiresync to track commitment and surface any hesitation early before a no-show occurs."
          },
          {
            question: "How do Unified Role-Based Interview Calendars prevent missed feedback?",
            answer: "Recruiters, Agency Managers, Clients, and Interviewers each get tailored calendar views plus tabbed interview lists (Upcoming, Pending, Completed, Not Completed) that immediately highlight overdue scorecards."
          },
          {
            question: "What do Hiring Analytics and Recruiter Outcomes measure?",
            answer: "Leadership gets real-time funnel conversion rates, stage-by-stage drop-off analysis, time-to-fill trends, and per-recruiter submission, interview, and closure metrics for performance reviews and client QBRs."
          }
        ]
      },
      {
        slug: "network",
        title: "Agency\u2013Client Network & Comms",
        heroTitle: "One Collaboration Platform for\nRecruitment Agencies and Clients",
        seoTitle: "Agency and Client Collaboration Platform | G A Hiresync",
        seoDescription: "Connect agencies and employers, agree terms digitally, chat in real time and get instant hiring alerts with G A Hiresync.",
        description: "One collaboration platform for recruitment agencies and clients, bringing together six-role portals, digital T&C negotiation with Yuktha AI analysis, in-app chat, Public Job Board, Shared Views, and Admin controls.",
        howItWorks: [
          { label: "Connect", text: "Join agencies and organizations using partner codes and invitations." },
          { label: "Agree", text: "Negotiate and formalize terms in-app." },
          { label: "Communicate", text: "Chat and receive instant notifications." },
          { label: "Support", text: "Raise and track issues through G A GRID ticketing." }
        ],
        whyTeamsUseIt: [
          "Both sides work from shared information",
          "Terms recorded with version history",
          "Fewer missed updates"
        ],
        icon: "solar:buildings-3-bold-duotone",
        capabilities: [
          {
            title: "Agency\u2013Enterprise Connection & Community",
            description: "Onboarding a new hiring partner can take weeks of emails before the first profile arrives. In G A Hiresync, companies connect with agencies using unique partner codes, and agencies can invite clients to collaborate and proceed directly to digital terms and conditions.",
            icon: "solar:users-group-two-rounded-bold-duotone",
            howItWorks: [
              { label: "Share a code or invite", text: "A company enters an agency\u2019s partner code, or an agency invites a client." },
              { label: "Connect", text: "The two organizations link up in the platform." },
              { label: "Agree terms", text: "They proceed directly to digital terms and conditions." }
            ],
            whyTeamsUseIt: [
              "Quicker partner onboarding",
              "A controlled way to connect",
              "One path from introduction to agreement"
            ]
          },
          {
            title: "Digital T&C & Negotiation (Yuktha)",
            description: "Terms traded as email attachments leave room for disputes about which version was agreed. Yuktha helps agencies and organizations formalize fees, payment terms, and replacement clauses in one place, with version tracking and AI Negotiation Analysis to surface alignment gaps.",
            icon: "solar:hand-money-bold-duotone",
            howItWorks: [
              { label: "Propose terms", text: "Set out fees, payment terms and replacement clauses." },
              { label: "Negotiate", text: "Exchange changes, with every version tracked." },
              { label: "Close the gaps", text: "AI Negotiation Analysis shows where the two sides are not yet aligned." }
            ],
            whyTeamsUseIt: [
              "A clear record of changes",
              "Disagreements surfaced early",
              "Terms kept alongside the hiring work"
            ]
          },
          {
            title: "Support Ticketing with G A GRID",
            description: "A concern mentioned in a chat is easily forgotten. G A Hiresync integrates with G A GRID so customer teams can raise, track, and resolve issues across all user roles with full ticket history.",
            icon: "solar:ticket-bold-duotone",
            howItWorks: [
              { label: "Raise", text: "A user logs a concern or issue." },
              { label: "Track", text: "The team follows the ticket\u2019s progress." },
              { label: "Resolve", text: "The issue is addressed and closed." }
            ],
            whyTeamsUseIt: [
              "Issues do not get lost",
              "Clear follow-up for every role",
              "A history of what was raised"
            ]
          },
          {
            title: "In-App Chat",
            description: "Scrolling through personal chat apps to find a decision about a candidate wastes time. G A Hiresync gives recruiters, agencies, and clients real-time messaging linked directly to your hiring workflows.",
            icon: "solar:chat-round-dots-bold-duotone",
            howItWorks: [
              { label: "Open the context", text: "Start from the relevant hiring activity." },
              { label: "Message", text: "Talk to recruiters, agencies or clients in real time." },
              { label: "Follow up", text: "Keep the discussion with the work it relates to." }
            ],
            whyTeamsUseIt: [
              "Context stays with the conversation",
              "Faster clarifications",
              "Less reliance on outside chat apps"
            ]
          },
          {
            title: "Real-Time Notifications",
            description: "Delays often start with an update nobody saw. G A Hiresync sends instant alerts for submissions, interview updates, approvals, and candidate milestones so the right people know when something needs attention.",
            icon: "solar:bell-bold-duotone",
            howItWorks: [
              { label: "Something happens", text: "A profile is submitted, an interview changes or an approval comes through." },
              { label: "You are alerted", text: "The notification arrives instantly." },
              { label: "You act", text: "Respond before the delay grows." }
            ],
            whyTeamsUseIt: [
              "Faster responses",
              "Less manual status chasing",
              "Visibility of key candidate milestones"
            ]
          },
          {
            title: "Reopened Job Candidate Outreach",
            description: "People who applied before already know the role. When a job is reopened, G A Hiresync sends automated reminder emails inviting past applicants to update and resubmit their resumes in the portal.",
            icon: "solar:letter-bold-duotone",
            howItWorks: [
              { label: "Reopen", text: "The job is opened again." },
              { label: "Notify", text: "Past applicants receive an automated reminder email." },
              { label: "Resubmit", text: "Interested candidates update their resumes in the portal." }
            ],
            whyTeamsUseIt: [
              "A head start on the candidate list",
              "Current resumes instead of old files",
              "No manual follow-up emails"
            ]
          }
        ],
        featureCards: [
          {
            headerTitle: "SIX-ROLE ARCHITECTURE",
            heading: "Recruitment Vendor & Client Connection",
            bodyText: "Purpose-built portals for Agencies, Clients, Recruiters, Interviewers, Candidates, and Accountants\u2014backed by real-time in-app chat, notifications, and zero-login shared shortlist views.",
            image: ASSETS.Container
          },
          {
            headerTitle: "T&C & NEGOTIATIONS",
            heading: "Recruitment Vendor Manager Approval & Change Requests",
            bodyText: "Formalize placement fees, warranty clauses, and payment schedules digitally before hiring begins. Use AI Negotiation Analysis to surface friction points and approve terms with a full audit trail.",
            image: ASSETS.TcNegotiations
          },
          {
            headerTitle: "AI RECRUITER ASSIGNMENT",
            heading: "Recruiter Assignment & Replacement Allocation",
            bodyText: "Match incoming client requisitions to the best-suited recruiter using AI assignment suggestions based on domain history and live bandwidth, plus instant priority backfill reallocation.",
            image: ASSETS.RecruiterPerformance
          }
        ],
        faqs: [
          {
            question: "How does the Six-Role Architecture keep data isolated across stakeholders?",
            answer: "G A Hiresync provides dedicated layouts and strict role-based access control for Agencies, Clients, Recruiters, Interviewers, Candidates, and Accountants. Interviewers only see scheduled rounds and resumes\u2014never agency billing\u2014while competing agencies remain strictly isolated."
          },
          {
            question: "How do Agency\u2013Organization Terms & Conditions (T&C) and Change Requests work?",
            answer: "Before hiring begins, agencies and corporate clients formalize commission fees, payment terms, and replacement guarantees inside the T&C module. If any term needs adjustment, managers raise structured in-app Change Requests (CRs) with AI Negotiation Analysis and a timestamped audit trail."
          },
          {
            question: "What do Platform Admin Controls & Public Views provide?",
            answer: "Super-admins monitor platform revenue, user feedback, support tickets, and engagement tools centrally, while teams publish open roles to the Public Job Board and share zero-login shortlist views with executives."
          },
          {
            question: "What is a partner code and can agencies invite their own clients?",
            answer: "A partner code is a unique code used to connect a company with a specific agency. Agencies can also invite their own clients to collaborate, and both sides proceed directly to digital terms and conditions."
          },
          {
            question: "Is Yuktha AI Negotiation Analysis legal advice?",
            answer: "No. Yuktha AI highlights alignment gaps across fees, payment terms, and replacement clauses. Always have a qualified person review agreements before accepting them."
          },
          {
            question: "What is G A GRID?",
            answer: "G A GRID is the support ticketing system integrated with G A Hiresync, allowing users across all roles to raise, track, and resolve issues with full history."
          },
          {
            question: "How does Reopened Job Candidate Outreach work?",
            answer: "When a job is reopened, G A Hiresync sends automated reminder emails inviting past applicants to update and resubmit their resumes in the portal—ensuring privacy notices and applicant opt-out preferences are respected."
          }
        ]
      },
      {
        slug: "billing",
        title: "Post-Hire, Replacements & AI Credits",
        seoTitle: "Post-Hire and Replacement Management | G A Hiresync",
        seoDescription: "Collect candidate documents before or after offer release, track replacements under agreed terms and monitor AI credit usage.",
        description: "Candidate document collection before or after offer release, post-hire replacement monitoring under agreed terms, and transparent AI credit usage tracking.",
        icon: "solar:hand-money-bold-duotone",
        capabilities: [
          {
            title: "Document Collection",
            description: "G A Hiresync helps you collect candidate documents before or after offer release in one organized place.",
            icon: "solar:folder-with-files-bold-duotone",
            howItWorks: [
              { label: "Request", text: "Request required documents before or after releasing the offer." },
              { label: "Collect", text: "Gather the required onboarding documents in-app." },
              { label: "Organize", text: "Keep everything structured before the joining date." }
            ],
            whyTeamsUseIt: [
              "No searching through inboxes",
              "Missing documents easier to spot",
              "Smoother preparation for joining"
            ]
          },
          {
            title: "Replacement Tracking",
            description: "Monitor post-hire candidate replacements strictly based on the agreed terms and conditions between agencies and enterprises.",
            icon: "solar:shield-check-bold-duotone",
            howItWorks: [
              { label: "Track", text: "Monitor active placements against agreed replacement periods." },
              { label: "Flag", text: "Log replacement cases when a candidate exits early." },
              { label: "Reopen", text: "Reallocate or reopen the mandate under agreed terms." }
            ],
            whyTeamsUseIt: [
              "Replacements tied to agreed terms",
              "Clear post-placement accountability",
              "No manual spreadsheet tracking"
            ]
          },
          {
            title: "AI Credits Monitoring",
            description: "Track how many AI credits your team spends, which actions and agents consume them, and manage credit usage clearly.",
            icon: "solar:cpu-bolt-bold-duotone",
            howItWorks: [
              { label: "Monitor", text: "View available AI credits and live consumption." },
              { label: "Break down", text: "See which agents and actions used credits." },
              { label: "Manage", text: "Plan usage across your recruitment team." }
            ],
            whyTeamsUseIt: [
              "Clear visibility of AI usage",
              "Transparent credit attribution",
              "Predictable team consumption"
            ]
          }
        ],
        featureCards: [
          {
            headerTitle: "POST-HIRE INTAKE",
            heading: "Candidate Document Collection & Intake",
            bodyText: "Collect candidate identification, educational certificates, and relieving letters in one structured intake hub ready for enterprise onboarding teams.",
            image: ASSETS.CandProfile
          },
          {
            headerTitle: "ACCOUNTANT PORTAL & CREDITS",
            heading: "Automated Milestone Tenure Billing",
            bodyText: "Separate financial operations cleanly into a dedicated Accountant Portal with multi-role invoice tracking, AI Credits subscription checkout, and manager-controlled AI credit allotment.",
            image: ASSETS.JobPostNegotiations
          },
          {
            headerTitle: "REPLACEMENTS & REOPEN JOBS",
            heading: "90-Day Replacement Guarantee",
            bodyText: "If a newly joined candidate exits within the guarantee window, clients trigger structured replacement requests and agencies reopen jobs seamlessly without rebuilding the requisition.",
            image: ASSETS.Container
          },
          {
            headerTitle: "SUPPORT TICKETING WITH G A GRID",
            heading: "Support & Commercial Dispute Ticket Center",
            bodyText: "Built-in internal and external ticketing lets candidates, clients, and agencies raise operational or billing tickets directly from their dashboard for fast SLA resolution.",
            image: ASSETS.TcNegotiations
          }
        ],
        faqs: [
          {
            question: "How does post-offer Document Collection work?",
            answer: "After offer acceptance, G A Hiresync helps you collect candidate documents in one structured, organized place ready for onboarding."
          },
          {
            question: "How does Replacement Tracking work?",
            answer: "G A Hiresync monitors post-hire candidate replacements strictly based on the agreed terms and conditions between agencies and enterprises."
          },
          {
            question: "How does AI Credits Monitoring work?",
            answer: "You can track exactly how many AI credits your team spends, which actions and AI agents consume them, and manage credit usage clearly."
          }
        ]
      }
    ]
  },
  solutions: {
    title: "Solutions by Stakeholder",
    items: [
      {
        slug: "recruitment-vendors",
        title: "For Recruitment Vendors",
        seoTitle: "Recruitment Agency Software for Vendors | G A Hiresync",
        seoDescription: "Manage clients, terms, sourcing, screening and replacements in one recruitment agency software. Book a guided G A Hiresync walkthrough today.",
        badge: "Agency & Headhunters",
        headline: "Recruitment Agency Software That Runs Your Pipeline in One Workspace",
        subheadline: "Connect with enterprise clients, agree terms, assign mandates and track every candidate from sourcing to post-hire replacement. Built for recruitment agencies and headhunters.",
        description: "Monetize talent pools, accelerate candidate submissions, and automate placement milestone collections.",
        icon: "solar:buildings-3-bold-duotone",
        stats: [
          { tag: "Protection", value: "100%", label: "Submission Ownership Lock", subtext: "Cryptographic submittal timestamp guarantees fee attribution." },
          { tag: "Turnaround", value: "< 24 Hrs", label: "Client Feedback SLA", subtext: "Direct integration into client review stages eliminates ghosting." },
          { tag: "Billing", value: "30-60-90", label: "Automated Milestone Triggers", subtext: "Invoices dispatch automatically as candidate tenure is verified." }
        ],
        capabilities: [
          {
            title: "Digital T&C Negotiation (Yuktha)",
            description: "Negotiate commercial fees, payment timelines, and replacement clauses digitally with Yuktha AI.",
            icon: "solar:document-text-bold-duotone"
          },
          {
            title: "LinkedIn X-Ray Sourcing (Anvesha)",
            description: "Discover passive LinkedIn talent using automated X-Ray and Boolean search strings.",
            icon: "solar:magnifer-bold-duotone"
          },
          {
            title: "Smart Search (Drishti)",
            description: "Run plain-English smart search across your private deduplicated resume bank.",
            icon: "solar:database-bold-duotone"
          },
          {
            title: "3-Candidate Compare (Samiksha)",
            description: "Present side-by-side candidate comparisons across skills, compensation, and fitment.",
            icon: "solar:chart-square-bold-duotone"
          },
          {
            title: "Live Interview Scoring (Prashna)",
            description: "Capture calibrated 1–10 skill scores and structured interview feedback inside Gatherly.",
            icon: "solar:microphone-3-bold-duotone"
          },
          {
            title: "Document Collection & Replacement Tracking",
            description: "Collect post-offer candidate documents and enforce replacements strictly under agreed terms.",
            icon: "solar:folder-check-bold-duotone"
          },
          {
            title: "Agency–Enterprise Connection",
            description: "Invite enterprise clients to collaborate, formalize placement fees and replacement clauses in-app, and use Yuktha AI Negotiation Analysis to surface alignment gaps.",
            icon: "solar:hand-money-bold-duotone"
          },
          {
            title: "Recruiter Allocation (Yogya)",
            description: "Auto-allocate mandates to best-fit recruiters with Yogya, extract passive LinkedIn profiles with Anvesha, and filter your resume bank with Drishti Smart Search.",
            icon: "solar:users-group-two-rounded-bold-duotone"
          },
          {
            title: "AI Fitment & Screening (Pratibha)",
            description: "Score resume-to-JD alignment with Pratibha, capture 1–10 skill scores with Prashna, and present side-by-side candidate comparisons with Samiksha.",
            icon: "solar:shield-check-bold-duotone"
          },
          {
            title: "Multi-Stage Pipeline Tracking",
            description: "Monitor every candidate from Screening to Joined, collect post-offer documents, and manage replacements strictly under agreed terms.",
            icon: "solar:tuning-bold-duotone"
          }
        ],
        workflowSteps: [
          { step: "01", title: "Connect and agree terms", description: "Invite enterprise clients, formalize fees and replacement clauses with Yuktha and assign mandates with Yogya.", icon: "solar:lock-keyhole-bold" },
          { step: "02", title: "Source and shortlist", description: "Find passive talent with Anvesha, search your private resume bank with Drishti and assess finalists with Pratibha and Samiksha.", icon: "solar:magnifer-bold" },
          { step: "03", title: "Deliver and manage post-hire", description: "Track interview stages to Joined, re-engage past applicants when jobs reopen, collect documents and manage replacements.", icon: "solar:check-circle-bold" }
        ],
        featureCards: [
          {
            headerTitle: "DATA ISOLATION",
            heading: "G A Hiresync Database",
            bodyText: "Zero cross-vendor data leaks. Even if multiple vendors interact with the same candidate profile, your interview notes, candidate communications, and submission records stay completely sequestered in your private vault.",
            image: ASSETS.ResumeBank
          },
          {
            headerTitle: "IMMUTABLE OWNERSHIP",
            heading: "Recruitment Vendor & Client Connection",
            bodyText: "Lock candidate submittal rights with cryptographic timestamps. Avoid fee disputes across multi-agency mandates with transparent ownership ledger tracking.",
            image: ASSETS.TcNegotiations
          },
          {
            headerTitle: "COMMERCIAL PROTECTION",
            heading: "Recruitment Vendor Manager Approval & Change Requests",
            bodyText: "Review commission structures and guarantee terms directly in-app. Request structured Change Requests (CRs) in one click without back-and-forth emails.",
            image: ASSETS.TcNegotiations
          },
          {
            headerTitle: "PLACEMENT SETTLEMENT",
            heading: "Automated Milestone Tenure Billing",
            bodyText: "Invoices generate automatically at candidate retention milestones (Day 30, 60, 90) linked with verified HR payroll feeds, ensuring prompt payments.",
            image: ASSETS.TcNegotiations
          }
        ],
        faqs: [
          {
            question: "How is candidate ownership guaranteed if two vendors submit the same profile?",
            answer: "G A Hiresync logs verified cryptographic timestamps for every candidate submittal. The first vendor to submit an approved candidate receives exclusive representation for that mandate within the agreed SLA window."
          },
          {
            question: "Can clients or other agencies see my candidate notes or pricing?",
            answer: "Never. Your talent vault is isolated with multi-tenant encryption. Clients only see candidate details you choose to submit, and other agencies have zero visibility into your talent pipeline."
          },
          {
            question: "How do agencies connect with enterprise clients and set terms?",
            answer: "Agencies invite clients or connect via unique partner codes, then formalize fee structures and replacement clauses in-app with Yuktha AI Negotiation Analysis."
          }
        ]
      },
      {
        slug: "enterprises",
        title: "For Enterprise Talent Teams",
        seoTitle: "Vendor Management for Hiring Teams | G A Hiresync",
        seoDescription: "Manage every recruitment agency in one workspace. Compare candidates, track hiring stages and monitor replacements. Book a G A Hiresync walkthrough.",
        badge: "In-House TA & HR Leaders",
        headline: "Manage Every Recruitment Vendor in One Workspace",
        subheadline: "Replace scattered email submissions and delayed interviews with one view of your agencies, candidates and hiring stages. Built for in-house talent acquisition and HR leaders.",
        description: "Calibrate job requirements, benchmark multiple vendors, and shortlist top talent in record time.",
        icon: "solar:city-bold-duotone",
        stats: [
          { tag: "Velocity", value: "48 Hours", label: "Shortlist Turnaround", subtext: "Average time from requisition broadcast to approved candidate shortlists." },
          { tag: "Efficiency", value: "94%", label: "First-Round Approval Fit", subtext: "Hiring managers accept 9 out of 10 submitted candidates on initial review." },
          { tag: "Control", value: "0 Inboxes", label: "Zero Email Clutter", subtext: "All vendor submittals, scorecards, and scheduling consolidated in-app." }
        ],
        capabilities: [
          {
            title: "Generative JD (Sarathi)",
            description: "Create complete, structured JDs in 3–5 minutes with Sarathi (or parse uploaded docs), and request up to 3 post-submission JD edits.",
            icon: "solar:document-add-bold-duotone"
          },
          {
            title: "Agency–Enterprise Connection",
            description: "Connect with preferred recruitment agencies using unique partner codes and formalize terms and conditions cleanly in-app.",
            icon: "solar:users-group-two-rounded-bold-duotone"
          },
          {
            title: "Market Analysis (Nipuna)",
            description: "Benchmark compensation and talent supply with Nipuna, then review side-by-side 3-candidate comparisons from Samiksha.",
            icon: "solar:cpu-bolt-bold-duotone"
          },
          {
            title: "Replacement Tracking",
            description: "Monitor interview scheduling, funnel outcomes, post-offer document collection, and replacement guarantees under agreed terms.",
            icon: "solar:chart-2-bold-duotone"
          }
        ],
        workflowSteps: [
          { step: "01", title: "Draft and connect", description: "Create job descriptions in minutes with Sarathi and connect with agencies using unique partner codes.", icon: "solar:plain-bold" },
          { step: "02", title: "Compare and interview", description: "Review Pratibha fitment scores, Samiksha three-candidate comparisons and Gatherly AI interview summaries.", icon: "solar:magnifer-bold" },
          { step: "03", title: "Hire, collect and monitor", description: "Track every stage to Joined, collect onboarding documents and monitor replacement terms.", icon: "solar:calendar-date-bold" }
        ],
        featureCards: [
          {
            headerTitle: "MULTI-VENDOR SHORTLISTS",
            heading: "3-Candidate Decision Grid",
            bodyText: "Put finalists side by side with automated scoring against enterprise job requirements, evaluating compensation, notice buyouts, and technical depth.",
            image: ASSETS.ResumeComparison
          },
          {
            headerTitle: "INTELLIGENT PRE-SCREENING",
            heading: "AI Screening & Resume Fitment Score",
            bodyText: "Auto-screen incoming candidate resumes with multi-dimensional match algorithms and objective fitment ratings across all participating agencies.",
            image: ASSETS.CandProfile
          },
          {
            headerTitle: "NETWORK ORCHESTRATION",
            heading: "Recruitment Vendor & Client Connection",
            bodyText: "Manage all approved staffing partners from one centralized console. Track placement SLAs, tier assignments, and active submittals with full visibility.",
            image: ASSETS.Container
          },
          {
            headerTitle: "STRUCTURED EVALUATION",
            heading: "Human Evaluation & Skill Rating Scorecard",
            bodyText: "Equip interview panelists with domain-specific evaluation rubrics, capturing objective competency scores without bias.",
            image: ASSETS.CandProfile
          }
        ],
        faqs: [
          {
            question: "How does G A Hiresync eliminate agency submittal clutter?",
            answer: "All invited vendors submit through dedicated partner portals. Submissions are instantly matched against your calibrated parameters, deduplicated against existing database records, and pre-ranked for panel review."
          },
          {
            question: "Can our existing ATS (Greenhouse, Lever, Workday) sync with G A Hiresync?",
            answer: "Contact our team about your ATS before you buy. We will confirm what can be connected and how."
          },
          {
            question: "Does AI decide whom to hire?",
            answer: "No. Match scores and comparisons support your panel, and your team makes the decision."
          }
        ]
      },
      {
        slug: "interviewers",
        title: "For Interviewers & Hiring Panels",
        seoTitle: "Structured Interview Software for Panels | G A Hiresync",
        seoDescription: "Give interview panels one workspace for schedules, resumes, live Gatherly interviews, AI summaries and 1–10 scorecards. Book a walkthrough.",
        badge: "Technical & Functional Panels",
        headline: "Structured Interview Software for Hiring Panels",
        subheadline: "Give panelists one focused workspace with assigned interviews, resumes, live Gatherly interviews, AI summaries and 1–10 skill scoring.",
        description: "Distraction-free interview portal with Gatherly live conduct, AI summaries, and structured 1–10 skill scoring.",
        icon: "solar:users-group-rounded-bold-duotone",
        stats: [
          { tag: "Focus", value: "1 Portal", label: "Distraction-Free Workspace", subtext: "View assigned interviews, resumes, and scorecards in one clean view." },
          { tag: "Clarity", value: "1–10", label: "Structured Skill Scoring", subtext: "Evaluate candidates objectively with Prashna competency rubrics." },
          { tag: "Recall", value: "100%", label: "AI Interview Summaries", subtext: "Gatherly captures full transcriptions and structured AI summaries." }
        ],
        capabilities: [
          {
            title: "Dedicated Interviewer Portal",
            description: "Distraction-free workspace for panelists to view assigned interviews, review candidate resumes, and score candidate skills.",
            icon: "solar:user-check-rounded-bold-duotone"
          },
          {
            title: "Gatherly (Live Conduct Workspace)",
            description: "Built-in Gatherly integration inside G A Hiresync to conduct interviews, record full transcriptions, and generate AI interview summaries.",
            icon: "solar:videocamera-record-bold-duotone"
          },
          {
            title: "Live Interview Scoring (Prashna)",
            description: "Score candidate skills on a structured 1–10 scale with AI-generated role-specific interview questions from Prashna.",
            icon: "solar:clipboard-check-bold-duotone"
          },
          {
            title: "Client & Recruiter Scheduling",
            description: "Stay aligned on Schedule, Upcoming, Pending, Completed, and Not-Completed interview bookings in real time.",
            icon: "solar:calendar-bold-duotone"
          }
        ],
        workflowSteps: [
          { step: "01", title: "Prepare", description: "Open the Interviewer Portal to see upcoming slots, resumes and Prashna's AI interview questions.", icon: "solar:document-text-bold" },
          { step: "02", title: "Conduct", description: "Run the interview in Gatherly inside G A Hiresync, with live transcription and an AI summary.", icon: "solar:videocamera-bold" },
          { step: "03", title: "Score", description: "Submit 1–10 skill ratings while the conversation is fresh, so recruiters and clients can act.", icon: "solar:check-square-bold" }
        ],
        featureCards: [
          {
            headerTitle: "INTERVIEWER WORKSPACE",
            heading: "Dedicated Interviewer Portal",
            bodyText: "Panelists see only their assigned interviews, candidate resumes, and skill scorecards without pipeline clutter.",
            image: ASSETS.CandProfile
          }
        ],
        faqs: [
          {
            question: "Do interviewers need to install a separate video app?",
            answer: "No. Gatherly is integrated directly inside G A Hiresync, giving panelists live conduct, full transcriptions, and AI summaries in one workspace."
          },
          {
            question: "How does Prashna help during technical rounds?",
            answer: "It generates interview questions tailored to the role. Panelists choose what to ask, follow up as needed and score each skill themselves."
          },
          {
            question: "Does AI score the candidate?",
            answer: "Skill scores are entered by the interviewer. AI assists with questions and summaries."
          },
          {
            question: "Are candidates informed about transcription?",
            answer: "Tell candidates before the interview and obtain consent as required by applicable law."
          }
        ]
      }
    ]
  },
  resources: {
    title: "Resources & Knowledge",
    items: [
      {
        slug: "blog",
        title: "Recruitment Engineering Blog",
        description: "Deep-dives into AI calibration, vendor management best practices, and hiring velocity metrics.",
        icon: "solar:notes-bold-duotone",
        badge: "Articles",
        capabilities: [
          { title: "Architectural Breakdowns", description: "How modern recruitment firms scale with autonomous AI.", icon: "solar:notes-bold-duotone" },
          { title: "Industry Benchmarks", description: "Average placement turnaround times and fee benchmarks.", icon: "solar:chart-2-bold-duotone" }
        ],
        featureCards: [
          {
            headerTitle: "INSIGHTS",
            heading: "Modern Recruitment Playbooks",
            bodyText: "Actionable frameworks for recruitment vendor leaders and enterprise talent acquisition heads.",
            image: ASSETS.HiringAnalytics
          }
        ]
      },
      {
        slug: "faqs",
        title: "Knowledge Base & FAQs",
        description: "Everything you need to know about G A Hiresync security, integrations, and deployment workflows.",
        icon: "solar:question-circle-bold-duotone",
        badge: "Help Center",
        capabilities: [
          { title: "Security & Tenancy", description: "SOC2 compliance, private data vaults, and candidate privacy.", icon: "solar:shield-check-bold-duotone" },
          { title: "ATS & CRM Integration", description: "Seamless connectors with Greenhouse, Lever, and Workday.", icon: "solar:widget-add-bold-duotone" }
        ],
        featureCards: [
          {
            headerTitle: "ANSWERS",
            heading: "Frequently Asked Questions",
            bodyText: "Quick answers to common questions about data isolation, vendor invites, and enterprise setups.",
            image: ASSETS.SummeryPopup
          }
        ]
      },
      {
        slug: "integrations",
        title: "Integrations Directory",
        description: "Connect G A Hiresync directly with WhatsApp, LinkedIn, Google Workspace, Microsoft Teams, Zoom, Workday, and enterprise ERPs.",
        icon: "solar:widget-add-bold-duotone",
        badge: "Ecosystem",
        capabilities: [
          { title: "Candidate Messaging Channels", description: "WhatsApp Business API and SMS automated interview reminders.", icon: "solar:chat-round-dots-bold-duotone" },
          { title: "Calendar & Video Rooms", description: "Google Meet, Outlook Calendar, MS Teams, and Zoom automatic provisioning.", icon: "solar:calendar-bold-duotone" },
          { title: "Core ATS & HRIS Connectors", description: "Bi-directional requisition and candidate sync with Workday, Greenhouse, and Lever.", icon: "solar:buildings-3-bold-duotone" },
          { title: "ERP & Milestone Ledger", description: "Automated 30/60/90-day placement billing sync with SAP, Oracle NetSuite, and QuickBooks.", icon: "solar:wallet-money-bold-duotone" }
        ],
        featureCards: [
          {
            headerTitle: "ECOSYSTEM",
            heading: "Works With Your Enterprise Stack",
            bodyText: "Zero rip-and-replace. G A Hiresync hooks directly into your preferred messaging, video panels, and identity tools.",
            image: ASSETS.Container
          }
        ]
      }
    ]
  }
};

import aiAgentsHeroImg from "../assets/hero/ai-agents-hero.webp";
export const aiAgentsPageData = {
  slug: "ai-agents",
  title: "Specialized AI Agents",
  seoTitle: "Specialized AI Recruitment Agents | G A Hiresync",
  seoDescription: "Explore G A Hiresync's specialized AI agents for JD creation, sourcing, fitment scoring, skill evaluation, candidate comparison, and T&C negotiation.",
  heroImage: aiAgentsHeroImg,
  description:
    "Every stage of G A Hiresync is supported by a specialized AI agent, from drafting JDs and sourcing talent to evaluating skills and negotiating terms.",
  icon: "solar:cpu-bolt-bold-duotone",
  capabilities: [
    {
      title: "Generative JD (Sarathi)",
      description: "Sarathi interacts with you to fill the complete JD form in 3–5 minutes, with built-in JD parsing to extract details from your PDF or Word JD document.",
      widgetType: "sarathi-jd",
      badge: "Sarathi Copilot",
      highlight: "3–5 Min JD",
      howItWorks: [
        { label: "Share requirements", text: "Answer guided prompts or upload an existing PDF/Word JD." },
        { label: "Auto-populate", text: "Sarathi extracts skills, experience, and role expectations." },
        { label: "Publish", text: "Review and launch the structured JD in minutes." }
      ],
      whyTeamsUseIt: [
        "Complete JDs in 3–5 minutes",
        "Consistent role structure",
        "No manual copy-pasting from docs"
      ]
    },
    {
      title: "Recruiter Allocation (Yogya)",
      description: "Matches open requisitions to the best-fit recruiter based on domain track record, active workload, and historical conversion speed.",
      widgetType: "yogya-allocation",
      badge: "Yogya Agent",
      highlight: "Smart Routing",
      howItWorks: [
        { label: "Analyze", text: "Yogya evaluates recruiter domain history and active workload." },
        { label: "Suggest", text: "Recommends the best-fit recruiter for the open role." },
        { label: "Assign", text: "Managers confirm allocation in one click." }
      ],
      whyTeamsUseIt: [
        "Balanced team workloads",
        "Higher domain-fit assignments",
        "Clearer ownership per role"
      ]
    },
    {
      title: "Market Analysis (Nipuna)",
      description: "Benchmarks role compensation bands, regional talent availability, and requisition health before you launch sourcing.",
      widgetType: "nipuna-market",
      badge: "Nipuna Agent",
      highlight: "Market Pulse",
      howItWorks: [
        { label: "Scan", text: "Nipuna evaluates role requirements against market signals." },
        { label: "Surface", text: "Highlights job health, acceptance signals, and bottlenecks." },
        { label: "Act", text: "Helps teams calibrate expectations early." }
      ],
      whyTeamsUseIt: [
        "Instant job health visibility",
        "Data-backed requisition calibration",
        "Early bottleneck detection"
      ]
    },
    {
      title: "Job Summary AI (Vivarna)",
      description: "Gives hiring leads a concise brief of applicant quality, pipeline velocity, and shortlist readiness.",
      widgetType: "vivarna-summary",
      badge: "Vivarna AI",
      highlight: "Instant Brief"
    },
    {
      title: "LinkedIn X-Ray Sourcing (Anvesha)",
      description: "Constructs precision Boolean and X-Ray search strings to surface passive LinkedIn candidates automatically.",
      widgetType: "anvesha-sourcing",
      badge: "Anvesha Agent",
      highlight: "X-Ray Search"
    },
    {
      title: "Smart Search (Drishti)",
      description: "Searches your private deduplicated Resume Bank in plain English with adjustable skill match thresholds.",
      widgetType: "drishti-search",
      badge: "Drishti Search",
      highlight: "Plain English"
    },
    {
      title: "AI Fitment Score (Pratibha)",
      description: "Evaluates candidate-to-JD alignment with a calibrated 0–100 semantic fitment score before panel interviews.",
      widgetType: "pratibha-screening",
      badge: "Pratibha Agent",
      highlight: "Fitment Score"
    },
    {
      title: "3-Candidate Compare (Samiksha)",
      description: "Compares up to 3 shortlisted finalists side-by-side across skills, compensation, notice period, and fitment.",
      widgetType: "samiksha-comparison",
      badge: "Samiksha",
      highlight: "3-Way Matrix"
    },
    {
      title: "Live Interview Scoring (Prashna)",
      description: "Works inside built-in Gatherly video interviews to generate transcripts, AI summaries, and 1–10 competency scores.",
      widgetType: "prashna-scoring",
      badge: "Prashna + Gatherly",
      highlight: "1–10 Scoring"
    },
    {
      title: "Digital T&C Negotiation (Yuktha)",
      description: "Standardizes service fees, payment milestones, and replacement clauses between enterprises and agencies.",
      widgetType: "yuktha-tc",
      badge: "Yuktha AI",
      highlight: "T&C Governance"
    },
    {
      title: "Global AI Assistant (Mithwa AI)",
      description: "Your always-available copilot across every portal to query candidates, requisitions, and pipeline status.",
      widgetType: "mithwa-assistant",
      badge: "Mithwa AI",
      highlight: "Global Copilot"
    }
  ]
};

export const integrationsPageData = {
  slug: "integrations",
  title: "Connected Ecosystem",
  description:
    "Zero disruption or rip-and-replace. G A Hiresync hooks directly into Gatherly, Mithwa AI, LinkedIn, G A GRID, and Resend.",
  icon: "solar:plug-circle-bold-duotone",
  capabilities: [
    {
      title: "Gatherly (Live Interviews & Huddles)",
      description: "Embedded video meeting rooms and Huddle dashboard built directly into G A Hiresync—no external Zoom or Meet links needed.",
      setupType: "Already Integrated",
      howItHelps: "Host live candidate interviews and team huddles inside your workspace with automatic transcriptions, AI summaries, and 1–10 Prashna scoring.",
      badge: "Already Integrated",
      highlight: "Built-In Video"
    },
    {
      title: "Mithwa AI (Global Copilot Widget)",
      description: "Built-in floating AI copilot assistant available across all workspace portals.",
      setupType: "Already Integrated",
      howItHelps: "Query candidates, requisitions, interview notes, and pipeline status from anywhere in G A Hiresync without switching tabs.",
      badge: "Already Integrated",
      highlight: "Global Copilot"
    },
    {
      title: "LinkedIn (OAuth2 & Direct Posting)",
      description: "Connect your agency or company LinkedIn account via OAuth2 from Manager Profile → LinkedIn Sync.",
      setupType: "One-Click OAuth Connect",
      howItHelps: "Preview formatted job posts with hashtags and publish approved requisitions directly to your LinkedIn organization or personal feed.",
      badge: "OAuth Connect",
      highlight: "Direct Job Post"
    },
    {
      title: "G A GRID (Support Ticketing)",
      description: "Native external support ticketing integration with GA Grid across Agency, Client, Recruiter, and Admin portals.",
      setupType: "Already Integrated",
      howItHelps: "Raise, track, and resolve operational or billing tickets in a split-pane helpdesk UI with real-time in-app notifications.",
      badge: "Already Integrated",
      highlight: "Helpdesk Sync"
    },
    {
      title: "Email (Resend)",
      description: "Primary transactional and scheduled email delivery engine powering all platform notifications.",
      setupType: "Already Integrated",
      howItHelps: "Delivers auth alerts, interview schedules, invoices, performance reports, and past-applicant job reopen reminders reliably.",
      badge: "Already Integrated",
      highlight: "Auto-Delivery"
    },
    {
      title: "WhatsApp Business (Coming Soon)",
      description: "Direct candidate outreach, interview confirmations, and document collection reminders via WhatsApp.",
      setupType: "Coming Soon",
      howItHelps: "Reach candidates where they respond fastest with automated interview slot confirmations and pre-joining checkpoints.",
      badge: "Coming Soon",
      highlight: "Coming Soon"
    },
    {
      title: "SMS & Tel (Coming Soon)",
      description: "Automated candidate reminders, schedule alerts, and voice follow-ups.",
      setupType: "Coming Soon",
      howItHelps: "Reduce interview no-shows with automated SMS reminders and instant schedule updates.",
      badge: "Coming Soon",
      highlight: "Coming Soon"
    }
  ],
  faqs: [
    {
      question: "Which integrations are already built in vs. manual setup?",
      answer: "Gatherly (video interviews & huddles), Mithwa AI (copilot), G A GRID (support ticketing), and Resend (email delivery) are already integrated out of the box. LinkedIn requires a one-click OAuth2 sign-in from your Manager Profile."
    },
    {
      question: "Do interviewers or candidates need to install Gatherly?",
      answer: "No. Gatherly runs directly inside the G A Hiresync browser workspace using embedded meeting rooms—no downloads or external accounts required."
    },
    {
      question: "How does LinkedIn job posting work?",
      answer: "Once you connect your LinkedIn account via OAuth2 in Manager Profile → LinkedIn Sync, you can preview and publish approved job posts directly to your LinkedIn company page or personal profile."
    },
    {
      question: "When will WhatsApp Business and SMS & Tel be available?",
      answer: "Both WhatsApp Business and SMS & Tel are currently marked Coming Soon and will roll out as native outreach channels."
    }
  ]
};
