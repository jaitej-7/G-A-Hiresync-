import { useState } from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Icon } from "@iconify/react";
import { motion } from "framer-motion";
import { MOCK_JOBS } from "../data/jobBoardData";
import { savePublicApplication } from "../services/careersApplicationService";
export const JobDetailPage = () => {
  const { id } = useParams();
  const job = MOCK_JOBS.find((j) => j.id === id || j.slug === id);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    experience: "",
    currentLocation: "",
    noticePeriod: "Immediate (15 Days or less)",
    currentCtcLpa: "",
    expectedCtcLpa: "",
    linkedinUrl: "",
    portfolioUrl: "",
    coverNote: ""
  });
  const [resumeFile, setResumeFile] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [applicationId, setApplicationId] = useState(null);
  if (!job) {
    return <Navigate to="/careers" replace />;
  }
  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setResumeFile(e.target.files[0]);
    }
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const result = await savePublicApplication({
        jobId: job.id,
        jobTitle: job.title,
        clientName: job.clientName,
        partnerAgency: job.partnerAgency || "Apex Talent Partners",
        fullName: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        totalExperienceYears: formData.experience,
        currentLocation: formData.currentLocation,
        noticePeriod: formData.noticePeriod,
        currentCtcLpa: formData.currentCtcLpa ? parseFloat(formData.currentCtcLpa) : void 0,
        expectedCtcLpa: formData.expectedCtcLpa ? parseFloat(formData.expectedCtcLpa) : void 0,
        linkedinUrl: formData.linkedinUrl,
        portfolioUrl: formData.portfolioUrl || void 0,
        coverNote: formData.coverNote || void 0,
        resumeFileName: resumeFile?.name || "Resume_Attached.pdf"
      });
      setApplicationId(result.id);
      setIsSubmitted(true);
    } catch (err) {
      console.error("Submission failed", err);
    } finally {
      setIsSubmitting(false);
    }
  };
  return <div className="min-h-screen bg-[#FAFAF9] text-slate-950 pt-24 pb-20 selection:bg-blue-100 selection:text-blue-900"><Helmet><title>{job.title} at {job.clientName} | HireSync Jobs Hub</title><meta name="description" content={job.shortDescription} /></Helmet>{
    /* Main Single Centered Column (max-w-4xl) */
  }<div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">{
    /* Symmetrical Breadcrumbs */
  }<nav aria-label="Breadcrumbs" className="mb-6"><ol className="flex items-center gap-2 text-xs text-slate-500 font-medium flex-wrap"><li><Link to="/" className="hover:text-blue-600 transition-colors">
                Home
              </Link></li><li aria-hidden="true" className="text-slate-300">/</li><li><Link to="/careers" className="hover:text-blue-600 transition-colors">
                Jobs Hub
              </Link></li><li aria-hidden="true" className="text-slate-300">/</li><li><span className="text-slate-500">{job.department}</span></li><li aria-hidden="true" className="text-slate-300">/</li><li className="text-slate-800 font-semibold truncate max-w-[240px]">{job.title}</li></ol></nav>{
    /* Hero Card: Header Overview with Structured Badges */
  }<div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-xs mb-8"><div className="flex flex-col sm:flex-row items-start justify-between gap-5"><div className="flex-1 space-y-3">{
    /* Attribution */
  }<div className="flex items-center gap-2 flex-wrap text-xs"><span className="font-bold text-slate-900">{job.clientName}</span><span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/60 text-[11px]"><Icon icon="solar:verified-check-bold" className="text-emerald-600 text-xs" />
                  Verified Requisition
                </span><span className="text-slate-400">•</span><span className="text-slate-500">
                  Sourced via <strong className="text-blue-700 font-semibold">{job.partnerAgency || "Apex Talent Partners"}</strong></span></div>{
    /* Title & Role */
  }<h1 className="text-[36px] font-extrabold text-slate-900 tracking-tight">{job.title}</h1>{
    /* Comprehensive Key Attribute Badges */
  }<div className="flex flex-wrap items-center gap-2 pt-1">{
    /* 1. Salary / CTC */
  }<span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-amber-50 text-amber-900 border border-amber-200/70"><Icon icon="solar:wallet-money-linear" className="text-amber-600 text-sm" /><span>Salary: ₹{job.ctcMinLpa} - {job.ctcMaxLpa} LPA</span></span>{
    /* 2. Experience */
  }<span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-800"><Icon icon="solar:briefcase-linear" className="text-slate-500 text-sm" /><span>Experience: {job.experienceMin} - {job.experienceMax} Yrs</span></span>{
    /* 3. Location & Work Mode */
  }<span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-800"><Icon icon="solar:map-point-linear" className="text-slate-500 text-sm" /><span>Location: {job.location} ({job.workMode})</span></span>{
    /* 4. Notice Period */
  }<span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200/60"><Icon icon="solar:clock-circle-linear" className="text-blue-500 text-sm" /><span>Notice Period: {job.noticePeriodRequired}</span></span>{
    /* 5. Number of Open Positions */
  }<span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-purple-50 text-purple-700 border border-purple-200/60"><Icon icon="solar:users-group-two-rounded-linear" className="text-purple-500 text-sm" /><span>Open Positions: 2 Vacancies</span></span>{
    /* 6. Industry & Job Type */
  }<span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-700"><span>Industry: {job.clientIndustry} ({job.jobType})</span></span></div></div>{
    /* Quick Action */
  }<div className="self-end sm:self-start shrink-0"><a
    href="#apply-section"
    className="inline-flex items-center justify-center gap-1.5 px-6 py-2.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-bold shadow-xs transition-colors"
  ><span>Apply for this Role</span><Icon icon="solar:arrow-down-linear" className="text-xs" /></a></div></div></div>{
    /* Structured Content Sections */
  }<div className="space-y-6">{
    /* 1. Job Description & Role Overview */
  }<section className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-xs"><h2 className="text-base sm:text-lg font-bold text-slate-900 mb-3 flex items-center gap-2"><Icon icon="solar:notes-linear" className="text-blue-600 text-xl" /><span>Job Description & Role Overview</span></h2><p className="text-sm text-slate-600 leading-relaxed font-normal whitespace-pre-line">{job.overview || job.shortDescription}</p></section>{
    /* 2. Key Responsibilities */
  }<section className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-xs"><h2 className="text-base sm:text-lg font-bold text-slate-900 mb-4 flex items-center gap-2"><Icon icon="solar:checklist-minimalistic-linear" className="text-indigo-600 text-xl" /><span>Key Responsibilities</span></h2><ul className="space-y-3">{job.responsibilities.map((resp, idx) => <li key={idx} className="flex items-start gap-3 text-sm text-slate-600 font-normal leading-relaxed"><span className="w-5 h-5 rounded-full bg-indigo-50 text-indigo-700 flex items-center justify-center text-xs shrink-0 mt-0.5 font-semibold">{idx + 1}</span><span>{resp}</span></li>)}</ul></section>{
    /* 3. Mandatory Requirements */
  }<section className="bg-white rounded-3xl border border-rose-200/80 bg-rose-50/10 p-6 sm:p-8 shadow-xs"><h2 className="text-base sm:text-lg font-bold text-slate-900 mb-4 flex items-center gap-2"><Icon icon="solar:danger-triangle-linear" className="text-rose-600 text-xl" /><span>Mandatory Requirements</span></h2><ul className="space-y-3"><li className="flex items-start gap-3 text-sm text-slate-700 font-medium leading-relaxed"><Icon icon="solar:check-circle-bold" className="text-rose-600 text-base shrink-0 mt-0.5" /><span>Minimum {job.experienceMin}+ years of active production experience in {job.primarySkills.slice(0, 3).join(", ")}.</span></li><li className="flex items-start gap-3 text-sm text-slate-700 font-medium leading-relaxed"><Icon icon="solar:check-circle-bold" className="text-rose-600 text-base shrink-0 mt-0.5" /><span>Notice period strictly ≤ {job.noticePeriodRequired} (candidates currently serving notice or with immediate availability given priority).</span></li><li className="flex items-start gap-3 text-sm text-slate-700 font-medium leading-relaxed"><Icon icon="solar:check-circle-bold" className="text-rose-600 text-base shrink-0 mt-0.5" /><span>Comfortable with {job.workMode} working arrangements based out of {job.location}.</span></li><li className="flex items-start gap-3 text-sm text-slate-700 font-medium leading-relaxed"><Icon icon="solar:check-circle-bold" className="text-rose-600 text-base shrink-0 mt-0.5" /><span>Hands-on architectural capability in high-concurrency database schema design and distributed workflows.</span></li></ul></section>{
    /* 4. Skills (Primary Technical & Secondary) */
  }<section className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-xs"><h2 className="text-base sm:text-lg font-bold text-slate-900 mb-4 flex items-center gap-2"><Icon icon="solar:cpu-bolt-linear" className="text-blue-600 text-xl" /><span>Technical Skills & Tooling</span></h2><div className="mb-4"><h3 className="text-xs font-bold text-slate-700 mb-2">Primary Required Skills:</h3><div className="flex flex-wrap gap-2">{job.primarySkills.map((skill) => <span
    key={skill}
    className="px-3 py-1 rounded-xl text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200/60"
  >{skill}</span>)}</div></div>{job.secondarySkills && job.secondarySkills.length > 0 && <div><h3 className="text-xs font-bold text-slate-700 mb-2">Secondary / Advantageous Skills:</h3><div className="flex flex-wrap gap-2">{job.secondarySkills.map((skill) => <span
    key={skill}
    className="px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-100 text-slate-600 border border-slate-200/60"
  >{skill}</span>)}</div></div>}</section>{
    /* 5. Qualifications & Profile Requirements */
  }<section className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-xs"><h2 className="text-base sm:text-lg font-bold text-slate-900 mb-4 flex items-center gap-2"><Icon icon="solar:diploma-verified-linear" className="text-emerald-600 text-xl" /><span>Educational & Experience Qualifications</span></h2><ul className="space-y-3">{job.qualifications.map((qual, idx) => <li key={idx} className="flex items-start gap-3 text-sm text-slate-600 font-normal leading-relaxed"><Icon icon="solar:check-circle-bold" className="text-emerald-600 text-base shrink-0 mt-1" /><span>{qual}</span></li>)}</ul></section>{
    /* 6. Benefits & Perks */
  }{job.perks && job.perks.length > 0 && <section className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-xs"><h2 className="text-base sm:text-lg font-bold text-slate-900 mb-4 flex items-center gap-2"><Icon icon="solar:gift-linear" className="text-purple-600 text-xl" /><span>Benefits & Perks</span></h2><div className="grid grid-cols-1 sm:grid-cols-2 gap-3">{job.perks.map((perk, idx) => <div key={idx} className="flex items-center gap-2.5 p-3 rounded-2xl bg-slate-50 border border-slate-200/70"><Icon icon="solar:star-fall-minimalistic-linear" className="text-purple-600 text-base shrink-0" /><span className="text-xs font-medium text-slate-700">{perk}</span></div>)}</div></section>}{
    /* 7. Direct Application Section */
  }<section id="apply-section" className="bg-white rounded-3xl border border-blue-200/80 p-6 sm:p-8 shadow-md scroll-mt-28"><div className="pb-4 border-b border-slate-100 mb-6"><h3 className="text-lg font-bold text-slate-900">Direct Application</h3><p className="text-xs text-slate-500 font-normal mt-0.5">
                Direct review by {job.clientName} and {job.partnerAgency || "Apex Talent Partners"}</p></div>{isSubmitted ? <motion.div
    initial={{ opacity: 0, scale: 0.95 }}
    animate={{ opacity: 1, scale: 1 }}
    className="py-8 text-center"
  ><div className="w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-600 text-3xl flex items-center justify-center mx-auto mb-4"><Icon icon="solar:check-circle-bold" /></div><h4 className="text-lg font-bold text-slate-900 mb-1">Application Submitted Successfully!</h4><p className="text-xs text-slate-600 mb-4 font-normal leading-relaxed max-w-md mx-auto">
                  Your profile has been encrypted and delivered directly to the hiring managers at {job.clientName}.
                </p><div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 text-left text-xs space-y-2 mb-6 max-w-md mx-auto"><div className="flex justify-between"><span className="text-slate-500">Tracking Reference:</span><span className="font-mono font-bold text-slate-900">{applicationId}</span></div><div className="flex justify-between"><span className="text-slate-500">Candidate:</span><span className="font-semibold text-slate-800">{formData.fullName}</span></div><div className="flex justify-between"><span className="text-slate-500">Role:</span><span className="font-semibold text-slate-800">{job.title}</span></div></div><Link
    to="/careers"
    className="inline-flex items-center justify-center gap-1.5 px-6 py-2.5 rounded-full bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition-colors"
  ><Icon icon="solar:arrow-left-linear" /><span>Back to All Requisitions</span></Link></motion.div> : <form onSubmit={handleSubmit} className="space-y-4"><div className="grid grid-cols-1 sm:grid-cols-2 gap-4"><div><label className="block text-xs font-semibold text-slate-700 mb-1">
                      Full Name <span className="text-rose-500">*</span></label><input
    type="text"
    required
    placeholder="e.g. Aditi Sharma"
    value={formData.fullName}
    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
    className="w-full text-xs text-slate-800 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
  /></div><div><label className="block text-xs font-semibold text-slate-700 mb-1">
                      Work Email <span className="text-rose-500">*</span></label><input
    type="email"
    required
    placeholder="aditi@example.com"
    value={formData.email}
    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
    className="w-full text-xs text-slate-800 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
  /></div></div><div className="grid grid-cols-1 sm:grid-cols-2 gap-4"><div><label className="block text-xs font-semibold text-slate-700 mb-1">
                      Phone Number <span className="text-rose-500">*</span></label><input
    type="tel"
    required
    placeholder="+91 98765 43210"
    value={formData.phone}
    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
    className="w-full text-xs text-slate-800 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
  /></div><div><label className="block text-xs font-semibold text-slate-700 mb-1">
                      Total Experience <span className="text-rose-500">*</span></label><input
    type="text"
    required
    placeholder="e.g. 5.5 Years"
    value={formData.experience}
    onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
    className="w-full text-xs text-slate-800 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
  /></div></div><div className="grid grid-cols-1 sm:grid-cols-3 gap-4"><div><label className="block text-xs font-semibold text-slate-700 mb-1">
                      Current Location <span className="text-rose-500">*</span></label><input
    type="text"
    required
    placeholder="e.g. Bengaluru"
    value={formData.currentLocation}
    onChange={(e) => setFormData({ ...formData, currentLocation: e.target.value })}
    className="w-full text-xs text-slate-800 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
  /></div><div><label className="block text-xs font-semibold text-slate-700 mb-1">
                      Notice Period <span className="text-rose-500">*</span></label><select
    value={formData.noticePeriod}
    onChange={(e) => setFormData({ ...formData, noticePeriod: e.target.value })}
    className="w-full text-xs text-slate-800 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 focus:bg-white focus:outline-none font-medium cursor-pointer"
  ><option value="Immediate (15 Days or less)">Immediate (≤15 Days)</option><option value="30 Days">30 Days</option><option value="60 Days">60 Days</option><option value="90 Days">90 Days</option><option value="Currently Serving Notice">Serving Notice</option></select></div><div><label className="block text-xs font-semibold text-slate-700 mb-1">
                      Expected CTC (LPA)
                    </label><input
    type="text"
    placeholder="e.g. ₹32 LPA"
    value={formData.expectedCtcLpa}
    onChange={(e) => setFormData({ ...formData, expectedCtcLpa: e.target.value })}
    className="w-full text-xs text-slate-800 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 focus:bg-white focus:outline-none"
  /></div></div><div><label className="block text-xs font-semibold text-slate-700 mb-1">
                    LinkedIn Profile URL <span className="text-rose-500">*</span></label><input
    type="url"
    required
    placeholder="https://linkedin.com/in/username"
    value={formData.linkedinUrl}
    onChange={(e) => setFormData({ ...formData, linkedinUrl: e.target.value })}
    className="w-full text-xs text-slate-800 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 focus:bg-white focus:outline-none"
  /></div>{
    /* Resume Upload Dropzone */
  }<div><label className="block text-xs font-semibold text-slate-700 mb-1">
                    Upload Resume / CV (PDF, DOCX) <span className="text-rose-500">*</span></label><label className="relative border-2 border-dashed border-slate-300 hover:border-blue-500 bg-slate-50 hover:bg-blue-50/40 rounded-2xl p-5 flex flex-col items-center justify-center text-center cursor-pointer transition-colors group"><Icon
    icon={resumeFile ? "solar:document-bold" : "solar:upload-track-linear"}
    className={`text-3xl mb-1 ${resumeFile ? "text-blue-600" : "text-slate-400 group-hover:text-blue-600"}`}
  /><span className="text-xs font-medium text-slate-700 truncate max-w-sm">{resumeFile ? resumeFile.name : "Click to select or drag and drop resume"}</span><span className="text-[11px] text-slate-400 mt-0.5">Maximum file size: 10 MB (PDF or DOCX)</span><input
    type="file"
    accept=".pdf,.docx,.doc"
    onChange={handleFileChange}
    className="sr-only"
  /></label></div><button
    type="submit"
    disabled={isSubmitting}
    className="w-full py-3.5 rounded-full bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white text-xs sm:text-sm font-bold shadow-xs transition-colors flex items-center justify-center gap-2 cursor-pointer mt-4"
  >{isSubmitting ? <><Icon icon="solar:spinner-linear" className="animate-spin text-base" /><span>Submitting Application...</span></> : <><span>Submit Application</span><Icon icon="solar:arrow-right-linear" /></>}</button><p className="text-[11px] text-slate-400 text-center leading-relaxed">
                  Direct submission encrypted under G A Hiresync zero-leakage vault architecture.
                </p></form>}</section></div></div></div>;
};
export default JobDetailPage;
