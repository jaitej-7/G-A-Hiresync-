import { useState, useRef } from "react";
import { Icon } from "@iconify/react";
import { Link, useNavigate } from "react-router-dom";
import { SEOHead } from "../components/common/SEOHead";
import InteractiveCtaButton from "../components/common/InteractiveCtaButton";
const ContactUsPage = () => {
  const navigate = useNavigate();
  const [mode, setMode] = useState("message");
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const phoneInputRef = useRef(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    preferredTime: "Morning (9 AM \u2013 12 PM)",
    message: ""
  });
  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      navigate("/thank-you", { state: { mode } });
    }, 500);
  };
  const switchToCallback = () => {
    setMode("call");
    setSubmitted(false);
    setTimeout(() => phoneInputRef.current?.focus(), 60);
  };
  const contactSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "name": "Contact G A Hiresync",
    "description": "Speak with G A Hiresync enterprise talent and platform architecture specialists.",
    "url": "https://gahiresync.com/contact-us"
  };
  return <div className="min-h-screen bg-[#FAFAF9] font-sans text-slate-900 pt-24 sm:pt-28 pb-20"><SEOHead
    title="Contact Us & Book a Guided Demo | G A Hiresync"
    description="Get in touch with G A Hiresync. Fill out a quick form, raise a call request, or email our team directly."
    canonicalPath="/contact-us"
    keywords="contact hiresync, book demo RMS, recruitment vendor software demo, talent platform support"
    jsonLd={contactSchema}
  /><div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">{
    /* Minimal Header (Left-aligned on mobile, centered on sm+) */
  }<div className="max-w-2xl sm:mx-auto text-left sm:text-center mb-10 sm:mb-12"><span className="text-xs font-bold uppercase tracking-widest text-accent-10 mb-3 inline-block">
                        Contact Us
                    </span><h1 className="text-[36px] sm:text-[36px] font-semibold text-[#0B1120] tracking-tight leading-[1.1] mb-4">
                        Let’s talk about your hiring workflow.
                    </h1><p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                        Send us a quick note below, raise a callback request, or reach out directly by phone or email.
                    </p></div>{
    /* Minimal 2-Column Layout: Form + Direct Call/Email Options */
  }<div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">{
    /* Left / Main: Minimal Form Card */
  }<div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200/80 p-5 sm:p-8 shadow-[0_6px_24px_rgba(15,23,42,0.04)]">{
    /* Mode Switcher: Message vs Raise a Call */
  }<div className="inline-flex items-center p-1 rounded-full bg-slate-100 border border-slate-200/70 mb-6"><button
    type="button"
    onClick={() => {
      setMode("message");
      setSubmitted(false);
    }}
    className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${mode === "message" ? "bg-white text-[#0B1120] shadow-xs" : "text-slate-500 hover:text-slate-800"}`}
  >
                                Send a Message
                            </button><button
    type="button"
    onClick={switchToCallback}
    className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${mode === "call" ? "bg-white text-[#0B1120] shadow-xs" : "text-slate-500 hover:text-slate-800"}`}
  >
                                Raise a Call
                            </button></div>{submitted ? <div className="py-10 flex flex-col items-start sm:items-center sm:text-center"><div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-100 flex items-center justify-center mb-4"><Icon icon="solar:check-circle-bold" className="text-2xl" /></div><h2 className="text-xl font-bold text-[#0B1120] mb-1.5">{mode === "call" ? "Callback request received." : "Message sent."}</h2><p className="text-sm text-slate-600 max-w-sm mb-6 leading-relaxed">{mode === "call" ? "Our team will call you at your preferred time slot within 1 business day." : "Thanks for reaching out. An advisor will reply to your email within 24 hours."}</p><button
    type="button"
    onClick={() => {
      setSubmitted(false);
      setFormData({
        name: "",
        email: "",
        phone: "",
        preferredTime: "Morning (9 AM \u2013 12 PM)",
        message: ""
      });
    }}
    className="px-5 py-3 rounded-full border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
  >
                                    Send another request
                                </button></div> : <form className="flex flex-col gap-4" onSubmit={handleSubmit}><div className="grid grid-cols-1 sm:grid-cols-2 gap-4"><div className="flex flex-col gap-1.5"><label htmlFor="name" className="text-xs font-bold text-slate-700">
                                            Full name <span className="text-rose-500">*</span></label><input
    type="text"
    id="name"
    required
    value={formData.name}
    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
    className="px-4 py-3 bg-[#FAFAF9] border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all text-sm"
    placeholder="Your name"
  /></div><div className="flex flex-col gap-1.5"><label htmlFor="email" className="text-xs font-bold text-slate-700">
                                            Work email <span className="text-rose-500">*</span></label><input
    type="email"
    id="email"
    required
    value={formData.email}
    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
    className="px-4 py-3 bg-[#FAFAF9] border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all text-sm"
    placeholder="you@company.com"
  /></div></div><div className={`grid grid-cols-1 ${mode === "call" ? "sm:grid-cols-2" : ""} gap-4`}><div className="flex flex-col gap-1.5"><label htmlFor="phone" className="text-xs font-bold text-slate-700">
                                            Phone number {mode === "call" ? <span className="text-rose-500">*</span> : "(optional)"}</label><input
    ref={phoneInputRef}
    type="tel"
    id="phone"
    required={mode === "call"}
    value={formData.phone}
    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
    className="px-4 py-3 bg-[#FAFAF9] border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all text-sm"
    placeholder="+1 (555) 000-0000"
  /></div>{mode === "call" && <div className="flex flex-col gap-1.5"><label htmlFor="preferredTime" className="text-xs font-bold text-slate-700">
                                                Preferred time
                                            </label><select
    id="preferredTime"
    value={formData.preferredTime}
    onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
    className="px-4 py-3 bg-[#FAFAF9] border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all text-sm"
  ><option>Morning (9 AM – 12 PM)</option><option>Afternoon (12 PM – 4 PM)</option><option>Evening (4 PM – 7 PM)</option></select></div>}</div><div className="flex flex-col gap-1.5"><label htmlFor="message" className="text-xs font-bold text-slate-700">{mode === "call" ? "Topic for the call (optional)" : <>How can we help? <span className="text-rose-500">*</span></>}</label><textarea
    id="message"
    required={mode === "message"}
    rows={4}
    value={formData.message}
    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
    className="px-4 py-3 bg-[#FAFAF9] border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all text-sm resize-none"
    placeholder={mode === "call" ? "Briefly share what you would like to discuss..." : "Tell us about your hiring team, vendor workflow, or questions..."}
  /></div><InteractiveCtaButton
    type="submit"
    disabled={isSubmitting}
    fullWidth
    size="lg"
    icon={mode === "call" ? "solar:phone-calling-bold" : "solar:arrow-right-linear"}
    className="mt-2"
  >{isSubmitting ? "Submitting..." : mode === "call" ? "Request Callback" : "Send Message"}</InteractiveCtaButton><p className="text-xs text-slate-500 text-left sm:text-center mt-1">
                                    By submitting, you agree to our{" "}<Link to="/privacy-policy" className="underline hover:text-slate-900 font-medium">Privacy Policy</Link>{" "}and{" "}<Link to="/terms-and-conditions" className="underline hover:text-slate-900 font-medium">Terms</Link>.
                                </p></form>}</div>{
    /* Right: Direct Call & Direct Email Quick Cards */
  }<div className="lg:col-span-5 flex flex-col gap-4">{
    /* Raise a Call */
  }<div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-2xs"><div className="flex items-start gap-4"><div className="w-10 h-10 rounded-xl bg-blue-50 text-accent-10 border border-blue-100 flex items-center justify-center shrink-0"><Icon icon="solar:phone-calling-bold-duotone" className="text-xl" /></div><div className="flex-1 min-w-0"><h2 className="text-base font-bold text-[#0B1120] mb-1">Raise a Call</h2><p className="text-xs text-slate-600 leading-relaxed mb-4">
                                        Prefer talking directly? Call our team or request a callback at your convenience.
                                    </p><div className="flex flex-wrap items-center gap-3"><a
    href="tel:+18005550199"
    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition-colors"
  ><Icon icon="solar:phone-bold" className="text-sm" /><span>Call Now</span></a><button
    type="button"
    onClick={switchToCallback}
    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-slate-200 hover:border-slate-400 text-slate-700 text-xs font-semibold transition-colors cursor-pointer"
  ><span>Schedule Callback</span></button></div></div></div></div>{
    /* Make an Email */
  }<div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-2xs"><div className="flex items-start gap-4"><div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 border border-indigo-100 flex items-center justify-center shrink-0"><Icon icon="solar:letter-bold-duotone" className="text-xl" /></div><div className="flex-1 min-w-0"><h2 className="text-base font-bold text-[#0B1120] mb-1">Send an Email</h2><p className="text-xs text-slate-600 leading-relaxed mb-4">
                                        Write directly to sales or support — we respond within 1 business day.
                                    </p><div className="flex flex-col gap-2"><a
    href="mailto:sales@gahiresync.com"
    className="inline-flex items-center justify-between px-4 py-3 rounded-xl bg-[#FAFAF9] hover:bg-slate-100 border border-slate-200/70 text-xs font-semibold text-slate-800 transition-colors"
  ><span>sales@gahiresync.com</span><Icon icon="solar:arrow-right-up-linear" className="text-slate-400 text-sm" /></a><a
    href="mailto:support@gahiresync.com"
    className="inline-flex items-center justify-between px-4 py-3 rounded-xl bg-[#FAFAF9] hover:bg-slate-100 border border-slate-200/70 text-xs font-semibold text-slate-800 transition-colors"
  ><span>support@gahiresync.com</span><Icon icon="solar:arrow-right-up-linear" className="text-slate-400 text-sm" /></a></div></div></div></div></div></div></div></div>;
};
export default ContactUsPage;
