import { SITE } from "@/constants/site";
import { SOCIALS } from "@/constants/socials";

export type SeoType = "website" | "article";

export interface SeoProps {
  title?: string;
  description?: string;
  image?: string;
  type?: SeoType;
  publishedDate?: Date;
  updatedDate?: Date;
  author?: string;
  tags?: string[];
  noindex?: boolean;
  jsonLd?: Record<string, unknown>[];
}

const absolute = (path: string) => new URL(path, SITE.url).href;

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE.name,
    url: SITE.url,
    description: SITE.description,
  };
}

export function personSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: SITE.author,
    url: SITE.url,
    sameAs: SOCIALS.map((social) => social.link),
  };
}

export function blogPostingSchema(input: {
  title: string;
  description: string;
  path: string;
  imagePath: string;
  publishedDate: Date;
  updatedDate?: Date;
  author: string;
}) {
  const url = absolute(input.path);

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: input.title,
    description: input.description,
    url,
    image: absolute(input.imagePath),
    datePublished: input.publishedDate.toISOString(),
    dateModified: (input.updatedDate ?? input.publishedDate).toISOString(),
    author: {
      "@type": "Person",
      name: input.author,
      url: SITE.url,
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absolute(item.path),
    })),
  };
}
