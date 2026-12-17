import type { Project } from '@/content/projects';
import type { Lang } from '@/lib/i18n';

/** Project cover: a photograph (WebP, responsive, fixed 16:9 box so nothing shifts)
 *  or the official logo centred on warm ivory. Logos are never filtered. */
export function Cover({ p, lang, sizes, className = '' }: { p: Project; lang: Lang; sizes: string; className?: string }) {
  if (p.cover) {
    const c = p.cover;
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={`${c.src}-1600.webp`}
        srcSet={`${c.src}-800.webp 800w, ${c.src}-1600.webp ${Math.min(1600, c.width)}w`}
        sizes={sizes}
        width={c.width}
        height={c.height}
        alt={c.alt[lang]}
        loading="lazy"
        decoding="async"
        className={`aspect-[16/9] w-full object-cover ${className}`}
        style={{ objectPosition: c.position ?? 'center' }}
      />
    );
  }
  if (p.visual) {
    return (
      <span className={`flex aspect-[16/9] w-full items-center justify-center bg-ivory p-10 ${className}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={p.visual} alt={p.name[lang]} loading="lazy" className="max-h-[120px] w-auto max-w-[70%] object-contain" />
      </span>
    );
  }
  return null;
}
