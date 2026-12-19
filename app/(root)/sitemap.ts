import type { MetadataRoute } from 'next';
import { profile } from '@/content/profile';
import { visibleProjects as projects } from '@/content/projects';
import { caseStudies } from '@/content/consulting';
import { allArticles } from '@/lib/articles';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = profile.siteUrl;
  const pages = ['', 'about/', 'work/', 'blog/', 'connect/', 'privacy/', ...projects.map((p) => `work/${p.slug}/`), ...caseStudies.map((c) => `work/management-consulting/${c.slug}/`)];
  const out: MetadataRoute.Sitemap = [];
  for (const p of pages) {
    out.push({ url: `${base}/en/${p}`, alternates: { languages: { en: `${base}/en/${p}`, ar: `${base}/ar/${p}` } } });
    out.push({ url: `${base}/ar/${p}`, alternates: { languages: { en: `${base}/en/${p}`, ar: `${base}/ar/${p}` } } });
  }
  for (const a of allArticles()) out.push({ url: `${base}/${a.lang}/blog/${a.slug}/`, lastModified: a.date || undefined });
  return out;
}
