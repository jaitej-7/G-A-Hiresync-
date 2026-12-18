import React from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Icon } from "@iconify/react";
import { SEOHead } from "../components/common/SEOHead";
import { PageCTA } from "../components/common/PageCTA";
import { BLOG_POSTS } from "../data/blogData";
const BlogPostPage = () => {
  const { slug } = useParams();
  const currentBlog = BLOG_POSTS.find((b) => b.slug === slug) || BLOG_POSTS[0];
  const relatedBlogs = BLOG_POSTS.filter((b) => b.slug !== currentBlog.slug).slice(0, 3);
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);
  const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };
  const blogPostingSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": currentBlog.title,
    "description": currentBlog.excerpt,
    "image": currentBlog.image,
    "datePublished": currentBlog.isoDate || "2025-03-24T08:00:00Z",
    "dateModified": currentBlog.isoDate || "2025-03-24T08:00:00Z",
    "author": {
      "@type": "Person",
      "name": currentBlog.author,
      "jobTitle": currentBlog.authorRole || "Talent Intelligence Specialist",
      "url": currentBlog.authorDetails?.linkedIn || "https://www.linkedin.com/company/gahiresync",
      "sameAs": currentBlog.authorDetails?.linkedIn ? [currentBlog.authorDetails.linkedIn] : []
    },
    "publisher": {
      "@type": "Organization",
      "name": "G A Hiresync",
      "url": "https://gahiresync.com",
      "logo": {
        "@type": "ImageObject",
        "url": "https://gahiresync.com/logo.png"
      }
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `https://gahiresync.com/blog/${currentBlog.slug}`
    }
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://gahiresync.com/"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Blog",
        "item": "https://gahiresync.com/blog"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": currentBlog.title,
        "item": `https://gahiresync.com/blog/${currentBlog.slug}`
      }
    ]
  };
  return <div className="min-h-screen pt-28 pb-20 relative z-10 font-outfit bg-white selection:bg-neutral-900 selection:text-white"><SEOHead
    title={`${currentBlog.title} | G A Hiresync`}
    description={currentBlog.excerpt}
    canonicalPath={`/blog/${currentBlog.slug}`}
    ogType="article"
    ogImage={currentBlog.image}
    author={currentBlog.author}
    publishedTime={currentBlog.isoDate}
    modifiedTime={currentBlog.isoDate}
    keywords={currentBlog.tags ? currentBlog.tags.join(", ") : "AI recruitment, staffing automation, candidate screening"}
    jsonLd={[blogPostingSchema, breadcrumbSchema]}
  />{
    /* Breadcrumb Context (from Figma: Home / Blogs) */
  }<div className="max-w-[1140px] mx-auto px-6 mb-8"><nav className="flex items-center gap-2 text-xs font-semibold text-neutral-400 uppercase tracking-wider"><Link to="/" className="hover:text-neutral-900 transition-colors">Home</Link><span>/</span><Link to="/blog" className="hover:text-neutral-900 transition-colors">Blogs</Link><span>/</span><span className="text-neutral-700 truncate max-w-xs sm:max-w-md">{currentBlog.category}</span></nav></div>{
    /* Hero Header Area (from Figma Frame 1000005300) */
  }<motion.div
    initial="hidden"
    animate="visible"
    variants={fadeUp}
    className="max-w-[1140px] mx-auto px-6 mb-12"
  >{
    /* Blog of the day badge */
  }<div className="flex items-center gap-3 mb-6"><span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-50 text-amber-800 border border-amber-200 shadow-sm"><Icon icon="solar:star-fall-bold" className="text-amber-500" />{currentBlog.badge || "Blog of the day"}</span><span className="text-xs font-bold text-blue-700 bg-blue-50 px-3 py-1 rounded-full border border-blue-200">{currentBlog.category}</span></div><h1 className="text-[36px] lg:text-[36px] font-semibold text-neutral-900 mb-6 leading-tight tracking-tight max-w-4xl">{currentBlog.title}</h1>{
    /* Metadata Row (from Figma: Written by, Published on, Key Content tags) */
  }<div className="flex flex-wrap items-center justify-between gap-6 py-5 border-y border-neutral-200 mb-8"><div className="flex flex-wrap items-center gap-6 text-xs text-neutral-600"><div className="flex flex-col"><span className="text-xs uppercase font-bold text-neutral-400 tracking-wider">Published on</span><span className="font-semibold text-neutral-800 flex items-center gap-1.5 text-sm"><Icon icon="solar:calendar-linear" /> {currentBlog.date}</span></div><div className="h-8 w-px bg-neutral-200 hidden sm:block" /><div className="flex flex-col"><span className="text-xs uppercase font-bold text-neutral-400 tracking-wider">Read Time</span><span className="font-semibold text-neutral-800 flex items-center gap-1.5 text-sm"><Icon icon="solar:clock-circle-linear" /> {currentBlog.readTime}</span></div></div>{
    /* Key Content Tags (from Figma) */
  }{currentBlog.tags && <div className="flex items-center gap-2 flex-wrap"><span className="text-xs font-bold text-neutral-400 uppercase tracking-wider mr-1">Key Content:</span>{currentBlog.tags.map((tag, idx) => <span
    key={idx}
    className="px-3 py-1 rounded-lg bg-neutral-100 hover:bg-neutral-200 text-neutral-700 text-xs font-medium transition-colors"
  >{tag}</span>)}</div>}</div>{
    /* Hero Featured Image */
  }<div className="w-full aspect-[16/9] md:aspect-[21/9] rounded-3xl overflow-hidden shadow-xl border border-neutral-200 bg-neutral-100"><img
    src={currentBlog.image}
    alt={currentBlog.title}
    className="w-full h-full object-cover"
    {...{ fetchpriority: "high" }}
  /></div></motion.div>{
    /* Main Content Area (Figma Frame 1000005391) */
  }<motion.article
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.2, duration: 0.6 }}
    className="max-w-[1140px] mx-auto px-6"
  >{currentBlog.content ? <div
    className="max-w-[1000px] mx-auto"
    dangerouslySetInnerHTML={{ __html: currentBlog.content }}
  /> : <div className="max-w-[900px] mx-auto space-y-8 text-neutral-700 text-lg leading-relaxed"><p className="text-xl font-medium text-neutral-900 leading-relaxed">{currentBlog.excerpt}</p><p>
                            Modern recruitment demands speed, calibration, and zero data compromise. Through G A Hiresync’s autonomous platform, talent acquisition teams streamline end-to-end recruitment operations—from calibrated job descriptions to real-time background verification audits.
                        </p><div className="p-8 rounded-2xl bg-neutral-50 border border-neutral-200"><h3 className="text-xl font-bold text-neutral-900 mb-3">Key Highlights</h3><ul className="list-disc pl-5 space-y-2 text-neutral-600 text-base"><li>Autonomous candidate intelligence and 3-profile calibration matrix.</li><li>Tamper-proof compliance synchronization for Aadhaar, PAN, and credentials.</li><li>Cryptographically isolated talent vaults with zero cross-vendor data leakage.</li><li>Tenure-based milestone billing triggers with 90-day replacement guarantees.</li></ul></div></div>}{
    /* Citations & Verified Industry References (Google E-E-A-T Signal) */
  }{currentBlog.citations && currentBlog.citations.length > 0 && <div className="max-w-[1000px] mx-auto mt-12 p-6 rounded-2xl bg-neutral-50 border border-neutral-200"><div className="flex items-center gap-2 mb-3 text-neutral-900 font-bold text-sm"><Icon icon="solar:document-text-bold-duotone" className="text-accent-10 text-lg" /><span>Sources, Citations & Verified Methodologies</span></div><ul className="space-y-2">{currentBlog.citations.map((cite, cIdx) => <li key={cIdx} className="text-xs text-neutral-600 flex items-start gap-2"><span className="text-neutral-400 font-mono">[{cIdx + 1}]</span>{cite.url ? <a href={cite.url} target="_blank" rel="noopener noreferrer" className="hover:text-accent-10 hover:underline">{cite.title} — <span className="text-neutral-400">{cite.source}</span></a> : <span>{cite.title} — <span className="text-neutral-400">{cite.source}</span></span>}</li>)}</ul></div>}{
    /* Editorial Quality & Fact-Checking Disclosure */
  }<div className="max-w-[1000px] mx-auto mt-6 py-4 px-6 rounded-xl bg-blue-50/50 border border-blue-100 flex items-center gap-3 text-xs text-neutral-600"><Icon icon="solar:shield-check-bold" className="text-accent-10 text-lg shrink-0" /><span><strong>Editorial & Algorithmic Integrity:</strong> G A Hiresync content is authored by experienced staffing technologists, reviewed against EEOC/GDPR hiring compliance guidelines, and independently calibrated with live recruitment platform data.
                    </span></div>{
    /* Share Article Section */
  }<div className="max-w-[1000px] mx-auto mt-12 pt-8 border-t border-neutral-200 flex flex-col sm:flex-row items-center justify-between gap-4"><span className="text-sm font-bold text-neutral-900">Share this article:</span><div className="flex items-center gap-3"><a
    href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(currentBlog.title)}`}
    target="_blank"
    rel="noopener noreferrer"
    className="w-10 h-10 rounded-full border border-neutral-200 flex items-center justify-center text-neutral-600 hover:text-black hover:bg-neutral-50 transition-all shadow-sm"
    aria-label="Share on X"
  ><Icon icon="ri:twitter-x-line" className="text-base" /></a><a
    href="https://www.linkedin.com/sharing/share-offsite/"
    target="_blank"
    rel="noopener noreferrer"
    className="w-10 h-10 rounded-full border border-neutral-200 flex items-center justify-center text-neutral-600 hover:text-[#0A66C2] hover:bg-neutral-50 transition-all shadow-sm"
    aria-label="Share on LinkedIn"
  ><Icon icon="ri:linkedin-fill" className="text-lg" /></a><button
    onClick={() => {
      navigator.clipboard.writeText(window.location.href);
      alert("Link copied to clipboard!");
    }}
    className="px-4 py-2 rounded-full border border-neutral-200 text-xs font-bold text-neutral-700 hover:bg-neutral-50 transition-all flex items-center gap-1.5 shadow-sm"
  ><Icon icon="solar:copy-linear" className="text-base" />
                            Copy Link
                        </button></div></div></motion.article>{
    /* Related Articles Section */
  }{relatedBlogs.length > 0 && <section className="max-w-[1140px] mx-auto px-6 mt-20 pt-16 pb-16 sm:pb-24 border-t border-neutral-200"><div className="flex items-center justify-between mb-8"><div><h2 className="text-[32px] font-semibold text-neutral-900 tracking-tight">Related Articles</h2><p className="text-sm text-neutral-500 mt-1">Explore more insights from our recruitment experts.</p></div><Link to="/blog" className="text-xs font-medium text-neutral-900 hover:underline uppercase tracking-wider flex items-center gap-1">
                            View All <Icon icon="solar:alt-arrow-right-linear" /></Link></div><div className="grid grid-cols-1 md:grid-cols-3 gap-6">{relatedBlogs.map((blog) => <Link
    key={blog.id}
    to={`/blog/${blog.slug}`}
    className="group bg-white border border-neutral-200 rounded-3xl overflow-hidden hover:shadow-lg transition-all duration-300 flex flex-col"
  ><div className="aspect-[16/10] overflow-hidden bg-neutral-100"><img
    src={blog.image}
    alt={blog.title}
    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
    loading="lazy"
  /></div><div className="p-6 flex flex-col flex-1"><span className="text-xs font-bold text-accent-10 uppercase tracking-wider mb-2">{blog.category}</span><h3 className="font-bold text-neutral-900 mb-2 leading-snug group-hover:text-accent-10 transition-colors line-clamp-2">{blog.title}</h3><p className="text-xs text-neutral-500 line-clamp-2 mb-4 leading-relaxed">{blog.excerpt}</p><div className="mt-auto pt-3 border-t border-neutral-100 flex items-center justify-between text-xs text-neutral-400"><span>{blog.date}</span><span>{blog.readTime}</span></div></div></Link>)}</div></section>}{
    /* In-Article Conversion CTA */
  }<PageCTA
    badge="G A Hiresync Platform Insight"
    title="Transform your recruitment pipeline today"
    description={`See how leading recruitment agencies implement the strategies discussed in "${currentBlog.title}".`}
    primaryBtnText="Book Guided Demo"
    primaryBtnLink="/contact-us"
    secondaryBtnText="Explore Platform"
    secondaryBtnLink="/features/jobs"
  /></div>;
};
export default BlogPostPage;
