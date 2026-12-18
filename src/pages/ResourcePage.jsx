import { useState } from "react";
import { useParams } from "react-router-dom";
import { SEOHead } from "../components/common/SEOHead";
import { menuData } from "../data/menuData";
import { Icon } from "@iconify/react";
import { PageCTA } from "../components/common/PageCTA";
import ComingSoonPage from "./ComingSoonPage";
const ResourcePage = () => {
  const { slug } = useParams();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const resourceData = menuData.resources.items.find((item) => item.slug === slug);
  if (!resourceData) {
    return <ComingSoonPage title="Resource Not Found" description="The resource you are looking for does not exist." />;
  }
  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
    }
  };
  return <div className="min-h-screen bg-white pt-24 pb-12 font-sans"><SEOHead
    title={`${resourceData.title} | G A Hiresync Knowledge Hub`}
    description={resourceData.description}
    canonicalPath={`/resources/${slug || ""}`}
    keywords={`recruitment resources, ${resourceData.title}, hiring benchmarks, staffing playbooks`}
  /><div className="max-w-[1280px] mx-auto px-6"><div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16 mt-12"><div className="w-24 h-24 mb-8">{resourceData.icon3d ? <img src={resourceData.icon3d} alt="" className="w-full h-full object-contain drop-shadow-2xl" /> : <div className="w-full h-full bg-neutral-100 rounded-2xl flex items-center justify-center"><Icon icon={resourceData.icon} className="text-4xl text-neutral-900" /></div>}</div><h1 className="text-[36px] md:text-[36px] font-semibold text-neutral-900 mb-6 tracking-tight">{resourceData.title}</h1><p className="text-lg md:text-xl text-neutral-600 font-normal leading-relaxed mb-10">{resourceData.description}</p></div><div className="bg-neutral-50 border border-neutral-200 rounded-3xl p-10 md:p-14 text-center max-w-3xl mx-auto mb-16"><Icon icon="solar:document-medicine-bold-duotone" className="text-5xl text-accent-10 mx-auto mb-4" /><h2 className="text-[36px] font-bold text-neutral-900 mb-3 tracking-tight">
                        Enterprise Research &amp; Benchmark Reports
                    </h2><p className="text-neutral-600 text-sm md:text-base leading-relaxed mb-8 max-w-lg mx-auto">
                        We publish quarterly benchmarks on time-to-hire, placement retention SLAs, and multi-vendor fee structures. Subscribe to receive our next dispatch directly in your inbox.
                    </p>{subscribed ? <div className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold"><Icon icon="solar:check-circle-bold" className="text-base text-emerald-600" /><span>Thank you! We have added your email to our priority dispatch list.</span></div> : <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto"><input
    type="email"
    required
    value={email}
    onChange={(e) => setEmail(e.target.value)}
    placeholder="Enter your work email"
    className="w-full px-4 py-3 border border-neutral-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 bg-white text-sm"
  /><button
    type="submit"
    className="w-full sm:w-auto px-6 py-3 bg-neutral-900 text-white font-bold rounded-xl hover:bg-neutral-800 transition-colors whitespace-nowrap text-xs shadow-sm cursor-pointer"
  >
                                Notify Me
                            </button></form>}</div><PageCTA
    badge={`${resourceData.title} Toolkit`}
    title="Empower your recruitment team with modern toolkits"
    description="Get early access to our playbooks, benchmarks, and recruitment workflow frameworks."
    primaryBtnText="Access Resource Hub"
    primaryBtnLink="/contact-us"
    secondaryBtnText="Explore Features"
    secondaryBtnLink="/features/jobs"
  /></div></div>;
};
export default ResourcePage;
