import { useState, useMemo } from "react";
import { Helmet } from "react-helmet-async";
import { Icon } from "@iconify/react";
import { motion, AnimatePresence } from "framer-motion";
import { MOCK_JOBS } from "../data/jobBoardData";
import { JobCard } from "../components/jobs/JobCard";
import { JobSidebarFilters } from "../components/jobs/JobSidebarFilters";
const ITEMS_PER_PAGE = 4;
export const JobBoardPage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("All Locations");
  const [selectedDepartment, setSelectedDepartment] = useState("All Roles");
  const [selectedWorkMode, setSelectedWorkMode] = useState("All");
  const [selectedExperience, setSelectedExperience] = useState("All");
  const [selectedCtc, setSelectedCtc] = useState("All");
  const [selectedSort, setSelectedSort] = useState("recent");
  const [onlyUrgent, setOnlyUrgent] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const [isEmployerModalOpen, setIsEmployerModalOpen] = useState(false);
  const [employerForm, setEmployerForm] = useState({
    companyName: "",
    contactName: "",
    workEmail: "",
    phone: "",
    rolesToHire: "",
    message: ""
  });
  const [employerSubmitted, setEmployerSubmitted] = useState(false);
  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (searchQuery.trim()) count++;
    if (selectedLocation !== "All Locations") count++;
    if (selectedDepartment !== "All Roles") count++;
    if (selectedWorkMode !== "All") count++;
    if (selectedExperience !== "All") count++;
    if (selectedCtc !== "All") count++;
    return count;
  }, [searchQuery, selectedLocation, selectedDepartment, selectedWorkMode, selectedExperience, selectedCtc]);
  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedLocation("All Locations");
    setSelectedDepartment("All Roles");
    setSelectedWorkMode("All");
    setSelectedExperience("All");
    setSelectedCtc("All");
    setOnlyUrgent(false);
    setSelectedSort("recent");
    setCurrentPage(1);
  };
  const handleEmployerSubmit = (e) => {
    e.preventDefault();
    setEmployerSubmitted(true);
    setTimeout(() => {
      setIsEmployerModalOpen(false);
      setEmployerSubmitted(false);
      setEmployerForm({
        companyName: "",
        contactName: "",
        workEmail: "",
        phone: "",
        rolesToHire: "",
        message: ""
      });
    }, 2200);
  };
  const filteredJobs = useMemo(() => {
    return MOCK_JOBS.filter((job) => {
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const inTitle = job.title.toLowerCase().includes(query);
        const inClient = job.clientName.toLowerCase().includes(query);
        const inAgency = job.partnerAgency?.toLowerCase().includes(query);
        const inIndustry = job.clientIndustry.toLowerCase().includes(query);
        const inSkills = job.primarySkills.some((s) => s.toLowerCase().includes(query)) || job.secondarySkills?.some((s) => s.toLowerCase().includes(query));
        const inDesc = job.shortDescription.toLowerCase().includes(query);
        if (!inTitle && !inClient && !inAgency && !inIndustry && !inSkills && !inDesc) {
          return false;
        }
      }
      if (selectedLocation !== "All Locations") {
        if (selectedLocation === "Remote (India)") {
          if (job.workMode !== "Remote") return false;
        } else if (!job.location.toLowerCase().includes(selectedLocation.toLowerCase())) {
          return false;
        }
      }
      if (selectedDepartment !== "All Roles" && job.department !== selectedDepartment) {
        return false;
      }
      if (selectedWorkMode !== "All" && job.workMode !== selectedWorkMode) {
        return false;
      }
      if (selectedExperience !== "All") {
        if (selectedExperience === "0-2" && (job.experienceMin > 2 || job.experienceMax < 0)) return false;
        if (selectedExperience === "3-5" && (job.experienceMin > 5 || job.experienceMax < 3)) return false;
        if (selectedExperience === "5-8" && (job.experienceMin > 8 || job.experienceMax < 5)) return false;
        if (selectedExperience === "8+" && job.experienceMax < 8) return false;
      }
      if (selectedCtc !== "All") {
        if (selectedCtc === "15-25" && (job.ctcMinLpa > 25 || job.ctcMaxLpa < 15)) return false;
        if (selectedCtc === "25-35" && (job.ctcMinLpa > 35 || job.ctcMaxLpa < 25)) return false;
        if (selectedCtc === "35-50" && (job.ctcMinLpa > 50 || job.ctcMaxLpa < 35)) return false;
        if (selectedCtc === "50+" && job.ctcMaxLpa < 50) return false;
      }
      return true;
    }).sort((a, b) => {
      if (selectedSort === "recent") {
        return a.postedDaysAgo - b.postedDaysAgo;
      }
      if (selectedSort === "ctc-desc") {
        return b.ctcMaxLpa - a.ctcMaxLpa;
      }
      if (selectedSort === "popular") {
        return b.applicantCount - a.applicantCount;
      }
      return 0;
    });
  }, [
    searchQuery,
    selectedLocation,
    selectedDepartment,
    selectedWorkMode,
    selectedExperience,
    selectedCtc,
    selectedSort
  ]);
  const totalPages = Math.ceil(filteredJobs.length / ITEMS_PER_PAGE) || 1;
  const paginatedJobs = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredJobs.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredJobs, currentPage]);
  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 220, behavior: "smooth" });
  };
  return <div className="min-h-screen bg-[#F8FAFC] text-slate-950 pt-16 pb-20 selection:bg-blue-100 selection:text-blue-900"><Helmet><title>Jobs Hub & Verified Mandates | HireSync</title><meta
    name="description"
    content="Explore verified tech, product, and leadership career opportunities with transparent compensation, client-consultancy mandate clarity, and direct hiring team review on HireSync."
  /></Helmet>
  {/* Jobs Hub Hero with Unified Search Bar */}
  <div className="relative bg-white border-b border-slate-200/80 pt-12 pb-10 overflow-hidden">
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[360px] bg-gradient-to-b from-blue-50/80 via-slate-50/40 to-transparent rounded-full blur-[100px] pointer-events-none" aria-hidden="true" />
    <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center">
      <h1 className="text-[28px] sm:text-[36px] font-semibold text-slate-900 tracking-tight leading-[1.2] mb-3 lg:whitespace-nowrap">
        Find your next career-defining role
      </h1>
      <p
        style={{ marginLeft: "auto", marginRight: "auto" }}
        className="text-base text-slate-600 max-w-2xl font-normal leading-relaxed mb-8 text-center"
      >
        Explore {filteredJobs.length} verified enterprise mandates with transparent CTC brackets and guaranteed interview cycles.
      </p>

      {/* Unified Job Search Bar: Keyword + Location + Experience + Search CTA */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setCurrentPage(1);
          window.scrollTo({ top: 340, behavior: "smooth" });
        }}
        className="bg-white border border-slate-200 rounded-2xl p-2 shadow-[0_8px_30px_rgba(15,23,42,0.06)] grid grid-cols-1 md:grid-cols-12 gap-2 items-center text-left"
      >
        <div className="md:col-span-5 flex items-center gap-3 px-3 py-2">
          <Icon icon="solar:magnifer-linear" className="text-slate-400 text-lg shrink-0" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setCurrentPage(1);
            }}
            placeholder="Role, skill, or company..."
            className="w-full text-sm text-slate-900 placeholder:text-slate-400 bg-transparent focus:outline-none"
          />
        </div>
        <div className="md:col-span-3 relative flex items-center gap-2 px-3 py-2.5 max-md:border-t md:border-l border-slate-200">
          <Icon icon="solar:map-point-linear" className="text-slate-400 text-lg shrink-0" />
          <select
            aria-label="Filter by location"
            value={selectedLocation}
            onChange={(e) => {
              setSelectedLocation(e.target.value);
              setCurrentPage(1);
            }}
            style={{ WebkitAppearance: "none", MozAppearance: "none", appearance: "none", backgroundImage: "none" }}
            className="appearance-none w-full py-1 pr-6 text-sm font-medium text-slate-700 bg-transparent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-10 rounded-lg cursor-pointer leading-normal"
          >
            <option value="All Locations">All Locations</option>
            <option value="Bengaluru">Bengaluru</option>
            <option value="Remote">Remote</option>
            <option value="Hyderabad">Hyderabad</option>
            <option value="Mumbai">Mumbai</option>
          </select>
          <Icon icon="solar:alt-arrow-down-linear" aria-hidden="true" className="absolute right-3 text-slate-400 pointer-events-none text-xs" />
        </div>
        <div className="md:col-span-2 relative flex items-center gap-2 px-3 py-2.5 max-md:border-t md:border-l border-slate-200">
          <Icon icon="solar:briefcase-linear" aria-hidden="true" className="text-slate-400 text-lg shrink-0" />
          <select
            aria-label="Filter by experience"
            value={selectedExperience}
            onChange={(e) => {
              setSelectedExperience(e.target.value);
              setCurrentPage(1);
            }}
            style={{ WebkitAppearance: "none", MozAppearance: "none", appearance: "none", backgroundImage: "none" }}
            className="appearance-none w-full py-1 pr-6 text-sm font-medium text-slate-700 bg-transparent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-10 rounded-lg cursor-pointer leading-normal"
          >
            <option value="All">Experience</option>
            <option value="0-2">0 - 2 Yrs</option>
            <option value="3-5">3 - 5 Yrs</option>
            <option value="5-8">5 - 8 Yrs</option>
            <option value="8+">8+ Yrs</option>
          </select>
          <Icon icon="solar:alt-arrow-down-linear" aria-hidden="true" className="absolute right-3 text-slate-400 pointer-events-none text-xs" />
        </div>
        <div className="md:col-span-2">
          <button
            type="submit"
            className="w-full py-3 px-4 rounded-xl bg-accent-10 hover:bg-accent-hover-10 text-white text-sm font-medium transition-colors cursor-pointer"
          >
            Search
          </button>
        </div>
      </form>
    </div>
  </div>
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">{
    /* 2-Column App Layout: Left Sticky Filter Sidebar + Right Job Cards Stream */
  }<div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">{
    /* Desktop Left Column (3 cols): Persistent Filter Sidebar */
  }<div className="hidden lg:block lg:col-span-3 sticky top-24 z-20"><JobSidebarFilters
    searchQuery={searchQuery}
    onSearchChange={(q) => {
      setSearchQuery(q);
      setCurrentPage(1);
    }}
    selectedLocation={selectedLocation}
    onLocationChange={(loc) => {
      setSelectedLocation(loc);
      setCurrentPage(1);
    }}
    selectedDepartment={selectedDepartment}
    onDepartmentChange={(dept) => {
      setSelectedDepartment(dept);
      setCurrentPage(1);
    }}
    selectedWorkMode={selectedWorkMode}
    onWorkModeChange={(mode) => {
      setSelectedWorkMode(mode);
      setCurrentPage(1);
    }}
    selectedExperience={selectedExperience}
    onExperienceChange={(exp) => {
      setSelectedExperience(exp);
      setCurrentPage(1);
    }}
    selectedCtc={selectedCtc}
    onCtcChange={(ctc) => {
      setSelectedCtc(ctc);
      setCurrentPage(1);
    }}
    onResetFilters={handleResetFilters}
    totalResults={filteredJobs.length}
  /></div>{
    /* Job Stream Column (12 cols mobile, 8 cols desktop) */
  }<div className="lg:col-span-9 space-y-4 w-full">{
    /* Search Bar + Mobile Filter Trigger + Results Counter and Sort Header */
  }<div className="bg-white rounded-2xl border border-slate-200/90 p-3 shadow-xs flex items-center justify-between gap-3 flex-wrap">{
    /* Right Side Controls: Mobile Filter Button + Count + Sort */
  }<div className="flex items-center justify-between w-full gap-3 shrink-0">{
    /* Mobile Filter Button (Visible on screens < lg) */
  }<button
    type="button"
    onClick={() => setIsMobileFilterOpen(true)}
    className="lg:hidden inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-800 text-xs font-semibold transition-colors cursor-pointer"
  ><Icon icon="solar:tuning-2-linear" className="text-sm" /><span>Filters</span>{activeFilterCount > 0 && <span className="w-5 h-5 rounded-lg bg-accent-10 text-white text-xs font-bold flex items-center justify-center">{activeFilterCount}</span>}</button><div className="text-xs text-slate-500 font-medium"><strong className="text-slate-900 font-bold">{filteredJobs.length}</strong> roles
                </div>{
    /* Sort Dropdown */
  }<div className="flex items-center gap-1.5"><span className="text-xs text-slate-400 hidden sm:inline">Sort:</span><div className="relative inline-flex items-center"><select
    aria-label="Sort jobs"
    value={selectedSort}
    onChange={(e) => {
      setSelectedSort(e.target.value);
      setCurrentPage(1);
    }}
    style={{ WebkitAppearance: "none", MozAppearance: "none", appearance: "none", backgroundImage: "none" }}
    className="appearance-none text-xs font-semibold text-slate-700 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl pl-3 pr-7 py-1.5 focus:outline-none focus:ring-2 focus:ring-blue-500/20 cursor-pointer transition-colors [&::-ms-expand]:hidden leading-normal"
  ><option value="recent">Most Recent</option><option value="ctc-desc">Highest CTC</option><option value="popular">Most Applied</option></select><Icon
    icon="solar:alt-arrow-down-linear"
    aria-hidden="true"
    className="absolute right-2 text-slate-400 pointer-events-none text-xs"
  /></div></div></div></div>{
    /* Job Cards Stream (Clean Horizontal Cards) */
  }{paginatedJobs.length > 0 ? <div className="space-y-4">{paginatedJobs.map((job) => <JobCard
    key={job.id}
    job={job}
  />)}{
    /* Symmetrical Numbered Pagination */
  }{totalPages > 1 && <div className="bg-white rounded-2xl border border-slate-200/90 p-3.5 sm:p-4 mt-6 flex flex-wrap items-center justify-center sm:justify-between gap-3 shadow-xs"><button
    type="button"
    disabled={currentPage === 1}
    onClick={() => handlePageChange(currentPage - 1)}
    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
  ><Icon icon="solar:arrow-left-linear" className="text-xs" /><span>Previous</span></button><div className="flex items-center gap-1.5">{Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => <button
    key={page}
    type="button"
    onClick={() => handlePageChange(page)}
    className={`w-9 h-9 rounded-xl text-xs font-semibold transition-colors cursor-pointer flex items-center justify-center ${currentPage === page ? "bg-accent-10 text-white shadow-2xs font-bold" : "text-slate-600 hover:bg-slate-100"}`}
  >{page}</button>)}</div><button
    type="button"
    disabled={currentPage === totalPages}
    onClick={() => handlePageChange(currentPage + 1)}
    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
  ><span>Next</span><Icon icon="solar:arrow-right-linear" className="text-xs" /></button></div>}</div> : (
    /* Empty State */
    <div className="bg-white rounded-3xl border border-slate-200/80 p-12 text-center"><div className="w-16 h-16 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-400 text-3xl mx-auto mb-4"><Icon icon="solar:magnifer-bug-linear" /></div><h3 className="text-base font-bold text-slate-900 mb-1">No requisitions match your criteria</h3><p className="text-xs text-slate-500 max-w-sm mx-auto mb-5 leading-relaxed">
                  Try adjusting your filters, searching for broader terms, or clearing all filters to see all available roles.
                </p><button
      type="button"
      onClick={handleResetFilters}
      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition-colors cursor-pointer"
    ><Icon icon="solar:restart-linear" /><span>Reset All Filters</span></button></div>
  )}</div></div>{
    /* Employer / Partner Sourcing Banner */
  }<div className="mt-16 rounded-3xl bg-[#0B132B] text-white p-8 sm:p-12 relative overflow-hidden border border-slate-800 shadow-xl"><div className="max-w-2xl relative z-10"><span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-300 border border-blue-500/20 mb-3">
              For Enterprise Employers & Recruitment Consultancies
            </span><h2 className="text-[36px] font-semibold tracking-tight mb-3 text-white">
              Have Open Mandates to Fill in Record Time?
            </h2><p className="text-sm text-slate-300 font-normal leading-relaxed mb-6">
              Connect your requisitions directly to HireSync's elite agency network. Achieve sub-7-day interview turnarounds with zero low-quality resume spam.
            </p><div className="flex items-center gap-3 flex-wrap"><a
    href="/contact-us"
    className="px-5 py-3 rounded-lg bg-accent-10 hover:bg-accent-hover-10 text-white text-xs font-medium transition-colors cursor-pointer shadow-xs"
  >
                Post an Enterprise Role
              </a><a
    href="/features/vendor-management"
    className="px-5 py-3 rounded-full border border-slate-700 hover:bg-slate-800/80 text-white text-xs font-semibold transition-colors"
  >
                How HireSync Works
              </a></div></div></div></div>{
    /* Mobile Filter Slider Drawer (80% occupancy) */
  }<AnimatePresence>{isMobileFilterOpen && <div className="fixed inset-0 z-50 lg:hidden">{
    /* Backdrop */
  }<motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    onClick={() => setIsMobileFilterOpen(false)}
    className="absolute inset-0 bg-slate-900/50 backdrop-blur-xs"
  />{
    /* 80% Occupancy Side Drawer */
  }<motion.div
    initial={{ x: "100%" }}
    animate={{ x: 0 }}
    exit={{ x: "100%" }}
    transition={{ type: "spring", damping: 28, stiffness: 300 }}
    className="absolute top-0 right-0 bottom-0 w-[80vw] max-w-md bg-white shadow-2xl flex flex-col z-10"
  >{
    /* Drawer Header */
  }<div className="flex items-center justify-between p-4 border-b border-slate-200"><div className="flex items-center gap-2"><Icon icon="solar:tuning-2-linear" className="text-base text-slate-700" /><h3 className="text-sm font-bold text-slate-900">Filters</h3><span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-600">{filteredJobs.length} roles
                  </span></div><button
    type="button"
    onClick={() => setIsMobileFilterOpen(false)}
    className="p-1.5 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors"
    aria-label="Close filters"
  ><Icon icon="solar:close-circle-linear" className="text-xl" /></button></div>{
    /* Scrollable Filters Body */
  }<div className="flex-1 overflow-y-auto"><JobSidebarFilters
    searchQuery={searchQuery}
    onSearchChange={(q) => {
      setSearchQuery(q);
      setCurrentPage(1);
    }}
    selectedLocation={selectedLocation}
    onLocationChange={(loc) => {
      setSelectedLocation(loc);
      setCurrentPage(1);
    }}
    selectedDepartment={selectedDepartment}
    onDepartmentChange={(dept) => {
      setSelectedDepartment(dept);
      setCurrentPage(1);
    }}
    selectedWorkMode={selectedWorkMode}
    onWorkModeChange={(mode) => {
      setSelectedWorkMode(mode);
      setCurrentPage(1);
    }}
    selectedExperience={selectedExperience}
    onExperienceChange={(exp) => {
      setSelectedExperience(exp);
      setCurrentPage(1);
    }}
    selectedCtc={selectedCtc}
    onCtcChange={(ctc) => {
      setSelectedCtc(ctc);
      setCurrentPage(1);
    }}
    onResetFilters={handleResetFilters}
    totalResults={filteredJobs.length}
  /></div>{
    /* Drawer Footer CTA */
  }<div className="p-4 border-t border-slate-200 bg-white flex items-center gap-2"><button
    type="button"
    onClick={handleResetFilters}
    className="flex-1 py-3 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
  >
                  Reset
                </button><button
    type="button"
    onClick={() => setIsMobileFilterOpen(false)}
    className="flex-2 py-3 rounded-xl bg-accent-10 text-white text-xs font-bold hover:bg-accent-hover-10 transition-colors cursor-pointer shadow-xs"
  >
                  Show {filteredJobs.length} Roles
                </button></div></motion.div></div>}</AnimatePresence>{
    /* Post a Mandate / Employer Modal */
  }<AnimatePresence>{isEmployerModalOpen && <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs"><motion.div
    initial={{ opacity: 0, scale: 0.95 }}
    animate={{ opacity: 1, scale: 1 }}
    exit={{ opacity: 0, scale: 0.95 }}
    className="w-full max-w-lg bg-white rounded-3xl border border-slate-200/90 shadow-2xl overflow-hidden p-6 sm:p-8 relative"
  ><button
    type="button"
    onClick={() => setIsEmployerModalOpen(false)}
    className="absolute top-5 right-5 p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors"
    aria-label="Close dialog"
  ><Icon icon="solar:close-circle-linear" className="text-xl" /></button><div className="flex items-center gap-3 mb-4"><div className="w-10 h-10 rounded-xl bg-blue-50 text-accent-10 flex items-center justify-center text-xl"><Icon icon="solar:buildings-2-bold" /></div><div><h3 className="text-lg font-bold text-slate-900">Post an Enterprise Mandate</h3><p className="text-xs text-slate-500">Hire elite talent through vetted recruitment partners</p></div></div>{employerSubmitted ? <div className="py-8 text-center"><div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center text-2xl mx-auto mb-3"><Icon icon="solar:check-circle-bold" /></div><h4 className="text-base font-bold text-slate-900 mb-1">Mandate Received</h4><p className="text-xs text-slate-600 max-w-xs mx-auto">
                    A HireSync enterprise account executive will reach out within 2 hours to align mandate SLAs.
                  </p></div> : <form onSubmit={handleEmployerSubmit} className="space-y-4"><div className="grid grid-cols-2 gap-3"><div><label className="block text-xs font-semibold text-slate-700 mb-1">Company Name *</label><input
    type="text"
    required
    value={employerForm.companyName}
    onChange={(e) => setEmployerForm({ ...employerForm, companyName: e.target.value })}
    className="w-full text-xs text-slate-800 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 focus:bg-white focus:outline-none"
    placeholder="e.g. Acme Corp"
  /></div><div><label className="block text-xs font-semibold text-slate-700 mb-1">Your Name *</label><input
    type="text"
    required
    value={employerForm.contactName}
    onChange={(e) => setEmployerForm({ ...employerForm, contactName: e.target.value })}
    className="w-full text-xs text-slate-800 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 focus:bg-white focus:outline-none"
    placeholder="e.g. Rahul Verma"
  /></div></div><div className="grid grid-cols-2 gap-3"><div><label className="block text-xs font-semibold text-slate-700 mb-1">Work Email *</label><input
    type="email"
    required
    value={employerForm.workEmail}
    onChange={(e) => setEmployerForm({ ...employerForm, workEmail: e.target.value })}
    className="w-full text-xs text-slate-800 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 focus:bg-white focus:outline-none"
    placeholder="rahul@acme.com"
  /></div><div><label className="block text-xs font-semibold text-slate-700 mb-1">Phone *</label><input
    type="tel"
    required
    value={employerForm.phone}
    onChange={(e) => setEmployerForm({ ...employerForm, phone: e.target.value })}
    className="w-full text-xs text-slate-800 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 focus:bg-white focus:outline-none"
    placeholder="+91 98765 43210"
  /></div></div><div><label className="block text-xs font-semibold text-slate-700 mb-1">Roles / Mandates to Fill *</label><input
    type="text"
    required
    value={employerForm.rolesToHire}
    onChange={(e) => setEmployerForm({ ...employerForm, rolesToHire: e.target.value })}
    className="w-full text-xs text-slate-800 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 focus:bg-white focus:outline-none"
    placeholder="e.g. 2x Lead Full Stack, 1x Staff AI Engineer"
  /></div><div><label className="block text-xs font-semibold text-slate-700 mb-1">Additional Requirements</label><textarea
    rows={2}
    value={employerForm.message}
    onChange={(e) => setEmployerForm({ ...employerForm, message: e.target.value })}
    className="w-full text-xs text-slate-800 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 focus:bg-white focus:outline-none resize-none"
    placeholder="Budget brackets, timeline, tech stack constraints..."
  /></div><button
    type="submit"
    className="w-full py-3 rounded-lg bg-accent-10 hover:bg-accent-hover-10 text-white text-xs font-bold shadow-xs transition-colors cursor-pointer mt-2"
  >
                    Post Mandate Requisition
                  </button></form>}</motion.div></div>}</AnimatePresence></div>;
};
export default JobBoardPage;
