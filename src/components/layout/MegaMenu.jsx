import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import { Icon } from "@iconify/react";
import menuJobsImg from "../../assets/menu/jobs.webp";
import menuSourcingImg from "../../assets/menu/sourcing.webp";
import menuScreeningImg from "../../assets/menu/screening.webp";
import menuPipelineImg from "../../assets/menu/pipeline.webp";
import menuNetworkImg from "../../assets/menu/network.webp";
import menuBillingImg from "../../assets/menu/billing.webp";
import heroMockup from "../../assets/hero/hero.webp";
import step1Mockup from "../../assets/Features/dashboards_browser_ui.webp";
import step2Mockup from "../../assets/Features/team_billing_ui.webp";
import { menuData } from "../../data/menuData";

const PILLAR_IMAGES = {
  jobs: menuJobsImg,
  sourcing: menuSourcingImg,
  screening: menuScreeningImg,
  pipeline: menuPipelineImg,
  network: menuNetworkImg,
  billing: menuBillingImg,
};

const PILLAR_COLORS = {
  network: { hoverBg: "group-hover:bg-[#6366F1] group-hover:text-white", activeBg: "bg-[#4F46E5] text-white" },
  jobs: { hoverBg: "group-hover:bg-[#2563EB] group-hover:text-white", activeBg: "bg-[#1D4ED8] text-white" },
  sourcing: { hoverBg: "group-hover:bg-[#10B981] group-hover:text-white", activeBg: "bg-[#059669] text-white" },
  screening: { hoverBg: "group-hover:bg-[#8B5CF6] group-hover:text-white", activeBg: "bg-[#7C3AED] text-white" },
  pipeline: { hoverBg: "group-hover:bg-[#F59E0B] group-hover:text-white", activeBg: "bg-[#D97706] text-white" },
  billing: { hoverBg: "group-hover:bg-[#F43F5E] group-hover:text-white", activeBg: "bg-[#E11D48] text-white" },
  "recruitment-vendors": { hoverBg: "group-hover:bg-[#6366F1] group-hover:text-white", activeBg: "bg-[#4F46E5] text-white" },
  enterprises: { hoverBg: "group-hover:bg-[#0D9488] group-hover:text-white", activeBg: "bg-[#0F766E] text-white" },
  interviewers: { hoverBg: "group-hover:bg-[#8B5CF6] group-hover:text-white", activeBg: "bg-[#7C3AED] text-white" },
  blog: { hoverBg: "group-hover:bg-[#F59E0B] group-hover:text-white", activeBg: "bg-[#D97706] text-white" },
  faqs: { hoverBg: "group-hover:bg-[#8B5CF6] group-hover:text-white", activeBg: "bg-[#7C3AED] text-white" },
  integrations: { hoverBg: "group-hover:bg-[#0EA5E9] group-hover:text-white", activeBg: "bg-[#0284C7] text-white" },
  compare: { hoverBg: "group-hover:bg-[#06B6D4] group-hover:text-white", activeBg: "bg-[#0891B2] text-white" },
};

const SUB_FEATURE_COLORS = [
  { hoverIconBg: "group-hover:bg-[#2563EB] group-hover:text-white" },
  { hoverIconBg: "group-hover:bg-[#0284C7] group-hover:text-white" },
  { hoverIconBg: "group-hover:bg-[#7C3AED] group-hover:text-white" },
  { hoverIconBg: "group-hover:bg-[#EA580C] group-hover:text-white" },
  { hoverIconBg: "group-hover:bg-[#059669] group-hover:text-white" },
  { hoverIconBg: "group-hover:bg-[#E11D48] group-hover:text-white" },
];

