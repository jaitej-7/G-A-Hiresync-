export const RecruiterPipelineShowcase = () => {
  const sampleJob = {
    id: "#JOB-GLOBAL_CORP-20261028-042",
    title: "Senior Full Stack React Architect",
    company: "Acme Cloud Technologies",
    location: "Bangalore (Hybrid)",
    expMin: "5",
    expMax: "9",
    ctcMin: "22",
    ctcMax: "32",
    noticePeriod: "Max 30 Days",
    logisticsDeadline: "2026-11-15"
  };
  return <div className="w-full max-w-5xl rounded-2xl bg-white border border-slate-200/90 shadow-xl overflow-hidden text-left">{
    /* Top Browser / App Window Chrome */
  }<div className="bg-slate-50/90 px-5 py-3 border-b border-slate-200/80 flex items-center justify-between"><div className="flex items-center gap-2"><div className="w-2.5 h-2.5 rounded-full bg-rose-400" /><div className="w-2.5 h-2.5 rounded-full bg-amber-400" /><div className="w-2.5 h-2.5 rounded-full bg-emerald-400" /><span className="text-[11px] font-mono text-slate-400 ml-2">
            app.gahiresync.com/recruiter/job-pipeline
          </span></div><div className="flex items-center gap-2"><span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 text-[11px] font-bold border border-blue-200">
            Recruiter Live Candidate Pipeline
          </span></div></div>{
    /* Recruiter Job Pipeline Viewport Container */
  }<div className="p-4 sm:p-6 bg-slate-50/50 max-h-[720px] overflow-y-auto"><JobPipelinePage
    jobContext={{
      job: sampleJob,
      initialPhase: "All",
      source: "jobs-active"
    }}
    onBackToJobs={() => {
    }}
    onNavigate={() => {
    }}
  /></div></div>;
};
export default RecruiterPipelineShowcase;
