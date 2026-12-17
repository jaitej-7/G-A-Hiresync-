# GA HireSync — Complete Feature Guide & Value Architecture

**Document Purpose:** A comprehensive, codebase-verified reference of every feature in **GA HireSync**, structured for Business Development, Sales, Product, and UX/Website teams.  
Each feature is broken down into four core dimensions:
- **Purpose:** Why the feature exists in the hiring lifecycle.
- **Use Case:** Real-world scenario and primary user role(s).
- **Solution from the Feature:** How GA HireSync solves the problem end-to-end.
- **Advantages:** Measurable business, operational, and user-experience benefits.

---

## Table of Contents
1. [Pillar 1: AI Recruitment Copilot & Predictive Agents](#pillar-1-ai-recruitment-copilot--predictive-agents)
2. [Pillar 2: Talent Intelligence, Resume Bank & Candidate Sourcing](#pillar-2-talent-intelligence-resume-bank--candidate-sourcing)
3. [Pillar 3: End-to-End Pipeline, Interviews & Evaluations](#pillar-3-end-to-end-pipeline-interviews--evaluations)
4. [Pillar 4: Agency–Client Collaboration, Terms & Negotiations](#pillar-4-agencyclient-collaboration-terms--negotiations)
5. [Pillar 5: Post-Hire, Replacements & Finance](#pillar-5-post-hire-replacements--finance)
6. [Pillar 6: Analytics, Recruiter Insights & Reporting](#pillar-6-analytics-recruiter-insights--reporting)
7. [Pillar 7: Multi-Role Portals, Real-Time Comms & Platform Controls](#pillar-7-multi-role-portals-real-time-comms--platform-controls)

---

## Pillar 1: AI Recruitment Copilot & Predictive Agents

### 1.1 Generative Job Description & AI Skill Generation
- **Purpose:** Eliminate the blank-page problem when creating job requisitions and ensure every job post has complete, market-aligned skill tags.
- **Use Case:** A client hiring manager or agency manager needs to launch a new role (e.g., *Senior Backend Engineer*) quickly without spending an hour drafting responsibilities and skill matrices.
- **Solution from the Feature:** Using Gemini-powered AI (`ai/process-job-description/`, `ai/generate-skills/`, `ai/update-jd-skills/`), users provide a brief prompt or role title and receive a structured job description with auto-generated required skills and missing-skill detection.
- **Advantages:**
  - Cuts job-creation time from 45+ minutes to under 2 minutes.
  - Standardizes JD quality across clients and recruiters.
  - Prevents poor candidate matching caused by incomplete or vague skill lists.

### 1.2 Job Description (JD) Parsing
- **Purpose:** Convert unstructured client JD documents (PDF/Word/text) into structured, searchable system fields automatically.
- **Use Case:** A client sends a 3-page PDF job spec to an agency; the agency needs it converted into a live HireSync job post with experience bounds, skills, and role expectations.
- **Solution from the Feature:** The JD Parser (`client/parse-jd/`, `jd_parser_service.py`) extracts role title, required skills, experience benchmarks, and responsibilities directly into the job post form.
- **Advantages:**
  - Zero manual copy-pasting or re-typing.
  - Reduces human data-entry errors on critical requirements.
  - Accelerates job-to-recruiter assignment turnaround.

### 1.3 AI Matching Threshold Suggestion
- **Purpose:** Help recruiters and clients set realistic screening score thresholds so strong candidates aren't accidentally filtered out—or weak ones let through.
- **Use Case:** A recruiter opens a niche role and isn't sure whether to set the resume match threshold at 60% or 80%.
- **Solution from the Feature:** `ai/suggest-threshold/` analyzes the job requirements and recommends an optimal matching threshold based on role complexity and skill strictness.
- **Advantages:**
  - Balances shortlist quality with pipeline volume.
  - Removes guesswork for junior recruiters.

### 1.4 AI Recruiter Assignment Suggestion
- **Purpose:** Match incoming job requisitions to the best-suited recruiter on the agency team.
- **Use Case:** An agency manager receives 10 new client jobs and needs to assign each to a recruiter with relevant domain track record and bandwidth.
- **Solution from the Feature:** `ai/suggest-recruiter/` evaluates job requirements against recruiter profiles/history to recommend the best-fit recruiter.
- **Advantages:**
  - Higher submission-to-interview conversion rates.
  - Faster time-to-first-submission.
  - Fairer, data-backed workload distribution.

### 1.5 AI Interview Questionnaire Generator
- **Purpose:** Equip interviewers with role-specific, structured interview questions tailored to the exact job description.
- **Use Case:** An interviewer is assigned a technical or behavioral round 30 minutes before the call and needs targeted questions aligned with the JD.
- **Solution from the Feature:** `generatequestionary/<job_id>` generates structured, role-relevant interview questions directly from the job post.
- **Advantages:**
  - Ensures consistent, bias-reduced candidate evaluation.
  - Saves engineering/hiring managers prep time.

### 1.6 AI Job Post Summary & Acceptance Analysis
- **Purpose:** Give managers and clients an instant executive pulse on any job's health and likelihood of successful closure.
- **Use Case:** A client asks an agency manager, *"Where do we stand on the DevOps role?"* during a weekly sync.
- **Solution from the Feature:** `ai/job-summary/<job_id>/` summarizes profiles sent, pending actions, selections, rejections, and replacements needed. `ai/job-acceptance-analysis/<job_id>/` evaluates job attractiveness and acceptance signals.
- **Advantages:**
  - Replaces manual status-report spreadsheets.
  - Surfaces stalled jobs early before clients escalate.

### 1.7 Joining Probability Agent
- **Purpose:** Predict the risk of an offered candidate backing out before their joining date.
- **Use Case:** A candidate accepts an offer with a 60-day notice period; the recruiter needs to know how likely they are to actually join.
- **Solution from the Feature:** `ai/joining-probability-agent/` analyzes candidate signals and engagement patterns to estimate joining probability.
- **Advantages:**
  - Enables proactive retention check-ins and backup pipelining.
  - Reduces costly last-minute offer dropouts.

### 1.8 AI Rejection Analysis & Negotiation Analysis
- **Purpose:** Turn rejections and contract negotiations into actionable intelligence rather than lost time.
- **Use Case:** Multiple candidates are getting rejected at Round 2, or a client and agency are stuck on T&C terms.
- **Solution from the Feature:** `ai/rejection-analysis/` identifies recurring rejection patterns across submissions, while `ai/analyze-negotiation/` evaluates negotiation threads to highlight friction points and alignment gaps.
- **Advantages:**
  - Improves recruiter calibration with client expectations.
  - Speeds up deal and job-term sign-offs.

### 1.9 Global AI Assistant & Job-Stats Chatbot
- **Purpose:** Provide an always-available conversational copilot inside the platform for instant answers and pipeline queries.
- **Use Case:** A user wants to quickly check active job stats or ask a workflow question without navigating through multiple dashboards.
- **Solution from the Feature:** `ai/global-assistant/`, `ai/chatbot-active-jobs/`, and `ai/chatbot-job-stats/<job_id>/` answer natural-language queries about active jobs and live pipeline metrics.
- **Advantages:**
  - Reduces learning curve for new team members.
  - Delivers instant operational visibility in seconds.

### 1.10 AI Resume Fitment Score, Parsing & Gap Suggestions
- **Purpose:** Automate candidate form entry, score resume-to-JD alignment, and highlight missing skills or gaps for the recruiter before submission.
- **Use Case:** A recruiter uploads a candidate's resume for an open role; they need the form auto-filled from the resume, a fitment score against the JD, and clear guidance on any gaps.
- **Solution from the Feature:** The AI agent parses the resume, auto-populates available candidate details into the submission form, calculates the **Resume Fitment Score** aligned with the JD, and provides actionable **suggestions and gap analysis** to the recruiter.
- **Advantages:**
  - Eliminates manual form filling for recruiters.
  - Prevents weak or misaligned submissions by surfacing gaps upfront.
  - Improves shortlist quality and client interview conversion.

---

## Pillar 2: Talent Intelligence, Resume Bank & Candidate Sourcing

### 2.1 Centralized Resume Bank & Bulk Upload Zone
- **Purpose:** Build a permanent, searchable, organization-owned talent asset from every resume ever sourced.
- **Use Case:** A recruiter receives 50 resumes for a role—only 1 gets hired, and the other 49 should be reusable for future openings.
- **Solution from the Feature:** `UploadZone` and `FileUploadCard` support multi-format resume ingestion (PDF, DOCX, etc.), parsing them into structured candidate records stored in a unified resume bank (`client/resumes`, `recruiter/candidates`).
- **Advantages:**
  - Cuts external sourcing spend by reusing existing talent.
  - Zero lost resumes in personal folders or email threads.

### 2.2 Automatic Deduplication
- **Purpose:** Prevent duplicate candidate profiles, double-submissions to clients, and wasted recruiter effort.
- **Use Case:** Two recruiters on the same agency team source the same candidate from different job boards for the same client.
- **Solution from the Feature:** Built-in deduplication (`Deduplication...` in `recruiter/candidate-selection`) detects existing candidate records and merges/flags duplicates before submission.
- **Advantages:**
  - Protects agency credibility with clients (no embarrassing duplicate submissions).
  - Preserves complete historical context on one candidate card.

### 2.3 Plain-English Smart Search
- **Purpose:** Let recruiters find matching candidates without mastering complex Boolean search syntax.
- **Use Case:** A recruiter wants *"React + Node developers with 4+ years in fintech"* from the internal database.
- **Solution from the Feature:** `SmartSearch` lets users query the talent pool in natural language and ranks candidates by semantic relevance.
- **Advantages:**
  - Faster sourcing for recruiters of all experience levels.
  - Surfaces qualified candidates even when resume wording differs from exact keywords.

### 2.4 AI Online / LinkedIn Sourcing Agent
- **Purpose:** Extend candidate discovery beyond the internal resume bank into external/online profiles.
- **Use Case:** An open role has zero matches in the internal database, and the recruiter needs fresh external profiles fast.
- **Solution from the Feature:** `LinkedInSourcing` and `ai/online-sourcing/` (`OnlineSourcingAgentView` + `UpdateSourcedProfileStatusView`) discover external profiles and track sourcing status inside HireSync.
- **Advantages:**
  - Keeps external sourcing and internal pipelining in one workflow.
  - Tracks sourced-profile conversion without external spreadsheets.

### 2.5 Side-by-Side Resume Comparison & Evaluation Scorecard
- **Purpose:** Make candidate shortlisting objective, fast, and defensible.
- **Use Case:** A recruiter or hiring manager has 5 shortlisted candidates and needs to decide who moves to final interviews.
- **Solution from the Feature:** `ai/compare-candidates/`, `ResumeEvaluation`, and `ResumeScoreCard` score candidates against job requirements (skills, experience, fit) and display them side by side.
- **Advantages:**
  - Eliminates gut-feel bias in shortlisting.
  - Gives clients clear, data-backed justification for every recommended profile.

---

## Pillar 3: End-to-End Pipeline, Interviews & Evaluations

### 3.1 Multi-Stage Active Pipeline & Mandatory Override Controls
- **Purpose:** Track every candidate from submission to joining with strict process governance.
- **Use Case:** Agencies and clients need real-time visibility into who is in Screening, Round 1, Round 2, Offered, Joined, or Dropped—with controlled exceptions when urgent overrides are needed.
- **Solution from the Feature:** Role-tailored pipeline views (`agency/candidates/Pipeline`, `client/active-pipeline`, `recruiter/pipeline/JobPipelinePage`) plus `MandatoryOverrideInfo` for audited exception handling.
- **Advantages:**
  - Complete transparency across agency and client teams.
  - Prevents candidates from falling through the cracks.

### 3.2 Dedicated Interviewer Portal
- **Purpose:** Give technical and hiring interviewers a distraction-free workspace to view assigned interviews and candidate resumes without seeing agency billing or unrelated HR data.
- **Use Case:** A client's engineering lead needs to see today's assigned interviews and review candidate profiles before joining a call.
- **Solution from the Feature:** `interviewer/overview`, `interviewer/interviews`, and `interviewer/calendar` provide a dedicated portal for scheduled rounds.
- **Advantages:**
  - Keeps sensitive commercial/agency data isolated from interviewers.
  - Gives panelists one clean place to manage upcoming rounds.

### 3.3 Live Conduct Workspace
- **Purpose:** Enable interviewers to run live interviews and submit structured evaluation scorecards in real time.
- **Use Case:** During or right after an interview, a panelist scores competencies and submits feedback immediately.
- **Solution from the Feature:** `interviewer/conduct` provides a live interview conduct workspace with structured evaluation capture.
- **Advantages:**
  - Faster feedback turnaround from busy interviewers.
  - Consistent, structured evaluation records.

### 3.4 Client-Side & Recruiter-Side Interview Scheduling
- **Purpose:** Streamline interview scheduling across clients and recruiters with clear status tabs.
- **Use Case:** A recruiter or client needs to schedule rounds and track Pending, Upcoming, Completed, and Not-Completed interviews at a glance.
- **Solution from the Feature:** Dedicated client-side and recruiter-side scheduling views (`client/calendar`, `recruiter/calendar`) with tabbed interview management (`ScheduleTab`, `UpcomingTab`, `PendingTab`, `CompletedTab`, `NotCompletedTab`).
- **Advantages:**
  - Fewer missed or double-booked interviews.
  - Immediate visibility into overdue feedback (`Pending` / `Not Completed`).

### 3.4 Public Job Board & Shared Views
- **Purpose:** Enable frictionless external candidate applications and zero-login stakeholder profile sharing.
- **Use Case:** An agency or client wants to publish open roles publicly or share a curated shortlist link with an executive who doesn't want to log into a full dashboard.
- **Solution from the Feature:** `public/job-board` for public job discovery/applications and `public/shared-views` for secure, shareable views.
- **Advantages:**
  - Expands inbound candidate reach.
  - Speeds up executive/stakeholder review cycles.

---

## Pillar 4: Agency–Client Collaboration, Terms & Negotiations

### 4.1 Agency–Organization Terms & Conditions (T&C) Management
- **Purpose:** Formalize commercial terms (fees, payment terms, replacement clauses, work conditions) inside the platform before hiring begins.
- **Use Case:** An agency onboards a new corporate client and needs mutual sign-off on placement terms.
- **Solution from the Feature:** `agency/clients/TermsModal`, `agency/terms`, and `client/organizations` provide structured T&C creation, review, and version-tracked agreement workflows.
- **Advantages:**
  - Prevents commercial disputes after a placement is made.
  - Keeps legal/commercial terms tied directly to the client relationship.

### 4.2 Job Post Approvals & Collaborative Edit Requests
- **Purpose:** Allow clients and agency managers to refine job requirements (salary, location, rounds, skills) with a full audit trail.
- **Use Case:** An agency manager notices a client's budget is below market rate and proposes an edit to the job post before assigning recruiters.
- **Solution from the Feature:** `client/approvals`, `agency/edit-job`, `client/edit-job`, `agency/edit-requests/ManagerJobEditRequests`, and `client/edit-requests` manage structured change proposals and approvals.
- **Advantages:**
  - Eliminates messy "which version of the JD is final?" email threads.
  - Every edit is attributed, timestamped, and approved.

---

## Pillar 5: Post-Hire, Replacements & Finance

### 5.1 Candidate Reconfirmations
- **Purpose:** Reduce offer-to-joining drop-offs by systematically tracking candidate commitment before their start date.
- **Use Case:** A candidate has accepted an offer and is serving a notice period; the recruiter needs scheduled reconfirmation checkpoints.
- **Solution from the Feature:** `recruiter/reconfirmations` tracks pre-joining reconfirmation status and alerts teams to any hesitation early.
- **Advantages:**
  - Higher offer-to-joining ratio.
  - Early warning system for at-risk hires.

### 5.2 Replacement Tracking & Reopen Jobs
- **Purpose:** Operationalize post-hire replacement guarantees when a placed candidate drops out or leaves within the guarantee window.
- **Use Case:** A newly joined candidate resigns within 30 days; the client requests a free replacement under the agency's T&C.
- **Solution from the Feature:** `client/replacements`, `recruiter/replacements`, and `client/reopen-jobs` manage replacement requests, SLA tracking, and seamless job reopening without starting from scratch.
- **Advantages:**
  - Builds massive trust with enterprise clients.
  - Keeps replacement fulfillment organized and measurable.

### 5.3 Multi-Role Invoicing & Dedicated Accountant Portal
- **Purpose:** Connect hiring outcomes directly to billing, invoice tracking, and payment reconciliation.
- **Use Case:** A placement is marked "Joined"; the agency's accountant needs to generate/track the invoice, and the client needs to view and settle it.
- **Solution from the Feature:** Dedicated invoice modules across `accountant/invoices`, `agency/invoices/AllInvoice`, and `client/invoices`, backed by `accountant/overview/Dashboard`.
- **Advantages:**
  - Eliminates billing delays and missed placement invoices.
  - Separates financial operations cleanly into an Accountant role.

### 5.4 AI Credits Monitoring
- **Purpose:** Provide transparent, pay-as-you-use AI credit tracking and allocation across teams.
- **Use Case:** An agency manager wants to allot AI credits across recruiters while monitoring exact token/credit consumption.
- **Solution from the Feature:** `credit_service.py` + `CreditUsageHeader` + `manager/allot-credits/` & `manager/bulk-allot-credits/` manage granular AI credit allocation, deduction, and monitoring.
- **Advantages:**
  - Fair, transparent AI usage—teams only consume what they need.
  - Managers have full visibility and control over team credit budgets.

---

## Pillar 6: Analytics, Recruiter Insights & Reporting

### 6.1 Hiring Analytics & Funnel Drop-Off Analysis
- **Purpose:** Give leadership real-time visibility into hiring velocity, conversion rates, and stage-by-stage bottlenecks.
- **Use Case:** A hiring lead wants to know why time-to-fill increased this quarter and which interview stage is causing the biggest drop-off.
- **Solution from the Feature:** `agency/analytics/Analytics` and `agency/reports` track funnel conversions, time-to-fill, and pipeline health across roles and clients.
- **Advantages:**
  - Data-driven process optimization instead of guesswork.
  - Exportable insights for client QBRs (Quarterly Business Reviews).

### 6.2 Recruiter Performance, Outcomes & Job History
- **Purpose:** Measure individual recruiter productivity, placement outcomes, and historical delivery.
- **Use Case:** An agency manager conducts monthly performance reviews and wants objective metrics on submissions, interview conversions, and closures.
- **Solution from the Feature:** `recruiter/outcomes/OutcomesDeliveredPage`, `recruiter/job-history/JobHistoryPage`, `recruiter/profile/RecruiterReports`, and agency recruiter performance views track output and outcomes per recruiter.
- **Advantages:**
  - Recognizes top performers fairly.
  - Identifies coaching opportunities for underperforming recruiters.

---

## Pillar 7: Multi-Role Portals, Real-Time Comms & Platform Controls

### 7.1 Six-Role Architecture (Agency, Client, Recruiter, Interviewer, Candidate, Accountant + Admin)
- **Purpose:** Give every stakeholder in the recruitment ecosystem a purpose-built UI with strict role-based access control.
- **Use Case:** A staffing agency collaborates with 20 corporate clients, 15 internal recruiters, 50 client interviewers, and 2 accountants on one platform.
- **Solution from the Feature:** Separate layouts and route trees (`AgencyLayout`, `ClientLayout`, `RecruiterLayout`, `InterviewerLayout`, `CandidateLayout`, `AccountantLayout`, `AdminLayout`) ensure each user sees only what is relevant to their job.
- **Advantages:**
  - Zero clutter—users aren't overwhelmed by irrelevant menus.
  - Strong data privacy and operational boundaries between roles.

### 7.2 Real-Time In-App Chat & Notifications
- **Purpose:** Keep all hiring communication contextual, instant, and auditable inside HireSync.
- **Use Case:** A recruiter needs to clarify a candidate's notice period with a client manager without switching to WhatsApp or email.
- **Solution from the Feature:** Built-in real-time `chat` and `notifications` modules keep stakeholder conversations linked to the hiring workflow.
- **Advantages:**
  - Faster response times across time zones and teams.
  - Preserves communication history if a recruiter hands off a role.

### 7.3 Integrated Support Ticketing System (Internal & External)
- **Purpose:** Provide structured issue tracking and resolution for all user roles and external queries.
- **Use Case:** A candidate has a profile issue, or a client has a billing question and submits a support ticket directly from their dashboard.
- **Solution from the Feature:** Role-accessible ticket views (`tickets/Tickets`, `ViewTickets`, `HandleTickets`, `ExternalTicketMessages`, `admin/tickets`) route and resolve issues centrally.
- **Advantages:**
  - Faster SLA on user support.
  - Keeps bug reports and operational requests organized.

### 7.4 Platform Admin Controls & Engagement Tools
- **Purpose:** Give platform administrators full oversight of payments, feedback, tickets, and user engagement.
- **Use Case:** Super-admins monitor platform revenue, review user feedback, and send seasonal/festival greetings to users.
- **Solution from the Feature:** `admin/overview/Admin`, `admin/payments/AdminPayments`, `admin/feedback/AdminFeedback`, `admin/tickets/AdminTickets`, and `admin/greetings/FestivalGreetings`.
- **Advantages:**
  - Centralized SaaS operations and customer success management.
