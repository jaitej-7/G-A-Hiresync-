import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Icon } from "@iconify/react";
export const FeatureVisual = ({ slug, index, fallbackImage }) => {
  const [step, setStep] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => {
      setStep((prev) => (prev + 1) % 4);
    }, 3e3);
    return () => clearInterval(timer);
  }, []);
  const renderSVG = () => {
    switch (slug) {
      case "ai-agents-suite":
        if (index === 0) {
          return <svg viewBox="0 0 400 300" className="w-full h-full bg-[#171717] rounded-sm shadow-2xl font-mono text-xs" xmlns="http://www.w3.org/2000/svg"><defs><pattern id="dark-grid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="1" /></pattern></defs><rect width="100%" height="100%" fill="url(#dark-grid)" />{
            /* Search Box */
          }<rect x="40" y="30" width="320" height="40" rx="4" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" /><circle cx="65" cy="50" r="6" fill="none" stroke="#60a5fa" strokeWidth="2" /><line x1="70" y1="55" x2="77" y2="62" stroke="#60a5fa" strokeWidth="2" strokeLinecap="round" /><motion.text x="90" y="54" fill="#fff" className="text-[11px] font-semibold" key={step}>{step === 0 && "Search: React LeadSF..."}{step === 1 && "Search: React LeadSF 5+ YOE..."}{step === 2 && "Search: React LeadSF 5+ YOE [Processing]"}{step === 3 && "Search: React LeadSF 5+ YOE [Done]"}</motion.text>{
            /* Processing Orbit */
          }<circle cx="200" cy="150" r="24" fill="none" stroke="rgba(96, 165, 250, 0.1)" strokeWidth="2" /><motion.circle
            cx="200"
            cy="150"
            r="8"
            fill="#3b82f6"
            animate={step >= 2 ? { scale: [1, 1.4, 1], opacity: [0.8, 0.4, 0.8] } : {}}
            transition={{ repeat: Infinity, duration: 1.5 }}
          />{step >= 3 && <>{
            /* Result Card 1 */
          }<motion.g initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}><rect x="40" y="210" width="140" height="50" rx="4" fill="rgba(255,255,255,0.05)" stroke="#10b981" strokeWidth="1" /><text x="50" y="230" fill="#fff" className="font-sans text-[10px] font-bold">Anjali Sharma</text><text x="50" y="246" fill="#10b981" className="font-sans text-[9px] font-bold">96% MATCH &bull; SF CA</text></motion.g>{
            /* Result Card 2 */
          }<motion.g initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}><rect x="220" y="210" width="140" height="50" rx="4" fill="rgba(255,255,255,0.05)" stroke="#10b981" strokeWidth="1" /><text x="230" y="230" fill="#fff" className="font-sans text-[10px] font-bold">Tejas Gupta</text><text x="230" y="246" fill="#10b981" className="font-sans text-[9px] font-bold">92% MATCH &bull; remote</text></motion.g></>}</svg>;
        } else if (index === 1) {
          return <svg viewBox="0 0 400 300" className="w-full h-full bg-[#fcfbfc] border border-neutral-200 rounded-sm shadow-md" xmlns="http://www.w3.org/2000/svg"><path d="M 100 40 L 300 40 L 240 160 L 160 160 Z" fill="none" stroke="#e5e7eb" strokeWidth="2" /><motion.path
            d="M 115 60 L 285 60 L 265 100 L 135 100 Z"
            fill="#f3f4f6"
            animate={{ opacity: [0.5, 0.8, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
          /><text x="200" y="85" textAnchor="middle" fill="#171717" className="font-sans text-[11px] font-bold">Sourced Pipelines (142)</text><motion.path
            d="M 145 110 L 255 110 L 245 140 L 155 140 Z"
            fill="#e0f2fe"
            animate={{ opacity: step >= 1 ? 1 : 0.3 }}
          />{step >= 1 && <text x="200" y="130" textAnchor="middle" fill="#0284c7" className="font-sans text-[9px] font-bold uppercase tracking-wider">AI Screened: 38</text>}<line x1="200" y1="160" x2="200" y2="220" stroke="#10b981" strokeWidth="2" strokeDasharray="4,4" />{step >= 2 && <motion.g initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}><rect x="130" y="215" width="140" height="40" rx="4" fill="#10b981" /><text x="200" y="238" textAnchor="middle" fill="#fff" className="font-sans text-[11px] font-bold">Shortlist: 4 Candidates</text></motion.g>}</svg>;
        } else if (index === 2) {
          return <svg viewBox="0 0 400 300" className="w-full h-full bg-[#171717] rounded-sm shadow-2xl" xmlns="http://www.w3.org/2000/svg"><rect x="60" y="30" width="150" height="230" rx="4" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.08)" strokeWidth="2" /><line x1="80" y1="60" x2="160" y2="60" stroke="rgba(255,255,255,0.2)" strokeWidth="6" strokeLinecap="round" /><line x1="80" y1="90" x2="190" y2="90" stroke="rgba(255,255,255,0.12)" strokeWidth="4" strokeLinecap="round" /><line x1="80" y1="110" x2="170" y2="110" stroke="rgba(255,255,255,0.12)" strokeWidth="4" strokeLinecap="round" /><line x1="80" y1="130" x2="180" y2="130" stroke="rgba(255,255,255,0.12)" strokeWidth="4" strokeLinecap="round" /><line x1="80" y1="170" x2="140" y2="170" stroke="rgba(255,255,255,0.2)" strokeWidth="6" strokeLinecap="round" /><line x1="80" y1="200" x2="190" y2="200" stroke="rgba(255,255,255,0.12)" strokeWidth="4" strokeLinecap="round" /><motion.line
            x1="55"
            y1="30"
            x2="215"
            y2="30"
            stroke="#ef4444"
            strokeWidth="2.5"
            animate={{ y: [0, 230, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          /><rect x="235" y="60" width="115" height="170" rx="4" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.08)" /><text x="247" y="85" fill="#fff" className="font-mono text-[9px] font-bold tracking-wider uppercase">Extracted</text>{step >= 1 && <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }}><rect x="247" y="105" width="55" height="16" rx="2" fill="#ef4444" opacity="0.15" /><text x="252" y="117" fill="#ef4444" className="font-sans text-[8px] font-bold">TypeScript</text></motion.g>}{step >= 2 && <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }}><rect x="247" y="130" width="45" height="16" rx="2" fill="#3b82f6" opacity="0.15" /><text x="252" y="142" fill="#3b82f6" className="font-sans text-[8px] font-bold">Node.js</text></motion.g>}{step >= 3 && <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }}><rect x="247" y="155" width="50" height="16" rx="2" fill="#10b981" opacity="0.15" /><text x="252" y="167" fill="#10b981" className="font-sans text-[8px] font-bold">Postgres</text></motion.g>}</svg>;
        }
        break;
      case "agency-resume-bank":
        if (index === 0) {
          return <svg viewBox="0 0 400 300" className="w-full h-full bg-[#fcfbfc] border border-neutral-200 rounded-sm shadow-md" xmlns="http://www.w3.org/2000/svg">{
            /* Database Stack Outline */
          }<rect x="80" y="50" width="240" height="200" rx="4" fill="none" stroke="#e5e7eb" strokeWidth="2" />{
            /* Drawer 1 */
          }<rect x="95" y="65" width="210" height="45" rx="3" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="1.5" /><circle cx="200" cy="88" r="4" fill="#64748b" /><text x="110" y="92" fill="#475569" className="font-sans text-[9px] font-bold uppercase tracking-wider">Deduplicated Bank</text>{step >= 1 && <motion.circle cx="280" cy="88" r="5" fill="#10b981" initial={{ scale: 0 }} animate={{ scale: 1 }} />}{
            /* Drawer 2 */
          }<rect x="95" y="125" width="210" height="45" rx="3" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="1.5" /><circle cx="200" cy="148" r="4" fill="#64748b" /><text x="110" y="152" fill="#475569" className="font-sans text-[9px] font-bold uppercase tracking-wider">LinkedIn Imports</text>{step >= 2 && <motion.circle cx="280" cy="148" r="5" fill="#10b981" initial={{ scale: 0 }} animate={{ scale: 1 }} />}{
            /* Drawer 3 */
          }<rect x="95" y="185" width="210" height="45" rx="3" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="1.5" /><circle cx="200" cy="208" r="4" fill="#64748b" /><text x="110" y="212" fill="#475569" className="font-sans text-[9px] font-bold uppercase tracking-wider">Archived Vaults</text>{step >= 3 && <motion.circle cx="280" cy="208" r="5" fill="#10b981" initial={{ scale: 0 }} animate={{ scale: 1 }} />}</svg>;
        } else if (index === 1) {
          return <svg viewBox="0 0 400 300" className="w-full h-full bg-[#171717] rounded-sm shadow-2xl font-sans text-xs text-white" xmlns="http://www.w3.org/2000/svg"><line x1="80" y1="50" x2="80" y2="250" stroke="rgba(255,255,255,0.08)" strokeWidth="2" />{
            /* Checkpoint 1 */
          }<g><circle cx="80" cy="80" r="6" fill="#10b981" /><text x="110" y="84" fill="#fff" className="font-bold">Resume Deduplicated & Saved</text><text x="110" y="98" fill="rgba(255,255,255,0.4)" className="text-[9px]">10:05 AM</text></g>{
            /* Checkpoint 2 */
          }<g><motion.circle cx="80" cy="150" r="6" fill={step >= 1 ? "#10b981" : "#374151"} /><text x="110" y="154" fill={step >= 1 ? "#fff" : "rgba(255,255,255,0.3)"} className="font-bold">Skill Taxonomies Extracted</text>{step >= 1 && <text x="110" y="168" fill="rgba(255,255,255,0.4)" className="text-[9px]">10:06 AM</text>}</g>{
            /* Checkpoint 3 */
          }<g><motion.circle cx="80" cy="220" r="6" fill={step >= 2 ? "#10b981" : "#374151"} /><text x="110" y="224" fill={step >= 2 ? "#fff" : "rgba(255,255,255,0.3)"} className="font-bold">Verification Links Shared</text>{step >= 2 && <text x="110" y="238" fill="rgba(255,255,255,0.4)" className="text-[9px]">10:08 AM</text>}</g></svg>;
        } else if (index === 2) {
          return <svg viewBox="0 0 400 300" className="w-full h-full bg-[#fcfbfc] border border-neutral-200 rounded-sm shadow-md font-sans text-xs text-neutral-800" xmlns="http://www.w3.org/2000/svg"><text x="200" y="40" textAnchor="middle" fill="#171717" className="font-bold text-sm">AI Score Comparison</text>{
            /* Candidate 1 Gauge */
          }<g><circle cx="120" cy="140" r="45" fill="none" stroke="#f3f4f6" strokeWidth="8" /><motion.circle
            cx="120"
            cy="140"
            r="45"
            fill="none"
            stroke="#10b981"
            strokeWidth="8"
            strokeDasharray="282"
            strokeDashoffset={282 - 282 * 0.94}
            strokeLinecap="round"
            transform="rotate(-90 120 140)"
          /><text x="120" y="145" textAnchor="middle" className="font-bold text-sm">94%</text><text x="120" y="210" textAnchor="middle" fill="#475569" className="font-bold uppercase tracking-wider text-[9px]">Siddharth G.</text></g>{
            /* Candidate 2 Gauge */
          }<g><circle cx="280" cy="140" r="45" fill="none" stroke="#f3f4f6" strokeWidth="8" /><motion.circle
            cx="280"
            cy="140"
            r="45"
            fill="none"
            stroke="#3b82f6"
            strokeWidth="8"
            strokeDasharray="282"
            strokeDashoffset={282 - 282 * 0.78}
            strokeLinecap="round"
            transform="rotate(-90 280 140)"
          /><text x="280" y="145" textAnchor="middle" className="font-bold text-sm">78%</text><text x="280" y="210" textAnchor="middle" fill="#475569" className="font-bold uppercase tracking-wider text-[9px]">Anjali S.</text></g></svg>;
        }
        break;
      case "universal-profile-bgv-sync":
        return <svg viewBox="0 0 400 300" className="w-full h-full bg-[#171717] rounded-sm shadow-2xl font-sans text-xs text-white" xmlns="http://www.w3.org/2000/svg">{
          /* Concentric rotating orbits */
        }<circle cx="200" cy="140" r="70" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="1" /><motion.circle
          cx="200"
          cy="140"
          r="70"
          fill="none"
          stroke="rgba(96,165,250,0.15)"
          strokeWidth="2"
          strokeDasharray="15,40"
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
        />{
          /* Syncing nodes */
        }<circle cx="130" cy="140" r="16" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.1)" /><text x="130" y="180" textAnchor="middle" fill="rgba(255,255,255,0.4)" className="text-[8px] uppercase tracking-wider font-bold">Profile</text><circle cx="270" cy="140" r="16" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.1)" /><text x="270" y="180" textAnchor="middle" fill="rgba(255,255,255,0.4)" className="text-[8px] uppercase tracking-wider font-bold">Workspace</text>{
          /* Connecting laser path */
        }<line x1="146" y1="140" x2="254" y2="140" stroke="#3b82f6" strokeWidth="2" strokeDasharray="5,5" /><motion.circle
          cx="200"
          cy="140"
          r="5"
          fill="#10b981"
          animate={{ x: [-50, 50, -50] }}
          transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
        />{
          /* Shield glow */
        }<rect x="175" y="115" width="50" height="50" rx="4" fill="#10b981" opacity="0.2" className="blur-sm" /><rect x="180" y="120" width="40" height="40" rx="4" fill="#10b981" /><path d="M 194 140 L 198 144 L 206 136" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" /><text x="200" y="240" textAnchor="middle" fill="#fff" className="font-bold">Compliance Synced</text></svg>;
      case "generative-jd":
        if (index === 0) {
          return <svg viewBox="0 0 400 300" className="w-full h-full bg-[#171717] rounded-sm shadow-2xl font-mono text-xs text-white" xmlns="http://www.w3.org/2000/svg"><rect x="80" y="40" width="240" height="220" rx="4" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.08)" strokeWidth="1.5" /><text x="100" y="70" fill="rgba(255,255,255,0.4)" className="text-[10px]">&gt; Gemini-1.5 AI Draft...</text>{
            /* Document rows appearing */
          }<motion.line
            x1="100"
            y1="100"
            x2="260"
            y2="100"
            stroke="#fff"
            strokeWidth="4"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={step >= 0 ? { pathLength: 1 } : {}}
          /><motion.line
            x1="100"
            y1="125"
            x2="300"
            y2="125"
            stroke="#94a3b8"
            strokeWidth="4"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={step >= 1 ? { pathLength: 1 } : {}}
          /><motion.line
            x1="100"
            y1="150"
            x2="280"
            y2="150"
            stroke="#94a3b8"
            strokeWidth="4"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={step >= 2 ? { pathLength: 1 } : {}}
          />{step >= 3 && <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }}><rect x="100" y="180" width="200" height="45" rx="3" fill="#10b981" opacity="0.1" stroke="#10b981" strokeWidth="1" /><text x="112" y="200" fill="#10b981" className="font-bold">Match Threshold: 80% Suitable</text><text x="112" y="214" fill="rgba(16, 185, 129, 0.6)" className="text-[9px]">Calculated based on local market standards</text></motion.g>}</svg>;
        } else if (index === 1) {
          return <svg viewBox="0 0 400 300" className="w-full h-full bg-[#fcfbfc] border border-neutral-200 rounded-sm shadow-md font-sans text-xs text-neutral-800" xmlns="http://www.w3.org/2000/svg"><text x="200" y="45" textAnchor="middle" fill="#171717" className="font-bold text-sm">JD Skill Extraction</text>{
            /* Document on left */
          }<rect x="50" y="70" width="110" height="160" rx="3" fill="none" stroke="#e5e7eb" strokeWidth="1.5" /><line x1="65" y1="90" x2="120" y2="90" stroke="#94a3b8" strokeWidth="3" /><line x1="65" y1="110" x2="140" y2="110" stroke="#94a3b8" strokeWidth="3" /><line x1="65" y1="130" x2="110" y2="130" stroke="#94a3b8" strokeWidth="3" />{
            /* Connecting lines */
          }{step >= 1 && <motion.path d="M 120 90 Q 200 100 240 100" fill="none" stroke="#3b82f6" strokeWidth="1.5" strokeDasharray="3,3" />}{step >= 2 && <motion.path d="M 140 110 Q 200 130 240 140" fill="none" stroke="#3b82f6" strokeWidth="1.5" strokeDasharray="3,3" />}{
            /* extracted Tags on right */
          }<g><rect x="240" y="90" width="100" height="25" rx="3" fill={step >= 1 ? "#3b82f6" : "#f3f4f6"} /><text x="290" y="106" textAnchor="middle" fill={step >= 1 ? "#fff" : "#94a3b8"} className="font-bold text-[10px]">Cloud Infrastructure</text><rect x="240" y="130" width="100" height="25" rx="3" fill={step >= 2 ? "#3b82f6" : "#f3f4f6"} /><text x="290" y="146" textAnchor="middle" fill={step >= 2 ? "#fff" : "#94a3b8"} className="font-bold text-[10px]">Team Leadership</text></g></svg>;
        }
        break;
      case "interview-coordination":
        return <svg viewBox="0 0 400 300" className="w-full h-full bg-[#fcfbfc] border border-neutral-200 rounded-sm shadow-md font-sans text-xs text-neutral-800" xmlns="http://www.w3.org/2000/svg"><text x="200" y="45" textAnchor="middle" fill="#171717" className="font-bold text-sm">Self-Service Scheduling</text>{
          /* Calendar Slots */
        }<g>{
          /* Slot 1 */
        }<rect x="60" y="80" width="80" height="80" rx="3" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="1.5" /><text x="100" y="115" textAnchor="middle" className="font-semibold">Mon 24</text><text x="100" y="135" textAnchor="middle" fill="#94a3b8" className="text-[10px]">10:00 AM</text>{
          /* Slot 2 (Clicked) */
        }<motion.rect
          x="160"
          y="80"
          width="80"
          height="80"
          rx="3"
          fill={step >= 1 ? "#171717" : "#f8fafc"}
          stroke={step >= 1 ? "#171717" : "#e2e8f0"}
          strokeWidth="1.5"
        /><text x="200" y="115" textAnchor="middle" className="font-semibold" fill={step >= 1 ? "#fff" : "#171717"}>Tue 25</text><text x="200" y="135" textAnchor="middle" className="text-[10px]" fill={step >= 1 ? "#a3a3a3" : "#94a3b8"}>12:30 PM</text>{
          /* Slot 3 */
        }<rect x="260" y="80" width="80" height="80" rx="3" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="1.5" /><text x="300" y="115" textAnchor="middle" className="font-semibold">Wed 26</text><text x="300" y="135" textAnchor="middle" fill="#94a3b8" className="text-[10px]">04:00 PM</text></g>{
          /* Click Indicator */
        }{step === 0 && <motion.circle
          cx="200"
          cy="120"
          r="6"
          fill="#ef4444"
          animate={{ scale: [1, 1.8, 1], opacity: [0.8, 0, 0.8] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        />}{step >= 2 && <motion.g initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}><rect x="60" y="195" width="280" height="40" rx="4" fill="#10b981" /><text x="200" y="220" textAnchor="middle" fill="#fff" className="font-bold uppercase tracking-wider text-[9px]">Interview Confirmed &bull; Invites Dispatched</text></motion.g>}</svg>;
      case "candidate-portal-bgv":
        return <svg viewBox="0 0 400 300" className="w-full h-full bg-[#171717] rounded-sm shadow-2xl font-mono text-xs text-white" xmlns="http://www.w3.org/2000/svg"><rect x="110" y="30" width="180" height="240" rx="12" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="3" />{
          /* Phone Screen Elements */
        }<text x="200" y="60" textAnchor="middle" fill="rgba(255,255,255,0.4)" className="text-[9px] uppercase tracking-wider font-bold">Documents Scan</text><rect x="130" y="80" width="140" height="45" rx="3" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.08)" /><text x="145" y="100" fill="#fff" className="font-sans font-semibold">Passport_Copy.pdf</text><text x="145" y="114" fill="#10b981" className="text-[8px] font-sans font-bold">✓ VERIFIED</text><rect x="130" y="140" width="140" height="45" rx="3" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.08)" /><text x="145" y="160" fill="#fff" className="font-sans font-semibold">Degree_Cert.pdf</text>{step >= 1 ? <text x="145" y="174" fill="#10b981" className="text-[8px] font-sans font-bold">✓ VERIFIED</text> : <text x="145" y="174" fill="#ef4444" className="text-[8px] font-sans font-bold">⏳ SCANNING</text>}{
          /* Scanning light overlay on phone screen */
        }{step === 0 && <motion.line
          x1="125"
          y1="140"
          x2="275"
          y2="140"
          stroke="#3b82f6"
          strokeWidth="2"
          animate={{ y: [0, 45, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        />}</svg>;
      case "tc-agreements-invoicing":
        if (index === 0) {
          return <svg viewBox="0 0 400 300" className="w-full h-full bg-[#171717] rounded-sm shadow-2xl font-sans text-xs text-white" xmlns="http://www.w3.org/2000/svg"><text x="200" y="45" textAnchor="middle" fill="#fff" className="font-bold text-sm">Contract Margin Negotiation</text>{
            /* Slider scale */
          }<line x1="80" y1="120" x2="320" y2="120" stroke="rgba(255,255,255,0.1)" strokeWidth="4" strokeLinecap="round" />{
            /* Active filled line */
          }<motion.line
            x1="80"
            y1="120"
            x2="80"
            y2="120"
            stroke="#3b82f6"
            strokeWidth="4"
            strokeLinecap="round"
            animate={{ x2: step === 0 ? 80 : step === 1 ? 180 : 320 }}
          />{
            /* Slider Node handle */
          }<motion.circle
            cx="80"
            cy="120"
            r="10"
            fill="#3b82f6"
            stroke="#fff"
            strokeWidth="2"
            animate={{ cx: step === 0 ? 80 : step === 1 ? 180 : 320 }}
          />{
            /* Numeric indicator */
          }<motion.text x="200" y="170" textAnchor="middle" className="font-mono text-lg font-bold" fill="#3b82f6">{step === 0 && "15% Standard Fee"}{step === 1 && "18% Vendor Counter"}{step >= 2 && "20% Organization Approval"}</motion.text>{step >= 2 && <motion.g initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}><rect x="130" y="210" width="140" height="35" rx="3" fill="#10b981" /><text x="200" y="232" textAnchor="middle" fill="#fff" className="font-bold uppercase tracking-wider text-[9px]">Terms Approved</text></motion.g>}</svg>;
        } else if (index === 1) {
          return <svg viewBox="0 0 400 300" className="w-full h-full bg-[#fcfbfc] border border-neutral-200 rounded-sm shadow-md font-sans text-xs text-neutral-800" xmlns="http://www.w3.org/2000/svg">{
            /* Folder Cabinet base */
          }<rect x="110" y="100" width="180" height="150" rx="3" fill="none" stroke="#e5e7eb" strokeWidth="2" />{
            /* Drawer handle */
          }<line x1="170" y1="120" x2="230" y2="120" stroke="#94a3b8" strokeWidth="4" strokeLinecap="round" />{
            /* Emerging Invoice sheet */
          }<motion.g
            initial={{ y: 50, opacity: 0 }}
            animate={step >= 1 ? { y: 0, opacity: 1 } : { y: 50, opacity: 0 }}
            transition={{ duration: 0.6 }}
          ><rect x="130" y="30" width="140" height="110" rx="2" fill="#fff" stroke="#171717" strokeWidth="1.5" /><line x1="145" y1="50" x2="210" y2="50" stroke="#171717" strokeWidth="4" /><line x1="145" y1="70" x2="245" y2="70" stroke="#94a3b8" strokeWidth="2" /><line x1="145" y1="90" x2="225" y2="90" stroke="#94a3b8" strokeWidth="2" /><text x="145" y="122" fill="#10b981" className="font-bold text-[10px]">$12,500 DUE</text></motion.g>{
            /* Seal glow overlay */
          }{step >= 2 && <motion.g initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}><circle cx="200" cy="180" r="22" fill="#10b981" /><text x="200" y="184" textAnchor="middle" fill="#fff" className="font-bold text-[8px]">PAID</text></motion.g>}</svg>;
        }
        break;
      case "replacement-credits":
        return <svg viewBox="0 0 400 300" className="w-full h-full bg-[#fcfbfc] border border-neutral-200 rounded-sm shadow-md font-sans text-xs text-neutral-800" xmlns="http://www.w3.org/2000/svg"><text x="200" y="45" textAnchor="middle" fill="#171717" className="font-bold text-sm">Credits Balance Account</text>{
          /* Shield outline */
        }<path d="M 200 70 C 240 70 260 85 260 120 C 260 170 200 210 200 210 C 200 210 140 170 140 120 C 140 85 160 70 200 70 Z" fill="none" stroke="#e5e7eb" strokeWidth="3" />{
          /* Pulsing balance circle */
        }<circle cx="200" cy="130" r="35" fill="#f8fafc" stroke="#171717" strokeWidth="2" /><motion.text
          x="200"
          y="136"
          textAnchor="middle"
          className="font-mono text-sm font-bold"
          fill="#10b981"
          key={step}
        >{step === 0 && "$0"}{step === 1 && "$4,500"}{step >= 2 && "$12,500"}</motion.text><text x="200" y="245" textAnchor="middle" fill="#94a3b8" className="text-[10px]">Tenure Dropout credits calculated automatically</text></svg>;
      default:
        break;
    }
    return <div className="w-full h-auto bg-white rounded-sm border border-neutral-200 shadow-2xl overflow-hidden relative p-4 flex items-center justify-center">{fallbackImage ? <img src={fallbackImage} alt="" className="w-full h-auto object-contain select-none" loading="lazy" /> : <div className="w-full aspect-[4/3] bg-neutral-50 flex flex-col items-center justify-center text-neutral-400"><Icon icon="solar:gallery-bold-duotone" className="w-12 h-12 mb-4 text-neutral-300" /><p className="font-medium text-neutral-600 mb-1">SaaS Graphic Asset</p></div>}</div>;
  };
  return <div className="w-full select-none overflow-hidden relative z-10 aspect-[4/3]">{renderSVG()}</div>;
};
