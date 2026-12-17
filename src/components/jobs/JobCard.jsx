import React from "react";
import { Link } from "react-router-dom";
import { Icon } from "@iconify/react";
export const JobCard = ({ job }) => {
  return <article
    className="group rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-7 shadow-xs hover:shadow-md hover:border-blue-300 transition-all duration-200 space-y-4"
    aria-labelledby={`job-title-${job.id}`}
  >{
    /* 1. Header Attribution Line */
  }<div className="flex items-center gap-2 flex-wrap text-xs"><span className="font-bold text-slate-900">{job.clientName}</span><span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/60"><Icon icon="solar:verified-check-bold" className="text-emerald-600 text-xs" />
          Verified
        </span><span className="text-slate-300">•</span><span className="text-slate-500 font-normal">
          Sourced via <strong className="text-blue-600 font-semibold">{job.partnerAgency || "Apex Talent Partners"}</strong></span></div>{
    /* 2. Job Title */
  }<h3
    id={`job-title-${job.id}`}
    className="text-lg sm:text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors leading-snug"
  ><Link to={`/careers/${job.id}`} className="hover:underline">{job.title}</Link></h3>{
    /* 3. Core Meta Badges Row */
  }<div className="flex flex-wrap items-center gap-2"><span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-50/80 text-amber-900 border border-amber-200/70"><Icon icon="solar:wallet-money-linear" className="text-amber-600 text-xs" /><span>₹{job.ctcMinLpa} - {job.ctcMaxLpa} LPA</span></span><span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-700"><Icon icon="solar:map-point-linear" className="text-slate-400 text-xs" /><span>{job.location} ({job.workMode})</span></span><span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-700"><span>{job.experienceMin} - {job.experienceMax} Yrs</span></span><span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-700"><span>Notice: {job.noticePeriodRequired}</span></span></div>{
    /* 4. Skills and Activity Stats Line */
  }<div className="flex items-center gap-3 flex-wrap pt-0.5"><div className="flex flex-wrap items-center gap-1.5">{job.primarySkills.slice(0, 4).map((skill) => <span
    key={skill}
    className="px-2.5 py-1 rounded-xl text-xs font-medium bg-slate-100 text-slate-600"
  >{skill}</span>)}{job.primarySkills.length > 4 && <span className="text-xs text-slate-400 self-center">
              +{job.primarySkills.length - 4} more
            </span>}</div><span className="text-slate-300">•</span><div className="flex items-center gap-2 text-xs text-slate-500 font-normal"><span>{job.postedDaysAgo === 1 ? "1 day ago" : `${job.postedDaysAgo} days ago`}</span><span className="text-slate-300">•</span><span className="text-slate-700 font-medium">{job.applicantCount} applicants</span></div></div>{
    /* 5. Bottom Action: "Apply Now ->" Button Aligned to the Left */
  }<div className="pt-2"><Link
    to={`/careers/${job.id}`}
    className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-semibold shadow-xs transition-colors cursor-pointer"
  ><span>Apply Now</span><Icon icon="solar:arrow-right-linear" className="text-xs" /></Link></div></article>;
};
export default React.memo(JobCard);
