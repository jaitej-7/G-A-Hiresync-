import { Icon } from "@iconify/react";
import { LOCATIONS, DEPARTMENTS, WORK_MODES, EXPERIENCE_LEVELS } from "../../data/jobBoardData";
const CTC_RANGES = [
  { label: "All CTC Brackets", value: "All" },
  { label: "\u20B915 - 25 LPA", value: "15-25" },
  { label: "\u20B925 - 35 LPA", value: "25-35" },
  { label: "\u20B935 - 50 LPA", value: "35-50" },
  { label: "\u20B950+ LPA", value: "50+" }
];
export const JobSidebarFilters = ({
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
  onResetFilters,
  totalResults
}) => {
  const isFiltered = searchQuery.trim() !== "" || selectedLocation !== "All Locations" || selectedDepartment !== "All Roles" || selectedWorkMode !== "All" || selectedExperience !== "All" || selectedCtc !== "All";
  return <aside
    data-lenis-prevent
    className="w-full bg-white rounded-2xl border border-slate-200/90 shadow-xs flex flex-col h-[calc(100vh-130px)] max-h-[800px] overflow-hidden select-none"
  >{
    /* Sticky Header with Filter count and Reset */
  }<div className="flex items-center justify-between p-4 sm:p-5 border-b border-slate-100 bg-white shrink-0 z-10"><div className="flex items-center gap-2"><Icon icon="solar:tuning-2-linear" className="text-slate-700 text-lg" /><h2 className="text-sm font-bold text-slate-900">Filters</h2><span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-slate-100 text-slate-600">{totalResults}</span></div>{isFiltered && <button
    type="button"
    onClick={onResetFilters}
    className="text-xs font-semibold text-blue-600 hover:text-blue-700 transition-colors cursor-pointer"
  >
            Clear all
          </button>}</div>{
    /* Styled Visible Scrollbar Container with Lenis isolation */
  }<div
    data-lenis-prevent
    className="flex-1 overflow-y-scroll p-4 sm:p-5 space-y-6 overscroll-contain focus:outline-none"
    style={{
      scrollbarWidth: "thin",
      scrollbarColor: "#94a3b8 #f1f5f9"
    }}
    tabIndex={0}
    aria-label="Filter options"
  >{
    /* 1. Department / Role Function */
  }<div><label className="block text-xs font-bold text-slate-700 mb-2">Department</label><div className="space-y-1">{DEPARTMENTS.map((dept) => {
    const isSelected = selectedDepartment === dept;
    return <button
      key={dept}
      type="button"
      onClick={() => onDepartmentChange(dept)}
      className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium text-left transition-colors cursor-pointer ${isSelected ? "bg-blue-50 text-blue-700 font-semibold border border-blue-200/60" : "text-slate-600 hover:bg-slate-50"}`}
    ><span>{dept}</span>{isSelected && <Icon icon="solar:check-circle-bold" className="text-blue-600 text-sm" />}</button>;
  })}</div></div>{
    /* 3. Location */
  }<div><label className="block text-xs font-bold text-slate-700 mb-2">Location</label><div className="relative"><select
    value={selectedLocation}
    onChange={(e) => onLocationChange(e.target.value)}
    style={{ WebkitAppearance: "none", MozAppearance: "none", appearance: "none" }}
    className="appearance-none w-full pl-3 pr-8 py-2 text-xs text-slate-700 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 cursor-pointer font-medium [&::-ms-expand]:hidden"
  >{LOCATIONS.map((loc) => <option key={loc} value={loc}>{loc}</option>)}</select><Icon
    icon="solar:alt-arrow-down-linear"
    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none text-xs"
  /></div></div>{
    /* 4. Work Mode */
  }<div><label className="block text-xs font-bold text-slate-700 mb-2">Work Mode</label><div className="grid grid-cols-2 gap-1.5">{WORK_MODES.map((mode) => {
    const isSelected = selectedWorkMode === mode;
    return <button
      key={mode}
      type="button"
      onClick={() => onWorkModeChange(mode)}
      className={`px-3 py-2 rounded-xl text-xs font-medium text-center transition-colors cursor-pointer ${isSelected ? "bg-slate-900 text-white font-semibold shadow-2xs" : "bg-slate-50 hover:bg-slate-100 text-slate-600 border border-slate-200/60"}`}
    >{mode}</button>;
  })}</div></div>{
    /* 5. Compensation Bracket */
  }<div><label className="block text-xs font-bold text-slate-700 mb-2">CTC Bracket</label><div className="space-y-1">{CTC_RANGES.map((range) => {
    const isSelected = selectedCtc === range.value;
    return <button
      key={range.value}
      type="button"
      onClick={() => onCtcChange(range.value)}
      className={`w-full flex items-center justify-between px-3 py-1.5 rounded-xl text-xs font-medium text-left transition-colors cursor-pointer ${isSelected ? "bg-blue-50 text-blue-700 font-semibold border border-blue-200/60" : "text-slate-600 hover:bg-slate-50"}`}
    ><span>{range.label}</span>{isSelected && <Icon icon="solar:check-circle-bold" className="text-blue-600 text-sm" />}</button>;
  })}</div></div>{
    /* 6. Experience Level */
  }<div><label className="block text-xs font-bold text-slate-700 mb-2">Experience</label><div className="space-y-1">{EXPERIENCE_LEVELS.map((exp) => {
    const isSelected = selectedExperience === exp.value;
    return <button
      key={exp.value}
      type="button"
      onClick={() => onExperienceChange(exp.value)}
      className={`w-full flex items-center justify-between px-3 py-1.5 rounded-xl text-xs font-medium text-left transition-colors cursor-pointer ${isSelected ? "bg-blue-50 text-blue-700 font-semibold border border-blue-200/60" : "text-slate-600 hover:bg-slate-50"}`}
    ><span>{exp.label}</span>{isSelected && <Icon icon="solar:check-circle-bold" className="text-blue-600 text-sm" />}</button>;
  })}</div></div></div></aside>;
};
export default JobSidebarFilters;
