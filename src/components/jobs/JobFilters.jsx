import React from "react";
import { Icon } from "@iconify/react";
const DEPARTMENTS = [
  "All Roles",
  "Engineering",
  "Product",
  "Design",
  "Sales",
  "Operations",
  "Marketing"
];
const LOCATIONS = [
  "All Locations",
  "Bengaluru",
  "Mumbai",
  "Gurugram",
  "Hyderabad",
  "Pune",
  "Remote (India)"
];
const WORK_MODES = [
  { label: "All Modes", value: "All" },
  { label: "Remote", value: "Remote" },
  { label: "Hybrid", value: "Hybrid" },
  { label: "On-site", value: "On-site" }
];
const EXPERIENCE_RANGES = [
  { label: "All Experience", value: "All" },
  { label: "Fresher / Entry (0 - 2 Yrs)", value: "0-2" },
  { label: "Mid-Level (3 - 5 Yrs)", value: "3-5" },
  { label: "Senior (5 - 8 Yrs)", value: "5-8" },
  { label: "Lead / Principal (8+ Yrs)", value: "8+" }
];
const CTC_RANGES = [
  { label: "All CTC Brackets", value: "All" },
  { label: "\u20B915 - 25 LPA", value: "15-25" },
  { label: "\u20B925 - 35 LPA", value: "25-35" },
  { label: "\u20B935 - 50 LPA", value: "35-50" },
  { label: "\u20B950+ LPA", value: "50+" }
];
const SORT_OPTIONS = [
  { label: "Most Recent", value: "recent" },
  { label: "Highest CTC", value: "ctc-desc" },
  { label: "Urgent Backfill First", value: "urgent" },
  { label: "Most Applied", value: "popular" }
];
export const JobFilters = ({
  searchQuery,
  onSearchChange,
  selectedLocation,
  onLocationChange,
  selectedDepartment,
  onDepartmentChange,
  selectedWorkMode,
  onWorkModeChange,
  selectedExperience,
  onExperienceChange,
  selectedCtc,
  onCtcChange,
  selectedSort,
  onSortChange,
  onlyUrgent,
  onToggleUrgent,
  onResetFilters,
  totalResults
}) => {
  const isFiltered = searchQuery.trim() !== "" || selectedLocation !== "All Locations" || selectedDepartment !== "All Roles" || selectedWorkMode !== "All" || selectedExperience !== "All" || selectedCtc !== "All" || onlyUrgent;
  return <div className="w-full space-y-4 max-w-5xl mx-auto">{
    /* Search Bar Container */
  }<div className="w-full bg-white rounded-2xl sm:rounded-full border border-slate-200/90 p-2 sm:p-2.5 shadow-[0_12px_36px_-12px_rgba(15,23,42,0.08)] flex flex-col md:flex-row items-center gap-2">{
    /* Keyword Search Input */
  }<div className="flex items-center gap-2.5 flex-1 px-4 py-2 w-full"><Icon icon="solar:magnifer-linear" className="text-slate-400 text-lg shrink-0" /><input
    type="text"
    value={searchQuery}
    onChange={(e) => onSearchChange(e.target.value)}
    placeholder="Search role, skills, or company..."
    className="w-full text-xs sm:text-sm text-slate-800 placeholder-slate-400 bg-transparent focus:outline-none"
    aria-label="Search jobs by keyword"
  />{searchQuery && <button
    type="button"
    onClick={() => onSearchChange("")}
    className="text-slate-400 hover:text-slate-600 text-xs p-1 shrink-0"
    aria-label="Clear search"
  ><Icon icon="solar:close-circle-linear" className="text-base" /></button>}</div>{
    /* Divider */
  }<div className="hidden md:block h-7 w-px bg-slate-200 shrink-0" aria-hidden="true" />{
    /* Location Select */
  }<div className="flex items-center gap-2 px-3 py-2 w-full md:w-52 shrink-0"><Icon icon="solar:map-point-linear" className="text-slate-400 text-lg shrink-0" /><select
    value={selectedLocation}
    onChange={(e) => onLocationChange(e.target.value)}
    className="w-full text-xs sm:text-sm text-slate-700 bg-transparent focus:outline-none font-medium cursor-pointer"
    aria-label="Filter by location"
  >{LOCATIONS.map((loc) => <option key={loc} value={loc}>{loc}</option>)}</select></div>{
    /* Search Submit / Filter Quick Action */
  }<button
    type="button"
    onClick={() => {
      window.scrollBy({ top: 220, behavior: "smooth" });
    }}
    className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 sm:py-3 rounded-xl sm:rounded-full bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-semibold shadow-xs transition-colors cursor-pointer shrink-0"
  ><Icon icon="solar:magnifer-linear" className="text-base" /><span>Find Mandates</span></button></div>{
    /* Department Quick Filter Pills Row */
  }<div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-2">{DEPARTMENTS.map((dept) => {
    const isActive = selectedDepartment === dept;
    return <button
      key={dept}
      type="button"
      onClick={() => onDepartmentChange(dept)}
      className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer shrink-0 ${isActive ? "bg-slate-900 text-white shadow-xs" : "bg-white hover:bg-slate-50 text-slate-600 border border-slate-200/80"}`}
    >{dept}</button>;
  })}{
    /* Urgent Toggle Pill */
  }<button
    type="button"
    onClick={onToggleUrgent}
    className={`px-3.5 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer shrink-0 inline-flex items-center gap-1.5 ${onlyUrgent ? "bg-rose-600 text-white shadow-xs" : "bg-white hover:bg-rose-50 text-rose-700 border border-rose-200/80"}`}
  ><span
    className={`w-1.5 h-1.5 rounded-full ${onlyUrgent ? "bg-white" : "bg-rose-500 animate-pulse"}`}
  /><span>Urgent Backfills</span></button></div>{
    /* Secondary Dropdown Filter Bar */
  }<div className="bg-white rounded-2xl border border-slate-200/80 p-3 sm:p-4 flex flex-wrap items-center justify-between gap-3 shadow-2xs"><div className="flex flex-wrap items-center gap-2.5 sm:gap-3 flex-1">{
    /* Work Mode */
  }<div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50/60 text-xs font-medium text-slate-700"><Icon icon="solar:laptop-linear" className="text-slate-400" /><select
    value={selectedWorkMode}
    onChange={(e) => onWorkModeChange(e.target.value)}
    className="bg-transparent focus:outline-none cursor-pointer text-xs"
    aria-label="Filter by work mode"
  >{WORK_MODES.map((wm) => <option key={wm.value} value={wm.value}>{wm.label}</option>)}</select></div>{
    /* Experience Range */
  }<div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50/60 text-xs font-medium text-slate-700"><Icon icon="solar:briefcase-linear" className="text-slate-400" /><select
    value={selectedExperience}
    onChange={(e) => onExperienceChange(e.target.value)}
    className="bg-transparent focus:outline-none cursor-pointer text-xs"
    aria-label="Filter by experience range"
  >{EXPERIENCE_RANGES.map((exp) => <option key={exp.value} value={exp.value}>{exp.label}</option>)}</select></div>{
    /* CTC Range */
  }<div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50/60 text-xs font-medium text-slate-700"><Icon icon="solar:wallet-money-linear" className="text-slate-400" /><select
    value={selectedCtc}
    onChange={(e) => onCtcChange(e.target.value)}
    className="bg-transparent focus:outline-none cursor-pointer text-xs"
    aria-label="Filter by salary range"
  >{CTC_RANGES.map((ctc) => <option key={ctc.value} value={ctc.value}>{ctc.label}</option>)}</select></div>{
    /* Clear Filters (if active) */
  }{isFiltered && <button
    type="button"
    onClick={onResetFilters}
    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold text-rose-600 hover:bg-rose-50 border border-rose-200/60 transition-colors cursor-pointer"
  ><Icon icon="solar:refresh-linear" className="text-xs" /><span>Reset Filters</span></button>}</div>{
    /* Right Sort By & Counter */
  }<div className="flex items-center gap-3 shrink-0"><span className="text-xs font-medium text-slate-500">
            Showing <strong className="font-bold text-slate-900">{totalResults}</strong> roles
          </span><div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 bg-white text-xs font-medium text-slate-700"><Icon icon="solar:sort-vertical-linear" className="text-slate-400" /><select
    value={selectedSort}
    onChange={(e) => onSortChange(e.target.value)}
    className="bg-transparent focus:outline-none cursor-pointer text-xs font-semibold"
    aria-label="Sort jobs by"
  >{SORT_OPTIONS.map((opt) => <option key={opt.value} value={opt.value}>{opt.label}</option>)}</select></div></div></div></div>;
};
export default React.memo(JobFilters);
