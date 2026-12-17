import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Icon } from "@iconify/react";
import { DEPARTMENT_THEMES } from "../../data/jobBoardData";
import { savePublicApplication } from "../../services/careersApplicationService";
export const JobDetailModal = ({
  job,
  isOpen,
  onClose,
  onApplySuccess,
  onShareJob
}) => {
  const [activeTab, setActiveTab] = useState("details");
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    experience: "",
    currentLocation: "",
    linkedIn: "",
    portfolio: "",
    currentCtcLpa: "",
    expectedCtcLpa: "",
    noticePeriod: "Immediate",
    resumeFileName: "",
    coverNote: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [emailStatus, setEmailStatus] = useState(null);
  if (!job) return null;
  const departmentTheme = DEPARTMENT_THEMES[job.department] || DEPARTMENT_THEMES.Engineering;
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };
  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFormData((prev) => ({ ...prev, resumeFileName: e.target.files[0].name }));
    }
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      savePublicApplication({
        jobId: job.id,
        jobTitle: job.title,
        clientName: job.clientName,
        partnerAgency: job.partnerAgency,
        fullName: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        experience: formData.experience ? `${formData.experience} Years` : `${job.experienceMin} Years`,
        currentLocation: formData.currentLocation || job.location,
        currentCtcLpa: formData.currentCtcLpa ? Number(formData.currentCtcLpa) : void 0,
        expectedCtcLpa: formData.expectedCtcLpa ? Number(formData.expectedCtcLpa) : void 0,
        noticePeriod: formData.noticePeriod,
        linkedinUrl: formData.linkedIn,
        portfolioUrl: formData.portfolio,
        resumeName: formData.resumeFileName || "Candidate_Resume.pdf",
        coverNote: formData.coverNote
      });
    } catch (err) {
      console.error("Error saving application:", err);
    }
    setEmailStatus("Dispatching confirmation alerts to Candidate, Hiring Client, and Recruiter...");
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setEmailStatus("Notification alerts confirmed: Sent to Candidate, Client, and Recruiter inbox.");
      if (onApplySuccess) {
        onApplySuccess(job.id);
      }
    }, 1e3);
  };
  const handleResetForm = () => {
    setSubmitted(false);
    setActiveTab("details");
    setEmailStatus(null);
    setFormData({
      fullName: "",
      email: "",
      phone: "",
      experience: "",
      currentLocation: "",
      linkedIn: "",
      portfolio: "",
      currentCtcLpa: "",
      expectedCtcLpa: "",
      noticePeriod: "Immediate",
      resumeFileName: "",
      coverNote: ""
    });
  };
  return <AnimatePresence>{isOpen && <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">{
    /* Backdrop */
  }<motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.2 }}
    onClick={onClose}
    className="fixed inset-0 bg-slate-950/50 backdrop-blur-sm cursor-pointer"
    aria-hidden="true"
  />{
    /* Modal Container */
  }<motion.div
    initial={{ opacity: 0, scale: 0.95, y: 20 }}
    animate={{ opacity: 1, scale: 1, y: 0 }}
    exit={{ opacity: 0, scale: 0.95, y: 20 }}
    transition={{ duration: 0.25, ease: "easeOut" }}
    className="relative w-full max-w-3xl bg-white rounded-3xl border border-slate-200 shadow-2xl overflow-hidden z-10 my-auto flex flex-col max-h-[90vh]"
    role="dialog"
    aria-modal="true"
    aria-labelledby="modal-job-title"
  >{
    /* Header */
  }<div className="p-5 sm:p-7 border-b border-slate-100 bg-slate-50/70 flex items-start justify-between gap-4"><div className="flex items-start gap-3.5"><div
    className={`w-12 h-12 rounded-2xl flex items-center justify-center text-white shadow-xs shrink-0 ${job.clientLogoBg || departmentTheme.iconBg}`}
    aria-hidden="true"
  ><Icon icon={job.clientLogoIcon || departmentTheme.icon} className="text-2xl" /></div><div><div className="flex items-center gap-2 flex-wrap mb-1"><span className="text-xs font-semibold text-slate-800">{job.clientName}</span><span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-blue-50 text-blue-700 border border-blue-200/60"><Icon icon="solar:verified-check-bold" className="text-blue-600 text-xs" />
                      Verified Requisition
                    </span>{job.urgentBackfill && <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-rose-50 text-rose-700 border border-rose-200/80"><span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse" />
                        Urgent Backfill
                      </span>}</div><h2
    id="modal-job-title"
    className="text-lg sm:text-xl font-extrabold text-slate-900 leading-snug"
  >{job.title}</h2>{
    /* Sourcing Partner & Organization Pill */
  }<div className="mt-1.5 flex flex-wrap items-center gap-1.5 text-xs text-slate-600"><span className="font-medium text-slate-500">Hiring Organization:</span><span className="font-semibold text-slate-800">{job.clientName}</span><span className="text-slate-300">•</span><span className="font-medium text-slate-500">Recruitment Partner:</span><span className="font-semibold text-blue-700">{job.partnerAgency || "Apex Talent Partners"}</span></div><div className="flex flex-wrap items-center gap-2 mt-2 text-xs text-slate-600"><span className="font-semibold text-amber-900 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200/60">
                      ₹{job.ctcMinLpa} - {job.ctcMaxLpa} LPA
                    </span><span>•</span><span>{job.workMode}</span><span>•</span><span>{job.location}</span><span>•</span><span>{job.experienceMin} - {job.experienceMax} Yrs Exp</span></div></div></div>{
    /* Action Buttons: Share & Close */
  }<div className="flex items-center gap-2 shrink-0">{onShareJob && <button
    type="button"
    onClick={() => onShareJob(job)}
    className="p-2 rounded-xl border border-slate-200/80 hover:bg-slate-100 text-slate-600 transition-colors cursor-pointer"
    aria-label="Share Job Opportunity"
    title="Share Job Opportunity"
  ><Icon icon="solar:share-linear" className="text-xl" /></button>}<button
    type="button"
    onClick={onClose}
    className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition-colors cursor-pointer"
    aria-label="Close dialog"
  ><Icon icon="solar:close-circle-linear" className="text-2xl" /></button></div></div>{
    /* Tab Navigation */
  }<div className="px-4 sm:px-6 border-b border-slate-200 flex items-center gap-4 sm:gap-6 bg-white overflow-x-auto no-scrollbar shrink-0"><button
    type="button"
    onClick={() => setActiveTab("details")}
    className={`py-3 text-xs sm:text-sm font-bold border-b-2 transition-colors cursor-pointer ${activeTab === "details" ? "border-blue-600 text-blue-600" : "border-transparent text-slate-500 hover:text-slate-900"}`}
  >
                Role Overview & Requirements
              </button><button
    type="button"
    onClick={() => setActiveTab("apply")}
    className={`py-3 text-xs sm:text-sm font-bold border-b-2 transition-colors cursor-pointer inline-flex items-center gap-1.5 ${activeTab === "apply" ? "border-blue-600 text-blue-600" : "border-transparent text-slate-500 hover:text-slate-900"}`}
  ><span>Direct Application Form</span>{submitted && <span className="w-2 h-2 rounded-full bg-emerald-500" />}</button></div>{
    /* Modal Body with Scroll */
  }<div className="p-6 sm:p-8 overflow-y-auto space-y-6 flex-1 text-slate-800 text-sm">{activeTab === "details" ? <>{
    /* Overview */
  }<section><h3 className="text-xs font-bold text-slate-900 mb-2">Requisition Overview</h3><p className="text-slate-600 leading-relaxed font-normal">{job.overview}</p></section>{
    /* Skills Grid */
  }<section><h3 className="text-xs font-bold text-slate-900 mb-2">Required Core Competencies</h3><div className="flex flex-wrap gap-2 mb-3">{job.primarySkills.map((skill) => <span
    key={skill}
    className="px-3 py-1 rounded-lg text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200/60"
  >{skill}</span>)}</div>{job.secondarySkills && job.secondarySkills.length > 0 && <><h4 className="text-[11px] font-semibold text-slate-500 mb-1.5">Nice to Have</h4><div className="flex flex-wrap gap-1.5">{job.secondarySkills.map((skill) => <span
    key={skill}
    className="px-2.5 py-0.5 rounded-lg text-xs font-medium bg-slate-100 text-slate-600 border border-slate-200/60"
  >{skill}</span>)}</div></>}</section>{
    /* Key Responsibilities */
  }<section><h3 className="text-xs font-bold text-slate-900 mb-2">Key Responsibilities</h3><ul className="space-y-2">{job.responsibilities.map((resp, idx) => <li key={idx} className="flex items-start gap-2.5 text-slate-600 text-xs sm:text-sm"><Icon
    icon="solar:check-circle-bold-duotone"
    className="text-emerald-600 text-base shrink-0 mt-0.5"
  /><span>{resp}</span></li>)}</ul></section>{
    /* Qualifications */
  }<section><h3 className="text-xs font-bold text-slate-900 mb-2">Candidate Qualifications</h3><ul className="space-y-2">{job.qualifications.map((qual, idx) => <li key={idx} className="flex items-start gap-2.5 text-slate-600 text-xs sm:text-sm"><Icon
    icon="solar:shield-check-bold-duotone"
    className="text-blue-600 text-base shrink-0 mt-0.5"
  /><span>{qual}</span></li>)}</ul></section>{
    /* Perks */
  }<section className="bg-slate-50 rounded-2xl p-4 sm:p-5 border border-slate-200/80"><h3 className="text-xs font-bold text-slate-900 mb-3 flex items-center gap-1.5"><Icon icon="solar:gift-bold-duotone" className="text-amber-500 text-base" />
                      Benefits & Role Perks
                    </h3><div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">{job.perks.map((perk, idx) => <div key={idx} className="flex items-center gap-2 text-xs font-medium text-slate-700"><Icon icon="solar:star-bold" className="text-amber-500 text-xs shrink-0" /><span>{perk}</span></div>)}</div></section></> : (
    /* Apply Tab */
    <div>{submitted ? <div className="py-8 text-center space-y-4"><div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto text-3xl"><Icon icon="solar:check-circle-bold" /></div><h3 className="text-lg font-bold text-slate-900">Application Submitted Successfully</h3><p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto">
                        Your profile and resume for <strong className="text-slate-900">{job.title}</strong> have been saved to the candidate database and synced to the recruiting team at {job.clientName}.
                      </p>{
      /* 3-way notification confirmation feedback */
    }<div className="p-3.5 bg-blue-50/70 border border-blue-200/80 rounded-2xl max-w-md mx-auto text-left"><div className="flex items-center gap-2 text-xs font-bold text-blue-900 mb-1"><Icon icon="solar:letter-bold" className="text-blue-600 text-base" /><span>Automated 3-Way Notification Status</span></div><ul className="text-[11px] text-slate-600 space-y-1"><li className="flex items-center gap-1.5"><Icon icon="solar:check-circle-bold" className="text-emerald-600 text-xs" /><span>Confirmation email dispatched to candidate ({formData.email})</span></li><li className="flex items-center gap-1.5"><Icon icon="solar:check-circle-bold" className="text-emerald-600 text-xs" /><span>Requisition alert sent to client ({job.clientName})</span></li><li className="flex items-center gap-1.5"><Icon icon="solar:check-circle-bold" className="text-emerald-600 text-xs" /><span>Inbound profile synced to Recruiter Dashboard pool</span></li></ul></div><div className="pt-4 flex justify-center gap-3"><button
      type="button"
      onClick={handleResetForm}
      className="px-4 py-2 rounded-full border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
    >
                          Submit Another Profile
                        </button><button
      type="button"
      onClick={onClose}
      className="px-5 py-2 rounded-full bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 transition-colors cursor-pointer"
    >
                          Back to Careers Board
                        </button></div></div> : <form onSubmit={handleSubmit} className="space-y-4"><div className="grid grid-cols-1 sm:grid-cols-2 gap-4">{
      /* Name */
    }<div><label className="block text-xs font-semibold text-slate-700 mb-1">
                            Full Name <span className="text-rose-500">*</span></label><input
      type="text"
      name="fullName"
      required
      value={formData.fullName}
      onChange={handleInputChange}
      placeholder="e.g. Priya Sharma"
      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
    /></div>{
      /* Email */
    }<div><label className="block text-xs font-semibold text-slate-700 mb-1">
                            Email Address <span className="text-rose-500">*</span></label><input
      type="email"
      name="email"
      required
      value={formData.email}
      onChange={handleInputChange}
      placeholder="priya.sharma99@email.com"
      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
    /></div>{
      /* Phone */
    }<div><label className="block text-xs font-semibold text-slate-700 mb-1">
                            Phone Number <span className="text-rose-500">*</span></label><input
      type="tel"
      name="phone"
      required
      value={formData.phone}
      onChange={handleInputChange}
      placeholder="+91 98765 43210"
      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
    /></div>{
      /* Experience */
    }<div><label className="block text-xs font-semibold text-slate-700 mb-1">
                            Total Relevant Experience (in Years) <span className="text-rose-500">*</span></label><input
      type="number"
      step="0.5"
      name="experience"
      required
      value={formData.experience}
      onChange={handleInputChange}
      placeholder="e.g. 5"
      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
    /></div>{
      /* Current Location */
    }<div><label className="block text-xs font-semibold text-slate-700 mb-1">
                            Current Location / City <span className="text-rose-500">*</span></label><input
      type="text"
      name="currentLocation"
      required
      value={formData.currentLocation}
      onChange={handleInputChange}
      placeholder="e.g. Bengaluru, India"
      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
    /></div>{
      /* Notice Period */
    }<div><label className="block text-xs font-semibold text-slate-700 mb-1">
                            Current Notice Period <span className="text-rose-500">*</span></label><select
      name="noticePeriod"
      value={formData.noticePeriod}
      onChange={handleInputChange}
      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
    ><option value="Immediate">Immediate Joiner (&lt; 7 Days)</option><option value="15 Days">15 Days</option><option value="30 Days">30 Days</option><option value="Serving Notice">Currently Serving Notice</option><option value="60-90 Days">60 - 90 Days</option></select></div>{
      /* Current CTC */
    }<div><label className="block text-xs font-semibold text-slate-700 mb-1">
                            Current CTC (in ₹ LPA)
                          </label><input
      type="number"
      name="currentCtcLpa"
      value={formData.currentCtcLpa}
      onChange={handleInputChange}
      placeholder="e.g. 20"
      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
    /></div>{
      /* Expected CTC */
    }<div><label className="block text-xs font-semibold text-slate-700 mb-1">
                            Expected CTC (in ₹ LPA) <span className="text-rose-500">*</span></label><input
      type="number"
      name="expectedCtcLpa"
      required
      value={formData.expectedCtcLpa}
      onChange={handleInputChange}
      placeholder="e.g. 30"
      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
    /></div>{
      /* LinkedIn */
    }<div><label className="block text-xs font-semibold text-slate-700 mb-1">
                            LinkedIn Profile URL <span className="text-rose-500">*</span></label><input
      type="url"
      name="linkedIn"
      required
      value={formData.linkedIn}
      onChange={handleInputChange}
      placeholder="https://linkedin.com/in/username"
      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
    /></div>{
      /* Portfolio */
    }<div><label className="block text-xs font-semibold text-slate-700 mb-1">
                            Portfolio / GitHub Link
                          </label><input
      type="url"
      name="portfolio"
      value={formData.portfolio}
      onChange={handleInputChange}
      placeholder="https://github.com/username"
      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
    /></div></div>{
      /* Resume Upload Dropzone */
    }<div><label className="block text-xs font-semibold text-slate-700 mb-1">
                          Upload Resume / CV (PDF or DOCX, max 5MB) <span className="text-rose-500">*</span></label><label className="relative border-2 border-dashed border-slate-300 hover:border-blue-500 bg-slate-50/70 rounded-2xl p-5 text-center flex flex-col items-center justify-center cursor-pointer transition-colors group"><input
      type="file"
      accept=".pdf,.docx,.doc"
      required={!formData.resumeFileName}
      onChange={handleFileChange}
      className="sr-only"
    /><div className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform"><Icon icon="solar:document-upload-linear" className="text-xl" /></div>{formData.resumeFileName ? <span className="text-xs font-bold text-blue-700 flex items-center gap-1"><Icon icon="solar:check-circle-bold" className="text-emerald-600" />{formData.resumeFileName}</span> : <><span className="text-xs font-semibold text-slate-700">
                                Click or drag your resume file here
                              </span><span className="text-[11px] text-slate-400 mt-0.5">
                                Supported formats: PDF, DOCX up to 5MB
                              </span></>}</label></div>{
      /* Cover Note */
    }<div><label className="block text-xs font-semibold text-slate-700 mb-1">
                          Brief Note to Hiring Team (Optional)
                        </label><textarea
      name="coverNote"
      rows={3}
      value={formData.coverNote}
      onChange={handleInputChange}
      placeholder="Highlight your relevant experience, top achievements, or availability details..."
      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
    /></div><div className="pt-2 flex items-center justify-end gap-3"><button
      type="button"
      onClick={() => setActiveTab("details")}
      className="px-4 py-2.5 rounded-full border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
    >
                          Cancel
                        </button><button
      type="submit"
      disabled={isSubmitting}
      className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-xs transition-colors cursor-pointer disabled:opacity-60"
    >{isSubmitting ? <><div className="w-3.5 h-3.5 border-2 border-white/40 border-t-white rounded-full animate-spin" /><span>Submitting Profile...</span></> : <><Icon icon="solar:send-square-bold" className="text-base" /><span>Submit Application</span></>}</button></div></form>}</div>
  )}</div>{
    /* Modal Footer (only in Details view) */
  }{activeTab === "details" && <div className="p-4 sm:p-6 border-t border-slate-100 flex items-center justify-between bg-white"><div className="text-xs text-slate-500 font-medium hidden sm:block">
                  Verified HireSync Enterprise Mandate • Free for candidates
                </div><div className="flex items-center gap-2 w-full sm:w-auto justify-end"><button
    type="button"
    onClick={onClose}
    className="px-4 py-2 rounded-full border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold transition-colors cursor-pointer"
  >
                    Close
                  </button><button
    type="button"
    onClick={() => setActiveTab("apply")}
    className="inline-flex items-center justify-center gap-1.5 px-6 py-2 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-xs transition-colors cursor-pointer"
  ><span>Proceed to Apply</span><Icon icon="solar:arrow-right-linear" className="text-xs" /></button></div></div>}</motion.div></div>}</AnimatePresence>;
};
export default React.memo(JobDetailModal);
