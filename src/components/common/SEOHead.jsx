import { Helmet } from "react-helmet-async";
const SITE_URL = "https://gahiresync.com";
const DEFAULT_OG_IMAGE = "https://gahiresync.com/og-preview.png";
export const SEOHead = ({
  title,
  description,
  canonicalPath,
  keywords,
  ogType = "website",
  ogImage = DEFAULT_OG_IMAGE,
  author,
  publishedTime,
  modifiedTime,
  jsonLd
}) => {
  const canonicalUrl = canonicalPath ? `${SITE_URL}${canonicalPath.startsWith("/") ? canonicalPath : `/${canonicalPath}`}` : typeof window !== "undefined" ? window.location.href : SITE_URL;
  return <Helmet>{
    /* Primary Page Identity */
  }<title>{title}</title><meta name="description" content={description} />{keywords && <meta name="keywords" content={keywords} />}<link rel="canonical" href={canonicalUrl} />{
    /* Crawl Control & Standards */
  }<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />{
    /* Open Graph / Facebook */
  }<meta property="og:type" content={ogType} /><meta property="og:site_name" content="G A Hiresync" /><meta property="og:title" content={title} /><meta property="og:description" content={description} /><meta property="og:url" content={canonicalUrl} /><meta property="og:image" content={ogImage} /><meta property="og:image:width" content="1200" /><meta property="og:image:height" content="630" /><meta property="og:image:alt" content={title} />{
    /* Article Specific Open Graph */
  }{ogType === "article" && publishedTime && <meta property="article:published_time" content={publishedTime} />}{ogType === "article" && modifiedTime && <meta property="article:modified_time" content={modifiedTime} />}{ogType === "article" && author && <meta property="article:author" content={author} />}{
    /* Twitter Cards */
  }<meta name="twitter:card" content="summary_large_image" /><meta name="twitter:title" content={title} /><meta name="twitter:description" content={description} /><meta name="twitter:image" content={ogImage} /><meta name="twitter:site" content="@gahiresync" /><meta name="twitter:creator" content="@gahiresync" />{
    /* Schema.org JSON-LD */
  }{jsonLd && <script type="application/ld+json">{JSON.stringify(Array.isArray(jsonLd) ? jsonLd : [jsonLd])}</script>}</Helmet>;
};
export default SEOHead;
