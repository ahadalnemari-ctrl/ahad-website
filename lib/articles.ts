import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { Marked } from 'marked';
import type { Lang } from './i18n';
import type { PillarId } from '@/content/pillars';

// Articles are Markdown files in /content/articles, one file per language:
//   my-article.en.md, my-article.ar.md  (same slug = translations of each other)
// Files starting with "_" are ignored. Only `published: true` files appear on the site.
export type Article = {
  slug: string;
  lang: Lang;
  title: string;
  summary: string;
  pillar: PillarId;
  pillars: PillarId[];
  date: string;
  type: string;
  projects: string[];
  references: string[];
  minutes: number;
  html: string;
  toc: { id: string; text: string }[];
  featured: boolean;
};

const DIR = path.join(process.cwd(), 'content', 'articles');

const slugify = (s: string) =>
  s.toLowerCase().trim().replace(/[^\p{L}\p{N}\s-]/gu, '').replace(/\s+/g, '-').slice(0, 80);

function load(): Article[] {
  if (!fs.existsSync(DIR)) return [];
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith('.md') && !f.startsWith('_'))
    .map((f) => {
      const { data, content } = matter(fs.readFileSync(path.join(DIR, f), 'utf8'));
      if (!data.published) return null;
      const m = f.match(/^(.+)\.(en|ar)\.md$/);
      if (!m) return null;
      const toc: { id: string; text: string }[] = [];
      const md = new Marked();
      md.use({
        renderer: {
          heading({ tokens, depth }) {
            const text = this.parser.parseInline(tokens);
            if (depth === 2) {
              const id = slugify(text.replace(/<[^>]+>/g, '')) || `s${toc.length + 1}`;
              toc.push({ id, text: text.replace(/<[^>]+>/g, '') });
              return `<h2 id="${id}">${text}</h2>`;
            }
            return `<h${depth}>${text}</h${depth}>`;
          },
        },
      });
      const html = md.parse(content) as string;
      const words = content.split(/\s+/).filter(Boolean).length;
      return {
        slug: m[1],
        lang: m[2] as Lang,
        title: String(data.title ?? m[1]),
        summary: String(data.summary ?? ''),
        pillar: data.pillar as PillarId,
        pillars: (data.pillars ?? []) as PillarId[],
        date: data.date instanceof Date ? data.date.toISOString().slice(0, 10) : String(data.date ?? ''),
        type: String(data.type ?? ''),
        projects: (data.projects ?? []) as string[],
        references: (data.references ?? []) as string[],
        minutes: Math.max(1, Math.round(words / 200)),
        html,
        toc,
        featured: Boolean(data.featured),
      } satisfies Article;
    })
    .filter((a): a is Article => a !== null)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

const all = load();
export const articles = (lang: Lang) => all.filter((a) => a.lang === lang);
export const article = (lang: Lang, slug: string) => all.find((a) => a.lang === lang && a.slug === slug);
export const hasTranslation = (lang: Lang, slug: string) => all.some((a) => a.lang !== lang && a.slug === slug);
export const allArticles = () => all;
