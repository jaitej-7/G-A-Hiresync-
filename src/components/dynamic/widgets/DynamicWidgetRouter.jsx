import { DiagnosticSourcingShowcase } from "../../sections/DiagnosticSourcingShowcase";
import { RecruiterPipelineShowcase } from "./RecruiterPipelineShowcase";
import { RequisitionHealthPulseShowcase } from "./RequisitionHealthPulseShowcase";
import { PresentationCompareApplications } from "../../interactive/PresentationCompareApplications";
import { HumanSkillsEvaluationScorecard } from "../../interactive/HumanSkillsEvaluationScorecard";
import { HirexaCopilotShowcase } from "./HirexaCopilotShowcase";
import { SupportTicketShowcase } from "./SupportTicketShowcase";
import { DocumentIntakeShowcase } from "./DocumentIntakeShowcase";
import { RecruiterAllocationShowcase } from "./RecruiterAllocationShowcase";
import { MilestoneBillingShowcase } from "./MilestoneBillingShowcase";
import { CommercialTermsShowcase } from "./CommercialTermsShowcase";
import { JdAssistantShowcase } from "./JdAssistantShowcase";
import { JdEditWorkspaceShowcase } from "./JdEditWorkspaceShowcase";
import { MarketAnalystShowcase } from "./MarketAnalystShowcase";
import { ResumeFitmentShowcase } from "./ResumeFitmentShowcase";
import { VendorClientConnectionShowcase } from "./VendorClientConnectionShowcase";
import { Icon } from "@iconify/react";
import sarathiJdImg from "../../../assets/Features/sarathi-jd.png";
import jdEditRequestsImg from "../../../assets/Features/sarathi-jd.webp";
import jdEditSvg from "../../../assets/Features/jd-edit-requests.webp";
import yogyaAllocationSvg from "../../../assets/Features/yogya-allocation.webp";
import nipunaMarketSvg from "../../../assets/Features/nipuna-market.webp";
import vivarnaSummarySvg from "../../../assets/Features/vivarna-summary.webp";
import mithwaAssistantSvg from "../../../assets/Features/mithwa-assistant.webp";
import sourcingAnveshaSvg from "../../../assets/Features/sourcing-anvesha.webp";
import drishtiSearchSvg from "../../../assets/Features/drishti-search.webp";
import scenicHorizonBg3 from "../../../assets/hero/scenic-horizon-bg-3.webp";
import publicJobBoardSvg from "../../../assets/Features/public-job-board.webp";
import pratibhaScreeningSvg from "../../../assets/Features/pratibha-screening.webp";
import prashnaScoringSvg from "../../../assets/Features/prashna-scoring.webp";
import samikshaComparisonSvg from "../../../assets/Features/samiksha-comparison.png";
import interviewerPortalSvg from "../../../assets/Features/interviewer-portal.svg";
import gatherlyConductSvg from "../../../assets/Features/gatherly-conduct.png";
import pipelineStageImg from "../../../assets/Features/pipeline-stage.png";
import candidateReconfirmationsImg from "../../../assets/Features/candidate-reconfirmations.png";
import clientSchedulingImg from "../../../assets/Features/client-scheduling.webp";
import hiringAnalyticsImg from "../../../assets/Features/hiring-analytics.webp";
import networkConnectionImg from "../../../assets/Features/network-connection.webp";
import networkTcYukthaImg from "../../../assets/Features/network-tc-yuktha.webp";
import networkNotificationsImg from "../../../assets/Features/network-notifications.webp";
import networkChatImg from "../../../assets/Features/network-chat.webp";
import networkTicketingImg from "../../../assets/Features/network-ticketing.webp";
import billingAiCreditsImg from "../../../assets/Features/billing-ai-credits.webp";
import billingReplacementImg from "../../../assets/Features/billing-replacement.webp";
import linkedinDirectPostImg from "../../../assets/Features/linkedin-direct-post.webp";
import billingDocCollectionImg from "../../../assets/Features/billing-doc-collection.webp";
import networkReopenOutreachImg from "../../../assets/Features/network-reopen-outreach.webp";
export const DynamicWidgetRouter = ({ feature, cap }) => {
  const heading = feature?.heading || "";
  const capTitle = cap?.title || "";
  if (capTitle.includes("Generative JD") || capTitle.includes("Sarathi")) {
    return <div className="w-full h-full"><img src={jdEditRequestsImg} alt="Generative JD (Sarathi)" className="w-full h-full object-cover" /></div>;
  }
  if (capTitle.includes("Collaborative JD Edit Requests")) {
    return <div className="w-full h-full"><img src={jdEditSvg} alt="Collaborative JD Edit Requests" className="w-full h-full object-cover" /></div>;
  }
  if (capTitle.includes("Recruiter Allocation") || capTitle.includes("Yogya")) {
    return <div className="w-full h-full"><img src={yogyaAllocationSvg} alt="Recruiter Allocation Agent (Yogya)" className="w-full h-full object-cover" /></div>;
  }
  if (capTitle.includes("Market Analysis") || capTitle.includes("Nipuna")) {
    return <div className="w-full h-full"><img src={nipunaMarketSvg} alt="Market Analysis Agent (Nipuna)" className="w-full h-full object-cover" /></div>;
  }
  if (capTitle.includes("Job Summary") || capTitle.includes("Vivarna")) {
    return <div className="w-full h-full"><img src={vivarnaSummarySvg} alt="Job Summary AI (Vivarna)" className="w-full h-full object-cover" /></div>;
  }
  if (capTitle.includes("Global AI Assistant") || capTitle.includes("Mithwa")) {
    return <div className="w-full h-full"><img src={mithwaAssistantSvg} alt="Global AI Assistant (Mithwa AI)" className="w-full h-full object-cover" /></div>;
  }
  if (capTitle.includes("LinkedIn & AI Sourcing") || capTitle.includes("Anvesha")) {
    return <div className="w-full h-full"><img src={sourcingAnveshaSvg} alt="LinkedIn & AI Sourcing (Anvesha)" className="w-full h-full object-cover" /></div>;
  }
  if (capTitle.includes("Smart Search") || capTitle.includes("Drishti")) {
    return <div className="w-full h-full"><img src={drishtiSearchSvg} alt="Smart Search (Drishti)" className="w-full h-full object-cover" /></div>;
  }
  if (capTitle.includes("Public Job Board")) {
    return <div className="w-full h-full"><img src={publicJobBoardSvg} alt="Public Job Board" className="w-full h-full object-cover" /></div>;
  }
  if (capTitle.includes("AI Screening") || capTitle.includes("Pratibha")) {
    return <div className="w-full h-full"><img src={pratibhaScreeningSvg} alt="AI Screening & Resume Score (Pratibha)" className="w-full h-full object-cover" /></div>;
  }
  if (capTitle.includes("Manual Skill Scoring") || capTitle.includes("Prashna")) {
    return <div className="w-full h-full"><img src={prashnaScoringSvg} alt="Manual Skill Scoring & AI Questions (Prashna)" className="w-full h-full object-cover" /></div>;
  }
  if (capTitle.includes("Resume Comparison") || capTitle.includes("Samiksha")) {
    return <div className="w-full h-full"><img src={samikshaComparisonSvg} alt="Resume Comparison (Samiksha)" className="w-full h-full object-cover" /></div>;
  }
  if (capTitle.includes("Dedicated Interviewer Portal")) {
    return <div className="w-full h-full"><img src={interviewerPortalSvg} alt="Dedicated Interviewer Portal" className="w-full h-full object-cover" /></div>;
  }
  if (capTitle.includes("Gatherly") || capTitle.includes("Live Conduct")) {
    return <div className="w-full h-full"><img src={gatherlyConductSvg} alt="Gatherly (Live Conduct Workspace)" className="w-full h-full object-cover" /></div>;
  }
  if (capTitle.includes("Multi-Stage Pipeline")) {
    return <div className="w-full h-full"><img src={pipelineStageImg} alt="Multi-Stage Pipeline" className="w-full h-full object-cover" /></div>;
  }
  if (capTitle.includes("Candidate Reconfirmations")) {
    return <div className="w-full h-full"><img src={candidateReconfirmationsImg} alt="Candidate Reconfirmations" className="w-full h-full object-cover" /></div>;
  }
  if (capTitle.includes("Client & Recruiter Scheduling")) {
    return <div className="w-full h-full"><img src={clientSchedulingImg} alt="Client & Recruiter Scheduling" className="w-full h-full object-cover" /></div>;
  }
  if (capTitle.includes("Hiring Analytics")) {
    return <div className="w-full h-full"><img src={hiringAnalyticsImg} alt="Hiring Analytics & Outcomes" className="w-full h-full object-cover" /></div>;
  }
  if (capTitle.includes("Connection & Community") || capTitle.includes("Agency–Enterprise")) {
    return <div className="w-full h-full"><img src={networkConnectionImg} alt="Agency–Enterprise Connection & Community" className="w-full h-full object-cover" /></div>;
  }
  if (capTitle.includes("Digital T&C") || capTitle.includes("Yuktha")) {
    return <div className="w-full h-full"><img src={networkTcYukthaImg} alt="Digital T&C & Negotiation (Yuktha)" className="w-full h-full object-cover" /></div>;
  }
  if (capTitle.includes("In-App Chat")) {
    return <div className="w-full h-full"><img src={networkChatImg} alt="In-App Chat & Notifications" className="w-full h-full object-cover" /></div>;
  }
  if (capTitle.includes("Notifications")) {
    return <div className="w-full h-full"><img src={networkNotificationsImg} alt="Notifications" className="w-full h-full object-cover" /></div>;
  }
  if (capTitle.includes("Support Ticketing") || capTitle.includes("G A GRID")) {
    return <div className="w-full h-full"><img src={networkTicketingImg} alt="Support Ticketing with G A GRID" className="w-full h-full object-cover" /></div>;
  }
  if (capTitle.includes("AI Credits")) {
    return <div className="w-full h-full"><img src={billingAiCreditsImg} alt="AI Credits Monitoring" className="w-full h-full object-cover" /></div>;
  }
  if (capTitle.includes("Replacement")) {
    return <div className="w-full h-full"><img src={billingReplacementImg} alt="Replacement Tracking" className="w-full h-full object-cover" /></div>;
  }
  if (capTitle.includes("Direct LinkedIn")) {
    return <div className="w-full h-full"><img src={linkedinDirectPostImg} alt="Direct LinkedIn Job Posting" className="w-full h-full object-cover" /></div>;
  }
  if (capTitle.includes("Document Collection")) {
    return <div className="w-full h-full"><img src={billingDocCollectionImg} alt="Document Collection" className="w-full h-full object-cover" /></div>;
  }
  if (capTitle.includes("Reopened Job") || capTitle.includes("Candidate Outreach")) {
    return <div className="w-full h-full"><img src={networkReopenOutreachImg} alt="Reopened Job Candidate Outreach" className="w-full h-full object-cover" /></div>;
  }
  if (heading.includes("Hirexa") || capTitle.includes("Hirexa")) {
    return <HirexaCopilotShowcase />;
  }
  if (heading === "Generative JD Creator" || heading === "Generative JD Studio" || heading === "Generative JD Editor" || heading === "Generative JD Studio & Creation") {
    return <JdAssistantShowcase />;
  }
  if (heading === "Interactive AI Job Description & Edit Workspace" || heading === "Interactive AI Job Description & Edit Studio" || heading === "Calibrated Skill Matrix & JD Negotiations" || heading === "Calibrated Skill & Weight Matrix" || heading === "Calibrated Generative JD Builder" || heading === "JD Form to Edit") {
    return <JdEditWorkspaceShowcase />;
  }
  if (heading === "AI Market Feasibility & Relevance Engine" || heading === "AI Market Feasibility & Relevance Analysis" || heading === "Market Relevance Analysis" || heading === "AI Market Analyst") {
    return <MarketAnalystShowcase />;
  }
  if (heading === "AI Talent Sourcing Engine" || heading === "Autonomous Sourcing Crawler" || heading === "Search Profiles in Plain English" || capTitle === "AI Talent Sourcing Engine" || capTitle === "Autonomous Sourcing Crawler") {
    return <div className="w-full max-w-4xl bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden"><LinkedInSourcingModal inline={true} /></div>;
  }
  if (heading === "Zero-Leak Multi-Agency Talent Vaults" || heading === "G A Hiresync Database" || heading === "HireSync Database" || heading === "Centralized Searchable Resume Bank" || capTitle === "Zero-Leak Multi-Agency Talent Vaults") {
    return <div className="w-full max-w-4xl bg-white p-4 sm:p-8 rounded-2xl sm:rounded-3xl shadow-xl border border-slate-200 text-left mr-auto"><div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 sm:pb-4 mb-4 sm:mb-6 border-b border-slate-100 gap-2.5 sm:gap-3 text-left"><div className="text-left"><div className="flex items-center gap-2 mb-1 justify-start text-left"><span className="text-[11px] sm:text-xs font-semibold text-slate-500">Candidate Database Matches</span><span className="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 text-[10px] font-bold border border-emerald-200 flex items-center gap-1"><Icon icon="solar:shield-check-bold" className="text-xs" />
                Agency Private Vault
              </span></div><div className="text-sm sm:text-base font-bold text-slate-900 text-left">Profiles Matched to Senior React Developer Requisition</div></div><span className="px-2.5 sm:px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-[11px] sm:text-xs font-semibold border border-blue-200 flex items-center gap-1.5 self-start sm:self-auto"><span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
            Auto-Scored from Talent Bank
          </span></div><CandidateCardGrid threshold={80} onViewDrawer={() => {
    }} /></div>;
  }
  if (heading === "Semantic Talent Bank Search" || heading === "Smart Database Search & Talent Bank" || heading === "Deduplicated Talent Vault" || heading === "AI Resume Parsing & Extraction" || capTitle === "Semantic Talent Bank Search") {
    return <div className="w-full max-w-4xl bg-white p-6 sm:p-8 rounded-3xl shadow-xl border border-slate-200"><SmartSearch onThresholdChange={() => {
    }} /></div>;
  }
  if (heading === "Recruitment Vendor & Client Connection" || heading === "Recruitment Vendor & Client Network" || capTitle === "Recruitment Vendor & Client Connection") {
    return <VendorClientConnectionShowcase />;
  }
  if (heading === "AI Screening & Resume Fitment Score" || heading === "AI Resume Screening" || heading === "Resume Fitment Score") {
    return <ResumeFitmentShowcase />;
  }
  if (heading === "Human Evaluation & Skill Rating Scorecard" || heading === "Human Evaluation" || heading === "Skill Rating Scorecard" || capTitle === "Human Evaluation & Skill Rating Scorecard") {
    return <div className="w-full max-w-2xl scale-[0.95] sm:scale-100 origin-center"><HumanSkillsEvaluationScorecard /></div>;
  }
  if (heading === "3-Candidate Decision Grid" || heading === "3-Candidate Compare Matrix" || heading === "AI Resume Comparison Matrix" || capTitle === "3-Candidate Compare Matrix") {
    return <div className="w-full max-w-5xl scale-[0.95] sm:scale-100 origin-center"><PresentationCompareApplications /></div>;
  }
  if (heading === "Automated Interview Scheduling" || heading === "Interview Scheduling & Slots" || capTitle === "Interview Scheduling & Slots") {
    return <div className="w-full max-w-3xl scale-[0.92] sm:scale-100 origin-center shadow-2xl rounded-3xl overflow-hidden relative bg-white border border-slate-200/90"><ClientScheduleInterviewModal
      isOpen={true}
      inline={true}
      candidate={{ name: "Devika Nair", role: "Lead Frontend Architect" }}
      onClose={() => {
      }}
      onSubmit={() => {
      }}
    /></div>;
  }
  if (heading === "Unified Candidate Intelligence Cards" || heading === "Unified Candidate Profiles") {
    return <div className="w-full max-w-md scale-[0.9] origin-center shadow-xl rounded-2xl overflow-hidden relative min-h-[580px] bg-white border border-slate-200"><CandidateProfileDrawer
      candidate={{ name: "Ananya Sharma", role: "Staff React Engineer", matchScore: 96, experience: "7 YOE", notice: "15 Days" }}
      inline={true}
      onClose={() => {
      }}
    /></div>;
  }
  if (heading === "Automated Lifecycle Summaries" || heading === "Fitment Scoring Engine" || heading === "Rejection Diagnostic Agent" || heading === "Fitment Scoring & Diagnostics") {
    return <div className="w-full max-w-4xl scale-[0.9] origin-center shadow-xl rounded-3xl overflow-hidden relative bg-white border border-slate-200 p-6 sm:p-8"><DiagnosticSourcingShowcase /></div>;
  }
  if (heading === "Recruitment Vendor Manager Approval & Change Requests" || heading === "Agency Manager Approval & Change Requests" || heading === "Digital T&C Negotiations" || heading === "Commercial Terms and Conditions" || capTitle === "Terms & Contract Negotiations") {
    return <CommercialTermsShowcase />;
  }
  if (heading === "Recruiter Assignment & Replacement Allocation" || heading === "Recruiter Allocation & Reassignment" || capTitle === "Recruiter Delivery & Allocation Matrix") {
    return <RecruiterAllocationShowcase />;
  }
  if (heading === "Automated Milestone Tenure Billing" || heading === "Commercial Margin Negotiator") {
    return <MilestoneBillingShowcase />;
  }
  if (heading === "90-Day Replacement Evaluation" || heading === "90-Day Replacement Guarantee") {
    return <div className="w-full max-w-xl scale-[0.92] sm:scale-100 origin-center shadow-xl rounded-3xl overflow-hidden relative bg-white border border-slate-200 p-2 sm:p-4"><EvaluateReplacementModal
      isOpen={true}
      inline={true}
      job={{
        jobRole: "Senior React Developer",
        clientName: "Global Cloud Systems",
        replacedCandidate: "Aditya Narayan",
        owner: "Talent Acquisition Team",
        validityLeft: "14 days remaining",
        replacementData: {
          reasonOption: "Candidate accepted competing offer / Counter-offer exit",
          dateOfJoining: "01-08-2026",
          guaranteePeriodDays: 90
        }
      }}
      onClose={() => {
      }}
      onAccept={() => {
      }}
      onReject={() => {
      }}
    /></div>;
  }
  if (heading === "Automated Candidate Pipeline Telemetry" || heading === "Cross-Stage Pipeline Telemetry" || heading === "Automated Candidate Pipeline" || capTitle === "Automated Candidate Pipeline") {
    return <RecruiterPipelineShowcase />;
  }
  if (heading === "Hiring Velocity & SLA Analytics" || heading === "Executive Requisition Analytics" || heading === "Requisition Health Pulse" || capTitle === "Hiring Velocity & SLA Analytics" || capTitle === "Requisition Health Pulse") {
    return <RequisitionHealthPulseShowcase />;
  }
  if (heading === "Recruiter Delivery & Allocation Matrix" || heading === "Recruiter Delivery & KPIs") {
    return <div className="w-full max-w-5xl scale-[0.9] origin-center shadow-xl rounded-3xl bg-white border border-slate-200 p-6 sm:p-8"><div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100"><div><div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Executive Performance Command</div><div className="text-lg font-bold text-slate-900">Hiring Velocity & Team Workload Telemetry</div></div><span className="px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold border border-blue-200">Live Team Matrix</span></div><RecruiterHeaderStats recruiters={[
      { id: "r1", status: "Active", targetAmount: 25e5, targetPositions: 12, tokens: 450 },
      { id: "r2", status: "Active", targetAmount: 18e5, targetPositions: 8, tokens: 320 },
      { id: "r3", status: "Active", targetAmount: 32e5, targetPositions: 15, tokens: 600 },
      { id: "r4", status: "Active", targetAmount: 15e5, targetPositions: 6, tokens: 210 }
    ]} /></div>;
  }
  if (heading === "Candidate Document Collection" || heading === "Candidate Document Collection & Intake" || heading === "Document Collection & Intake" || heading === "Real-Time Compliance Synchronization" || heading === "Real-Time Profile & Compliance Synchronization" || heading === "Document & BGV Audit" || capTitle === "Candidate Document Collection" || capTitle === "Document Collection & Intake") {
    return <DocumentIntakeShowcase />;
  }
  if (heading === "Support & Commercial Dispute Ticket Center" || capTitle === "Support & Commercial Dispute Ticket Center") {
    return <SupportTicketShowcase />;
  }
  return <div className="w-full max-w-3xl bg-white p-8 rounded-3xl shadow-xl border border-slate-200 text-center"><div className="text-sm font-semibold text-slate-700">{heading || capTitle}</div><p className="text-xs text-slate-400 mt-1">Interactive preview synchronized with live requisition data.</p></div>;
};
