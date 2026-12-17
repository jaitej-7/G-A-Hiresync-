import { useState } from "react";
import { Icon } from "@iconify/react";
export const VendorClientConnectionShowcase = () => {
  const [activeTab, setActiveTab] = useState("network");
  const [selectedVendor, setSelectedVendor] = useState("v1");
  const vendors = [
    {
      id: "v1",
      name: "Apex Talent Partners",
      tier: "Tier 1 Preferred Agency",
      submissions: 18,
      ownershipActive: 12,
      slaScore: 98,
      status: "Preferred"
    },
    {
      id: "v2",
      name: "Vertex Search Global",
      tier: "Technical Staffing Partner",
      submissions: 14,
      ownershipActive: 8,
      slaScore: 94,
      status: "Active"
    },
    {
      id: "v3",
      name: "InnoHire Cloud Networks",
      tier: "Niche Leadership Agency",
      submissions: 9,
      ownershipActive: 6,
      slaScore: 96,
      status: "Direct Lock"
    }
  ];
  return <div className="w-full max-w-4xl scale-[0.92] origin-center shadow-xl rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 text-left">{
    /* Top Header */
  }<div className="flex flex-col sm:flex-row sm:items-center justify-between pb-5 mb-6 border-b border-slate-100 gap-3"><div><div className="text-xs font-bold text-blue-600 uppercase tracking-wider flex items-center gap-1.5"><Icon icon="solar:buildings-3-bold" className="text-base" />
            Multi-Vendor Collaboration & Mutual Lock Network
          </div><div className="text-lg font-bold text-slate-900 mt-0.5">Recruitment Vendor & Client Connection Hub</div></div><div className="flex items-center gap-2"><span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200 flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Mutual Ownership Lock Active
          </span></div></div>{
    /* Tabs */
  }<div className="flex items-center gap-2 mb-6 border-b border-slate-100 pb-3"><button
    onClick={() => setActiveTab("network")}
    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors flex items-center gap-1.5 ${activeTab === "network" ? "bg-blue-600 text-white shadow-sm" : "text-slate-600 hover:bg-slate-100"}`}
  ><Icon icon="solar:users-group-two-rounded-bold" />
          Connected Vendor Grid
        </button><button
    onClick={() => setActiveTab("ownership")}
    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors flex items-center gap-1.5 ${activeTab === "ownership" ? "bg-blue-600 text-white shadow-sm" : "text-slate-600 hover:bg-slate-100"}`}
  ><Icon icon="solar:shield-check-bold" />
          Candidate Ownership Locks (180 Days)
        </button><button
    onClick={() => setActiveTab("broadcast")}
    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors flex items-center gap-1.5 ${activeTab === "broadcast" ? "bg-blue-600 text-white shadow-sm" : "text-slate-600 hover:bg-slate-100"}`}
  ><Icon icon="solar:rss-bold" />
          Broadcast Requisition Channel
        </button></div>{activeTab === "network" && <div>{
    /* Active Mandate Broadcast Banner */
  }<div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/90 mb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"><div className="flex items-center gap-3"><div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center font-black text-sm">
                GCS
              </div><div><div className="text-xs font-bold text-slate-900">Broadcast Mandate: Staff Cloud Architect (GCS-902)</div><div className="text-[11px] text-slate-500 mt-0.5">Commercial Framework: 8.33% CTC • 90-Day Guarantee • 3 Connected Vendors</div></div></div><span className="px-2.5 py-1 rounded-md bg-white border border-slate-200 text-[11px] font-bold text-slate-700">
              Zero Cross-Vendor Leakage
            </span></div>{
    /* Connected Vendors Grid */
  }<div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 mb-6">{vendors.map((vendor) => {
    const isSelected = selectedVendor === vendor.id;
    return <div
      key={vendor.id}
      onClick={() => setSelectedVendor(vendor.id)}
      className={`p-4 rounded-2xl border cursor-pointer transition-all ${isSelected ? "border-blue-500 bg-blue-50/40 ring-2 ring-blue-500/20 shadow-sm" : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50"}`}
    ><div className="flex items-center justify-between mb-2"><span className="text-[10px] font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200/60">{vendor.status}</span><span className="text-xs font-bold text-emerald-600 flex items-center gap-1"><Icon icon="solar:star-bold" className="text-xs" />{vendor.slaScore}% SLA
                    </span></div><div className="text-sm font-bold text-slate-900">{vendor.name}</div><div className="text-[11px] text-slate-500 mb-3">{vendor.tier}</div><div className="pt-2.5 border-t border-slate-100 grid grid-cols-2 gap-2 text-left"><div><div className="text-[10px] text-slate-400">Total Sent</div><div className="text-xs font-bold text-slate-800">{vendor.submissions} Profiles</div></div><div><div className="text-[10px] text-slate-400">Active Locks</div><div className="text-xs font-bold text-blue-700">{vendor.ownershipActive} Candidates</div></div></div></div>;
  })}</div></div>}{activeTab === "ownership" && <div className="space-y-3 mb-6"><div className="p-4 rounded-2xl bg-emerald-50/60 border border-emerald-200"><div className="flex items-center justify-between mb-1.5"><div className="text-xs font-bold text-emerald-950 flex items-center gap-1.5"><Icon icon="solar:lock-bold" className="text-emerald-700 text-sm" />
                Protected Submission: Aditya K. (Staff Distributed Systems)
              </div><span className="text-[10px] font-bold text-emerald-800 bg-white px-2 py-0.5 rounded border border-emerald-200">
                142 Days Remaining
              </span></div><div className="text-xs text-emerald-900 leading-relaxed">
              Ownership locked by <strong>Apex Talent Partners</strong> on 2026-08-14. Duplicate submission attempt by another agency on 2026-09-02 was automatically blocked with mutual timestamp proof.
            </div></div><div className="p-4 rounded-2xl bg-slate-50 border border-slate-200"><div className="flex items-center justify-between mb-1.5"><div className="text-xs font-bold text-slate-900 flex items-center gap-1.5"><Icon icon="solar:lock-bold" className="text-blue-600 text-sm" />
                Protected Submission: Meera Sundaram (Principal React Architect)
              </div><span className="text-[10px] font-bold text-slate-700 bg-white px-2 py-0.5 rounded border border-slate-200">
                178 Days Remaining
              </span></div><div className="text-xs text-slate-600 leading-relaxed">
              Submitted by <strong>Vertex Search Global</strong>. Candidate profile is isolated in Vertex's private vault while accessible to Client hiring managers for interview feedback.
            </div></div></div>}{activeTab === "broadcast" && <div className="p-5 rounded-2xl bg-blue-50/50 border border-blue-200 mb-6"><div className="flex items-center justify-between mb-2"><div className="text-xs font-bold text-blue-950 flex items-center gap-1.5"><Icon icon="solar:broadcast-bold" className="text-blue-600 text-base" />
              Direct Client Requisition Broadcast Channels
            </div><span className="text-[10px] font-bold text-blue-800 bg-white px-2 py-0.5 rounded border border-blue-200">1-Click Dispatch</span></div><div className="text-xs text-blue-900 mb-4 leading-relaxed">
            Enterprise clients can broadcast newly opened requisitions to either <strong>All Approved Tier 1 Vendors</strong> or targeted niche agencies with fixed commercial fee schedules attached upfront.
          </div><div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs"><div className="p-3 rounded-xl bg-white border border-blue-200/80 flex items-center justify-between"><span className="font-semibold text-slate-800">Tier 1 Broad Channel (8.33% CTC)</span><span className="text-blue-700 font-bold text-[11px]">3 Agencies</span></div><div className="p-3 rounded-xl bg-white border border-blue-200/80 flex items-center justify-between"><span className="font-semibold text-slate-800">Executive Search Private Pool (12.5% CTC)</span><span className="text-blue-700 font-bold text-[11px]">1 Agency</span></div></div></div>}{
    /* Footer Info Bar */
  }<div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-slate-100 text-xs text-slate-500"><div className="flex items-center gap-1.5"><Icon icon="solar:shield-check-bold" className="text-blue-600 text-sm" /><span>Centralized multi-agency collaboration with zero cross-vendor data leakage.</span></div><div className="flex items-center gap-2"><span className="font-semibold text-slate-700">Encrypted Agency Vaults</span><span className="w-1 h-1 rounded-full bg-slate-300" /><span className="text-emerald-700 font-bold">100% Conflict-Free</span></div></div></div>;
};
