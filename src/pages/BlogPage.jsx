import { useState, useMemo, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Icon } from "@iconify/react";
import { SEOHead } from "../components/common/SEOHead";
import { PageCTA } from "../components/common/PageCTA";
import { BLOG_POSTS } from "../data/blogData";
const CATEGORIES = ["All", "Recruitment", "AI Technology", "HR Best Practices", "Company News"];
const POSTS_PER_PAGE = 6;
const BlogPage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const allBlogsRef = useRef(null);
  const filteredBlogs = useMemo(() => {
    return BLOG_POSTS.filter((blog) => {
      const matchesCategory = activeCategory === "All" || blog.category === activeCategory;
      const matchesSearch = searchQuery.trim() === "" || blog.title.toLowerCase().includes(searchQuery.toLowerCase()) || blog.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) || blog.tags && blog.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);
  useEffect(() => {
    setCurrentPage(1);
  }, [activeCategory, searchQuery]);
  const totalPages = Math.ceil(filteredBlogs.length / POSTS_PER_PAGE) || 1;
  const paginatedBlogs = useMemo(() => {
    const startIndex = (currentPage - 1) * POSTS_PER_PAGE;
    return filteredBlogs.slice(startIndex, startIndex + POSTS_PER_PAGE);
  }, [filteredBlogs, currentPage]);
  const handlePageChange = (newPage) => {
    if (newPage < 1 || newPage > totalPages) return;
    setCurrentPage(newPage);
    allBlogsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  const recentBlog = BLOG_POSTS[0];
  const popularMain = BLOG_POSTS[1];
  const popularSide1 = BLOG_POSTS[2];
  const popularSide2 = BLOG_POSTS[3];
  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.1, duration: 0.6, ease: "easeOut" }
    })
  };
  return <div className="min-h-screen pt-24 sm:pt-32 pb-16 sm:pb-20 relative z-10 font-outfit max-w-[1240px] mx-auto px-4 sm:px-6"><SEOHead
    title="Recruitment & Talent AI Insights | G A Hiresync Blog"
    description="Explore research-backed strategies on autonomous sourcing, calibrated resume screening, BGV compliance, and agency milestone payout economics."
    canonicalPath="/blog"
    keywords="recruitment AI blog, staffing technology insights, candidate screening calibration, BGV compliance audit, vendor payout economics"
    jsonLd={{
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "name": "Recruitment & Talent AI Insights",
      "description": "Expert perspectives on recruitment operations, ethical AI screening, talent vaults, and tenure billing economics.",
      "url": "https://gahiresync.com/blog"
    }}
  />{
    /* Header Section (from Figma) */
  }<motion.div
    custom={0}
    initial="hidden"
    animate="visible"
    variants={fadeUp}
    className="text-center max-w-3xl mx-auto mb-16"
  ><div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-neutral-200/80 bg-white/90 text-xs font-semibold text-neutral-800 mb-6 backdrop-blur-sm shadow-sm"><Icon icon="solar:document-text-bold-duotone" className="text-sm text-neutral-900" />
                    Resources & Insights
                </div><h1 className="text-[36px] lg:text-[36px] font-bold tracking-tight text-neutral-900 mb-6">
                    G A Hiresync <span className="bg-accent-10 text-white px-2.5 py-0.5 rounded-lg inline-block">Blogs</span></h1><p className="text-base md:text-lg text-neutral-600 mb-8 max-w-2xl mx-auto leading-relaxed">
                    Access industry insights, thought leadership, and hiring best practices. Our blog is your resource for staying informed in a competitive talent landscape.
                </p>{
    /* Search Bar */
  }<div className="relative max-w-lg mx-auto"><div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-neutral-400"><Icon icon="solar:magnifer-linear" className="text-xl" /></div><input
    type="text"
    placeholder="Search for the blog.."
    value={searchQuery}
    onChange={(e) => setSearchQuery(e.target.value)}
    className="w-full pl-12 pr-28 py-4 rounded-full border border-neutral-200 bg-white/80 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-neutral-900/10 focus:border-neutral-900 transition-all text-neutral-800 text-sm shadow-sm"
  /><button
    type="button"
    onClick={() => {
      const section = document.querySelector("main section, .grid");
      section?.scrollIntoView({ behavior: "smooth", block: "start" });
    }}
    className="absolute inset-y-2 right-2 px-6 bg-neutral-900 text-white text-xs font-bold uppercase tracking-wider rounded-full hover:bg-neutral-800 transition-colors shadow-md shadow-neutral-900/10 cursor-pointer"
  >
                        Search
                    </button></div></motion.div>{
    /* Recent Blog Section (Figma Hero Blog) */
  }{searchQuery === "" && activeCategory === "All" && <motion.section custom={1} initial="hidden" animate="visible" variants={fadeUp} className="mb-20"><div className="flex items-center justify-between mb-6"><h2 className="text-[36px] font-bold text-neutral-900 flex items-center gap-2 tracking-tight"><Icon icon="solar:star-fall-bold-duotone" className="text-amber-500 text-xl" />
                            Recent Blog
                        </h2>{recentBlog.badge && <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-50 text-amber-700 border border-amber-200 flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />{recentBlog.badge}</span>}</div><Link
    to={`/blog/${recentBlog.slug}`}
    className="group flex flex-col justify-end relative w-full min-h-[340px] sm:min-h-[380px] md:aspect-[21/9] rounded-[24px] sm:rounded-[32px] overflow-hidden shadow-xl shadow-neutral-900/5 border border-neutral-200/80 bg-neutral-900"
  ><img
    src={recentBlog.image}
    alt={recentBlog.title}
    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-85"
    {...{ fetchpriority: "high" }}
  /><div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/60 to-transparent" /><div className="relative z-10 p-5 sm:p-8 md:p-12"><div className="flex flex-wrap items-center gap-2 mb-4"><span className="px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-white text-xs font-semibold border border-white/20">{recentBlog.category}</span>{recentBlog.tags?.map((tag, idx) => <span key={idx} className="px-2.5 py-0.5 bg-black/40 backdrop-blur-md rounded-full text-neutral-200 text-[11px] border border-white/10 hidden sm:inline-block">{tag}</span>)}</div><h3 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-4 leading-tight group-hover:text-blue-300 transition-colors duration-300 max-w-4xl">{recentBlog.title}</h3><p className="text-neutral-300 mb-6 max-w-3xl line-clamp-2 md:line-clamp-none text-sm md:text-base leading-relaxed">{recentBlog.excerpt}</p><div className="flex flex-wrap items-center gap-6 text-xs text-neutral-300 font-medium"><div className="flex flex-col"><span className="text-[10px] uppercase text-neutral-400">Published on</span><span className="text-neutral-100 font-semibold flex items-center gap-1.5"><Icon icon="solar:calendar-linear" /> {recentBlog.date}</span></div><div className="h-6 w-px bg-white/20 hidden sm:block" /><div className="flex flex-col"><span className="text-[10px] uppercase text-neutral-400">Read Time</span><span className="text-neutral-100 font-semibold flex items-center gap-1.5"><Icon icon="solar:clock-circle-linear" /> {recentBlog.readTime}</span></div></div></div></Link></motion.section>}{
    /* Popular Blogs Section (from Figma) */
  }{searchQuery === "" && activeCategory === "All" && <motion.section custom={2} initial="hidden" animate="visible" variants={fadeUp} className="mb-20"><h2 className="text-[36px] font-bold text-neutral-900 mb-6 flex items-center gap-2 tracking-tight"><Icon icon="solar:fire-bold-duotone" className="text-orange-500 text-xl" />
                        Popular Blogs
                    </h2><div className="grid grid-cols-1 lg:grid-cols-2 gap-6">{
    /* Left Featured Card */
  }<Link
    to={`/blog/${popularMain.slug}`}
    className="group relative w-full min-h-[360px] sm:min-h-[440px] rounded-[24px] sm:rounded-[32px] overflow-hidden shadow-lg border border-neutral-200/70 flex flex-col justify-end bg-neutral-900"
  ><img
    src={popularMain.image}
    alt={popularMain.title}
    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-85"
    loading="lazy"
  /><div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/50 to-transparent" /><div className="relative z-10 p-6 sm:p-8 md:p-10"><span className="px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-white text-xs font-semibold border border-white/20 mb-3 inline-block">{popularMain.category}</span><h3 className="text-2xl md:text-3xl font-bold text-white mb-3 leading-tight group-hover:text-blue-300 transition-colors">{popularMain.title}</h3><p className="text-neutral-300 text-sm line-clamp-2 mb-4 leading-relaxed">{popularMain.excerpt}</p><div className="flex items-center gap-4 text-xs text-neutral-300 font-medium"><span>{popularMain.date}</span><span>•</span><span>{popularMain.readTime}</span></div></div></Link>{
    /* Right Stack Cards */
  }<div className="flex flex-col gap-6">{[popularSide1, popularSide2].map((blog) => <Link
    key={blog.id}
    to={`/blog/${blog.slug}`}
    className="group relative w-full flex-1 min-h-[200px] rounded-[32px] overflow-hidden shadow-lg border border-neutral-200/70 block bg-neutral-900"
  ><img
    src={blog.image}
    alt={blog.title}
    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80"
    loading="lazy"
  /><div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/60 to-neutral-950/20" /><div className="absolute bottom-0 left-0 p-6 md:p-8"><span className="px-3 py-0.5 bg-white/20 backdrop-blur-md rounded-full text-white text-xs font-semibold border border-white/20 mb-2 inline-block">{blog.category}</span><h3 className="text-xl font-bold text-white mb-2 leading-snug group-hover:text-blue-300 transition-colors line-clamp-2">{blog.title}</h3><div className="flex items-center gap-4 text-xs text-neutral-300 font-medium"><span>{blog.date}</span><span>•</span><span>{blog.readTime}</span></div></div></Link>)}</div></div></motion.section>}{
    /* All Blogs Section */
  }<motion.section ref={allBlogsRef} custom={3} initial="hidden" animate="visible" variants={fadeUp} className="mb-20"><div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 border-b border-neutral-200/80 pb-6"><h2 className="text-[36px] font-bold text-neutral-900 flex items-center gap-2 tracking-tight"><Icon icon="solar:documents-minimalistic-bold-duotone" className="text-blue-600 text-xl" />
                        All Blogs
                        <span className="text-xs px-2.5 py-0.5 rounded-full bg-neutral-100 text-neutral-600 font-bold ml-1">{filteredBlogs.length}</span></h2>{
    /* Categories Filter (from Figma tabs) */
  }<div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide snap-x">{CATEGORIES.map((category) => <button
    key={category}
    onClick={() => setActiveCategory(category)}
    className={`
                                    whitespace-nowrap px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all snap-start
                                    ${activeCategory === category ? "bg-neutral-900 text-white shadow-md" : "bg-white border border-neutral-200 text-neutral-600 hover:bg-neutral-50"}
                                `}
  >{category}</button>)}</div></div>{
    /* Grid */
  }{filteredBlogs.length === 0 ? <div className="text-center py-20 bg-neutral-50 rounded-3xl border border-dashed border-neutral-200"><Icon icon="solar:magnifer-broken" className="text-4xl text-neutral-400 mx-auto mb-3" /><h3 className="text-lg font-bold text-neutral-800 mb-1">No blogs found</h3><p className="text-sm text-neutral-500">Try adjusting your search query or selected category.</p></div> : <><div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">{paginatedBlogs.map((blog) => <Link
    key={blog.id}
    to={`/blog/${blog.slug}`}
    className="group bg-white border border-neutral-200 rounded-[28px] overflow-hidden shadow-sm hover:shadow-xl hover:border-neutral-300 transition-all duration-300 flex flex-col"
  ><div className="relative aspect-[16/10] overflow-hidden bg-neutral-100"><img
    src={blog.image}
    alt={blog.title}
    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
    loading="lazy"
  /><div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-neutral-900 border border-white/60 shadow-sm">{blog.category}</div></div><div className="p-6 flex flex-col flex-1"><h3 className="text-lg font-bold text-neutral-900 mb-2.5 line-clamp-2 leading-snug group-hover:text-blue-600 transition-colors">{blog.title}</h3><p className="text-sm text-neutral-500 mb-6 line-clamp-3 leading-relaxed">{blog.excerpt}</p><div className="mt-auto pt-4 border-t border-neutral-100 flex items-center justify-between text-xs text-neutral-500 font-medium"><span>{blog.date}</span><span>{blog.readTime}</span></div></div></Link>)}</div>{
    /* Pagination Bar */
  }{totalPages > 1 && <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-neutral-200/80"><div className="text-sm text-neutral-500 font-medium">
                                    Showing <span className="font-bold text-neutral-800">{(currentPage - 1) * POSTS_PER_PAGE + 1}</span> to <span className="font-bold text-neutral-800">{Math.min(currentPage * POSTS_PER_PAGE, filteredBlogs.length)}</span> of <span className="font-bold text-neutral-800">{filteredBlogs.length}</span> articles
                                </div><div className="flex items-center gap-2">{
    /* Previous Button */
  }<button
    onClick={() => handlePageChange(currentPage - 1)}
    disabled={currentPage === 1}
    className="px-4 py-2 rounded-full border border-neutral-200 bg-white text-xs font-bold text-neutral-700 flex items-center gap-1.5 hover:bg-neutral-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors shadow-2xs"
    aria-label="Previous page"
  ><Icon icon="solar:alt-arrow-left-linear" className="text-base" />
                                        Previous
                                    </button>{
    /* Page Number Buttons */
  }<div className="flex items-center gap-1.5">{Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => <button
    key={pageNum}
    onClick={() => handlePageChange(pageNum)}
    className={`w-9 h-9 rounded-full text-xs font-bold transition-all flex items-center justify-center ${currentPage === pageNum ? "bg-neutral-900 text-white shadow-md shadow-neutral-900/10" : "bg-white border border-neutral-200 text-neutral-600 hover:bg-neutral-100"}`}
    aria-label={`Page ${pageNum}`}
    aria-current={currentPage === pageNum ? "page" : void 0}
  >{pageNum}</button>)}</div>{
    /* Next Button */
  }<button
    onClick={() => handlePageChange(currentPage + 1)}
    disabled={currentPage === totalPages}
    className="px-4 py-2 rounded-full border border-neutral-200 bg-white text-xs font-bold text-neutral-700 flex items-center gap-1.5 hover:bg-neutral-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors shadow-2xs"
    aria-label="Next page"
  >
                                        Next
                                        <Icon icon="solar:alt-arrow-right-linear" className="text-base" /></button></div></div>}</>}</motion.section>{
    /* Strategic Blog Conversion CTA */
  }<PageCTA
    badge="Research & Engineering Briefing"
    title="Put recruitment intelligence to work for your team"
    description="Experience autonomous resume parsing, real-time BGV compliance, and tenure milestone billing built for scale."
    primaryBtnText="Book Guided Demo"
    primaryBtnLink="/contact-us"
    secondaryBtnText="Start Free Trial"
    secondaryBtnLink="/signup"
  /></div>;
};
export default BlogPage;