export const MegaMenu = ({ isOpen, onMouseEnter, onMouseLeave, activeMenu }) => {
  const location = useLocation();
  const data = activeMenu && menuData[activeMenu] ? menuData[activeMenu] : null;
  const items = (data?.items || []).filter((item) => item.slug !== "integrations");
  const [selectedPillarIndex, setSelectedPillarIndex] = useState(0);

  useEffect(() => {
    if (!isOpen || !activeMenu || !items.length) return;
    const pathname = location.pathname;
    let matchedIndex = -1;
    if (activeMenu === "platform") {
      const match = pathname.match(/^\/(?:features|platform)\/([^/?#]+)/);
      if (match) matchedIndex = items.findIndex((item) => item.slug === match[1]);
    } else if (activeMenu === "solutions") {
      const match = pathname.match(/^\/(?:solutions|industries)\/([^/?#]+)/);
      if (match) matchedIndex = items.findIndex((item) => item.slug === match[1]);
    } else if (activeMenu === "resources") {
      const match = pathname.match(/^\/(?:resources)\/([^/?#]+)/);
      if (match) matchedIndex = items.findIndex((item) => item.slug === match[1]);
      else if (pathname === "/blog" || pathname.startsWith("/blog/")) matchedIndex = items.findIndex((item) => item.slug === "blog");
      else if (pathname === "/faqs") matchedIndex = items.findIndex((item) => item.slug === "faqs");
      else if (pathname === "/integrations") matchedIndex = items.findIndex((item) => item.slug === "integrations");
      else if (pathname === "/compare" || pathname.startsWith("/compare/")) matchedIndex = items.findIndex((item) => item.slug === "compare");
    }
    setSelectedPillarIndex(matchedIndex >= 0 ? matchedIndex : 0);
  }, [isOpen, activeMenu, items, location.pathname]);

  const activePillar = items[selectedPillarIndex] || items[0] || null;
  const subFeatures = activePillar?.capabilities || [];

  if (!data) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            onClick={onMouseLeave}
            className="fixed left-1/2 -translate-x-1/2 top-full h-screen w-screen bg-slate-950/50 backdrop-blur-sm z-40"
            aria-hidden="true"
          />
          <motion.div
            initial={{ opacity: 0, y: 4, scale: 0.995 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.995 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className="w-screen absolute left-1/2 -translate-x-1/2 top-full mt-0 bg-white rounded-none shadow-[0_20px_50px_-10px_rgba(15,23,42,0.12)] z-50 overflow-hidden border-y border-slate-200/90 text-left font-sans max-h-[calc(100dvh-5.5rem)] flex flex-col"
            onMouseEnter={onMouseEnter}
            onMouseLeave={onMouseLeave}
            role="menu"
          >
            {activeMenu === "solutions" || activeMenu === "resources" ? (
              <div className="w-full max-w-5xl mx-auto p-6 sm:p-8">
                <div className="pb-3.5 mb-5 border-b border-slate-200/60 text-center">
                  <span className="text-xs font-semibold text-secondary-muted-30">
                    {activeMenu === "solutions" ? "Solutions by Stakeholder" : "Resources & Guides"}
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {items.map((item) => {
                    const colorScheme = PILLAR_COLORS[item.slug] || { hoverBg: "group-hover:bg-blue-600 group-hover:text-white" };
                    const itemHref =
                      activeMenu === "solutions"
                        ? `/solutions/${item.slug}`
                        : item.slug === "blog"
                        ? "/blog"
                        : item.slug === "faqs"
                        ? "/faqs"
                        : item.slug === "integrations"
                        ? "/integrations"
                        : item.slug === "compare"
                        ? "/compare"
                        : `/resources/${item.slug}`;
                    return (
                      <Link
                        key={item.slug}
                        to={itemHref}
                        onClick={() => onMouseLeave()}
                        className="p-5 rounded-xl border border-slate-200/80 hover:border-accent-10/40 hover:bg-slate-50/70 transition-all flex flex-col justify-between group"
                      >
                        <div>
                          <div className="flex items-center gap-3 mb-3">
                            <div className={`w-9 h-9 rounded-lg flex items-center justify-center text-lg shrink-0 bg-slate-100 text-slate-600 transition-colors ${colorScheme.hoverBg}`}>
                              <Icon icon={item.icon || "solar:widget-bold-duotone"} />
                            </div>
                            <span className="text-sm font-bold text-secondary-30 group-hover:text-accent-10 transition-colors leading-snug">
                              {item.title}
                            </span>
                          </div>
                          <p className="text-xs text-secondary-muted-30 leading-relaxed line-clamp-2">{item.description}</p>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-12 divide-y md:divide-y-0 md:divide-x divide-slate-100 flex-1 overflow-y-auto">
                {/* LEFT COLUMN */}
                <div className="col-span-12 md:col-span-3 p-4 sm:p-5 bg-slate-50/50 flex flex-col justify-between overflow-y-auto max-h-[calc(100vh-5rem)] md:max-h-none">
                  <div>
                    <div className="pb-3.5 mb-3 border-b border-slate-200/60">
                      <span className="text-xs font-semibold text-slate-500">
                        {data.title === "Features" ? "Platform Modules" : `${data.title} Categories`}
                      </span>
                    </div>
                    <div className="space-y-1.5">
                      {items.map((item, idx) => {
                        const isSelected = selectedPillarIndex === idx;
                        const colorScheme = PILLAR_COLORS[item.slug] || {
                          hoverBg: "group-hover:bg-blue-600 group-hover:text-white",
                          activeBg: "bg-slate-900 text-white",
                        };
                        const itemHref = `/features/${item.slug}`;
                        return (
                          <Link
                            key={item.slug}
                            to={itemHref}
                            onMouseEnter={() => setSelectedPillarIndex(idx)}
                            onClick={() => onMouseLeave()}
                            className={`w-full text-left p-3 rounded-xl transition-all flex items-center justify-between group cursor-pointer ${
                              isSelected
                                ? "bg-white text-slate-900 shadow-sm border border-slate-200/90"
                                : "hover:bg-slate-100/70 text-slate-600 hover:text-slate-900 border border-transparent"
                            }`}
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-base transition-colors shrink-0 ${isSelected ? colorScheme.activeBg : `bg-slate-100 text-slate-600 ${colorScheme.hoverBg}`}`}>
                                <Icon icon={item.icon || "solar:widget-bold-duotone"} />
                              </div>
                              <span className={`text-[13.5px] font-bold truncate ${isSelected ? "text-slate-900" : "text-slate-700 group-hover:text-slate-900"}`}>
                                {item.title}
                              </span>
                            </div>
                            <Icon
                              icon="solar:alt-arrow-right-linear"
                              className={`text-sm transition-transform ${isSelected ? "text-slate-900 translate-x-0.5 opacity-100" : "text-slate-400 opacity-40 group-hover:opacity-100"}`}
                            />
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* CENTER COLUMN */}
                <div className="col-span-12 md:col-span-6 p-5 sm:p-7 bg-white flex flex-col justify-between overflow-y-auto max-h-[calc(100vh-5rem)] md:max-h-none">
                  {activePillar ? (
                    <div>
                      <div className="pb-2.5 mb-4 border-b border-slate-100">
                        <span className="text-xs font-semibold uppercase tracking-wider text-secondary-muted-30">
                          {activePillar.title}
                        </span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
                        {subFeatures.map((sub, sIdx) => {
                          const color = SUB_FEATURE_COLORS[sIdx % SUB_FEATURE_COLORS.length];
                          return (
                            <Link
                              key={sIdx}
                              to={`/features/${activePillar.slug}#feature-${sIdx}`}
                              onClick={() => onMouseLeave()}
                              className="flex items-start gap-3 p-2 -mx-2 rounded-lg hover:bg-slate-50 transition-colors group"
                            >
                              <div className={`w-9 h-9 rounded-lg flex items-center justify-center text-lg shrink-0 mt-0.5 bg-slate-100 text-slate-600 transition-colors ${color.hoverIconBg}`}>
                                <Icon icon={sub.icon || "solar:widget-linear"} />
                              </div>
                              <div className="min-w-0">
                                <span className="block text-sm font-semibold text-secondary-30 group-hover:text-accent-10 transition-colors leading-snug">
                                  {sub.title}
                                </span>
                                <p className="text-xs text-secondary-muted-30 leading-relaxed line-clamp-1 mt-0.5">
                                  {sub.description}
                                </p>
                              </div>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  ) : null}
                  <div className="mt-5 pt-3.5 border-t border-slate-100 flex items-center justify-end">
                    <Link
                      to={activePillar?.slug ? `/features/${activePillar.slug}` : "/features/jobs"}
                      onClick={() => onMouseLeave()}
                      className="text-accent-10 text-xs font-bold hover:underline flex items-center gap-1"
                    >
                      <span>Explore {activePillar?.title}</span>
                      <Icon icon="solar:arrow-right-linear" className="text-xs" />
                    </Link>
                  </div>
                </div>

                {/* RIGHT COLUMN */}
                <div className="col-span-12 md:col-span-3 relative min-h-[260px] overflow-hidden group">
                  <img
                    src={PILLAR_IMAGES[activePillar?.slug] || heroMockup}
                    alt={activePillar?.title || "G A Hiresync"}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/25 to-transparent" />
                  <div className="relative z-10 h-full p-5 sm:p-6 flex flex-col justify-end text-white">
                    <span className="text-xs font-bold uppercase tracking-widest text-blue-300 mb-1">Featured</span>
                    <h5 className="text-base font-bold text-white mb-1 leading-snug">
                      {activePillar?.title || "See G A Hiresync in Action"}
                    </h5>
                    <p className="text-xs text-slate-200 leading-relaxed line-clamp-2 mb-4">
                      {activePillar?.description || "Get a personalized walkthrough of AI sourcing, fitment scoring, and automated billing."}
                    </p>
                    <Link
                      to="/contact-us"
                      onClick={() => onMouseLeave()}
                      className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-lg bg-accent-10 hover:bg-accent-hover-10 text-white text-xs font-bold transition-colors"
                    >
                      <span>Book Guided Demo</span>
                      <Icon icon="solar:arrow-right-linear" className="text-xs" />
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default MegaMenu;
