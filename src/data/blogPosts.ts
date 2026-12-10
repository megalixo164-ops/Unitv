import rawPosts from './blogPosts.json';

export type BlogPostStatus = 'published' | 'draft';

export interface BlogInlineLink {
  label: string;
  href: string;
}

export interface BlogSubsection {
  heading: string;
  paragraphs: string[];
}

export interface BlogSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  subsections?: BlogSubsection[];
  note?: string;
  ctaLabel?: string;
  links?: BlogInlineLink[];
}

export interface BlogFaqEntry {
  question: string;
  answer: string;
}

export interface BlogPost {
  slug: string;
  status: BlogPostStatus;
  noindex: boolean;
  redirectTo: string | null;
  title: string;
  seoTitle: string;
  metaDescription: string;
  excerpt: string;
  category: string;
  publishedAt: string;
  updatedAt: string | null;
  readingTimeMinutes: number;
  coverImageWebp480: string;
  coverImageWebp960: string;
  coverImageJpg: string;
  coverImageWidth?: number;
  coverImageHeight?: number;
  coverImageAlt: string;
  intro: string;
  sections: BlogSection[];
  faqSchema?: BlogFaqEntry[];
  relatedSlugs: string[];
}

const ALL_POSTS: BlogPost[] = rawPosts as BlogPost[];

export function getAllBlogPosts(): BlogPost[] {
  return ALL_POSTS;
}

export function getPublishedBlogPosts(): BlogPost[] {
  return ALL_POSTS.filter(
    (post) => post.status === 'published' && !post.redirectTo
  ).sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return ALL_POSTS.find(
    (post) => post.slug === slug && post.status === 'published'
  );
}

export function getRelatedBlogPosts(post: BlogPost, limit = 3): BlogPost[] {
  const published = getPublishedBlogPosts().filter((p) => p.slug !== post.slug);
  const preferred = post.relatedSlugs
    .map((slug) => published.find((p) => p.slug === slug))
    .filter((item): item is BlogPost => Boolean(item));

  if (preferred.length >= limit) {
    return preferred.slice(0, limit);
  }

  const remaining = published.filter(
    (item) => !preferred.some((p) => p.slug === item.slug)
  );
  return [...preferred, ...remaining].slice(0, limit);
}

export function formatBlogDatePtBr(isoDate: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate.trim());
  if (!match) return isoDate;
  const year = Number(match[1]);
  const month = Number(match[2]) - 1;
  const day = Number(match[3]);
  const date = new Date(Date.UTC(year, month, day));
  return new Intl.DateTimeFormat('pt-BR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}
