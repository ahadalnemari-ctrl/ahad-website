import type { Project } from '@/content/projects';
import type { Lang } from '@/lib/i18n';

/** Project cover: a photograph (WebP, responsive, fixed 16:9 box so nothing shifts)
 *  or the official logo centred on warm ivory. Logos are never filtered. */
export function Cover({ p, lang, sizes, className = '', aspect = 'aspect-[16/9]' }: { p: Project; lang: Lang; sizes: string; className?: string; aspect?: string }) {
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
        className={`${aspect} w-full object-cover ${className}`}
        style={{ objectPosition: c.position ?? 'center' }}
      />
    );
  }
  if (p.visual) {
    return (
      <span className={`flex ${aspect} w-full items-center justify-center bg-[#F1EFE9] p-6 ${className}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={p.visual} alt={p.name[lang]} loading="lazy" className="h-full max-h-[110px] w-full max-w-[85%] object-contain" />
      </span>
    );
  }
  return null;
}
