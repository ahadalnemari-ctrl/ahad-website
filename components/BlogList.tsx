'use client';
import Link from 'next/link';
import { useState } from 'react';
import { pillars, pillarById, type PillarId } from '@/content/pillars';
import { num, ui, type Lang } from '@/lib/i18n';

export type ArticleCard = { slug: string; title: string; summary: string; pillar: PillarId; pillars: PillarId[]; date: string; minutes: number; featured: boolean };

export default function BlogList({ items, lang }: { items: ArticleCard[]; lang: Lang }) {
  const [f, setF] = useState<PillarId | null>(null);
  const [q, setQ] = useState('');
  const query = q.trim().toLowerCase();
  const shown = items.filter(
    (a) => (!f || a.pillar === f || a.pillars.includes(f)) && (!query || (a.title + ' ' + a.summary).toLowerCase().includes(query)),
  );
  const feat = shown.find((a) => a.featured) ?? shown[0];
  const rest = shown.filter((a) => a !== feat);
  return (
    <>
      <div className="mt-8 flex flex-wrap items-end justify-between gap-5">
        <div role="group" aria-label={ui.filterPillar[lang]} className="flex flex-[999_1_560px] flex-wrap gap-1.5">
          {[null, ...pillars.map((p) => p.id)].map((id, i) => {
            const on = f === id;
            return (
              <button key={String(id)} type="button" aria-pressed={on} onClick={() => setF(id)}
                className={`min-h-10 border px-3.5 text-[13px] font-medium transition-colors ${on ? 'border-navy bg-navy text-ivory' : 'border-stone text-navy hover:border-navy'}`}>
                {id ? `${num(i, lang)} ${pillarById(id).short[lang]}` : ui.all[lang]}
              </button>
            );
          })}
        </div>
        <div className="min-w-[240px] flex-[0_1_320px]">
          <label htmlFor="q" className="block text-[13px] font-semibold text-navy">{ui.search[lang]}</label>
          <input id="q" type="search" value={q} onChange={(e) => setQ(e.target.value)}
            className="mt-1.5 min-h-12 w-full border border-stone bg-ivory px-3.5 text-[15px]" />
        </div>
      </div>
      {shown.length === 0 ? (
        <p className="mt-10 border border-dashed border-stone p-10 text-center text-body">{ui.noMatch[lang]}</p>
      ) : (
        <div className="mt-10 flex flex-wrap items-start gap-8">
          {feat && (
            <Link href={`/${lang}/blog/${feat.slug}/`} className="relative flex min-h-[360px] min-w-0 flex-[1_1_360px] flex-col justify-between gap-8 overflow-hidden bg-navy p-8 text-ivory no-underline">
              <span className="eyebrow !text-[#C9D3D4]">{pillarById(feat.pillar).short[lang]}</span>
              <span className="display text-[34px] md:text-[40px]" style={{ lineHeight: 1.15 }}>{feat.title}</span>
              <span className="text-[13px] text-[#C9D3D4]">{feat.date} · {feat.minutes} {ui.minRead[lang]}</span>
            </Link>
          )}
          <ul className="grid min-w-0 flex-[999_1_480px] grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-x-7">
            {rest.map((a) => (
              <li key={a.slug} className="border-t border-stone py-5">
                <Link href={`/${lang}/blog/${a.slug}/`} className="group flex flex-col gap-1.5 text-charcoal no-underline">
                  <span className="text-[12px] font-bold text-slate-deep">{pillarById(a.pillar).short[lang]}</span>
                  <span className="display text-[22px] text-navy group-hover:underline" style={{ lineHeight: 1.3 }}>{a.title}</span>
                  <span className="text-[12px] text-slate-deep">{a.date} · {a.minutes} {ui.minRead[lang]}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}
