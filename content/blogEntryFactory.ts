import type { BlogPost, PageRecord } from "./pages";

export interface BlogEntryConfig {
  slug: string;
  title: string;
  seoTitle?: string;
  category: string;
  description: string;
  published: string;
  formattedDate: string;
  readTime: string;
  image: string;
  imageAlt: string;
  visualLabel: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  tags: string[];
  toc: [string, string][];
  bodyHtml: string;
  ctaTitle?: string;
  ctaCopy?: string;
  ctaButton?: string;
}

const siteUrl = "https://sarsglobal.io";

export function createBlogEntry(config: BlogEntryConfig): { blog: BlogPost; page: PageRecord } {
  const route = `/insights/${config.slug}`;
  const canonical = `${siteUrl}${route}/`;
  const absoluteImage = config.image.startsWith("http") ? config.image : `${siteUrl}${config.image}`;
  const finalTitle = config.seoTitle || `${config.title} | SARS Global`;

  const blog: BlogPost = {
    slug: config.slug,
    route,
    title: config.title,
    category: config.category,
    description: config.description,
    published: config.published,
    readTime: config.readTime,
    image: config.image,
    visualLabel: config.visualLabel,
  };

  const structuredDataJson = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: config.title,
    description: config.description,
    image: absoluteImage,
    datePublished: config.published,
    dateModified: config.published,
    keywords: [config.primaryKeyword, ...config.secondaryKeywords].join(", "),
    author: {
      "@type": "Organization",
      name: "SARS Global",
    },
    publisher: {
      "@type": "Organization",
      name: "SARS Global",
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/assets/img/sars-new-logo.png`,
      },
    },
    mainEntityOfPage: canonical,
  });

  const breadcrumbsStructuredDataJson = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${siteUrl}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Insights",
        item: `${siteUrl}/insights/`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: config.title,
        item: canonical,
      },
    ],
  });

  const tocHtml = config.toc
    .map(([id, label]) => `<a href="#${id}">${label}</a>`)
    .join("\n                  ");

  const tagsHtml = config.tags
    .map((tag) => `<span>${tag}</span>`)
    .join("\n                  ");

  const mainHtml = `<article class="sars-post">
        <header class="sars-page-hero sars-post-hero sars-grid-bg" data-nav-theme="light">
          <div class="sars-container sars-post-hero__inner">
            <a class="sars-post__back" href="/insights/">Insights</a>
            <p class="sars-kicker">${config.category}</p>
            <h1 class="sars-display">${config.title}</h1>
            <p class="sars-copy-lg">${config.description}</p>
            <div class="sars-post-meta" aria-label="Article metadata">
              <span>SARS Global Team</span>
              <span>${config.formattedDate}</span>
              <span>${config.readTime}</span>
              <span>${config.category}</span>
            </div>
          </div>
        </header>
        <section class="sars-section sars-post-section" data-nav-theme="light">
          <div class="sars-container sars-post-layout">
            <aside class="sars-post-sidebar" aria-label="Article summary">
              <div class="sars-post-sidebar__card">
                <p class="sars-eyebrow">In this article</p>
                <nav>
                  ${tocHtml}
                </nav>
                <div class="sars-post-tags" aria-label="Tags">
                  ${tagsHtml}
                </div>
              </div>
            </aside>
            <div class="sars-post-body">
              <figure class="sars-post-featured-figure" style="margin-bottom: 2rem; border-radius: 12px; overflow: hidden;">
                <img src="${config.image}" alt="${config.imageAlt}" style="width: 100%; height: auto; display: block; border-radius: 12px;" loading="eager" />
              </figure>
              ${config.bodyHtml}
              <div class="sars-post-cta">
                <p class="sars-kicker">Strategic Growth Advisory</p>
                <h2>${config.ctaTitle || "Ready to scale your business with SARS Global?"}</h2>
                <p>${config.ctaCopy || "SARS Global pairs technical engineering mastery, AI automation, and omnichannel BPO services to help ambitious enterprises achieve exceptional scale."}</p>
                <a class="sars-button sars-button--dark" href="/contact/" data-magnetic>${config.ctaButton || "Schedule a Consultation"}</a>
              </div>
            </div>
          </div>
        </section>
      </article>`;

  const page: PageRecord = {
    route,
    title: finalTitle,
    description: config.description,
    canonical,
    robots: "index, follow, max-image-preview:large",
    ogTitle: finalTitle,
    ogDescription: config.description,
    ogImage: absoluteImage,
    twitterTitle: finalTitle,
    twitterDescription: config.description,
    twitterImage: absoluteImage,
    bodyClass: "",
    mainHtml,
    structuredData: [structuredDataJson, breadcrumbsStructuredDataJson],
    blog,
  };

  return { blog, page };
}
