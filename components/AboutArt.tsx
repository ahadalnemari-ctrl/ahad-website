// Custom geometric glyphs for the About page. Decorative: always aria-hidden.
import type { Experience } from '@/content/about';

const S = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };

export function ExperienceGlyph({ id, className = '' }: { id: Experience['id']; className?: string }) {
  const g = {
    // A single point and the circle of care around it.
    medicine: (
      <>
        <circle cx="32" cy="32" r="20" {...S} />
        <circle cx="32" cy="32" r="4" fill="currentColor" />
        <path d="M32 12v8M32 44v8M12 32h8M44 32h8" {...S} />
      </>
    ),
    // One node seen as part of a wider network.
    policy: (
      <>
        <circle cx="32" cy="32" r="4" fill="currentColor" />
        {[0, 60, 120, 180, 240, 300].map((a) => {
          const r = (a * Math.PI) / 180;
          const x = 32 + 20 * Math.cos(r), y = 32 + 20 * Math.sin(r);
          return <g key={a}><path d={`M32 32L${x} ${y}`} {...S} /><circle cx={x} cy={y} r="3" {...S} /></g>;
        })}
        <circle cx="32" cy="32" r="20" {...S} strokeDasharray="2 4" />
      </>
    ),
    // A form in the middle of changing into another.
    consulting: (
      <>
        <rect x="12" y="18" width="26" height="26" {...S} />
        <circle cx="38" cy="32" r="14" {...S} />
        <path d="M30 20l6 -6M36 14h-5M36 14v5" {...S} />
      </>
    ),
    // An idea (dashed) becoming something solid.
    initiatives: (
      <>
        <circle cx="20" cy="32" r="9" {...S} strokeDasharray="3 3" />
        <path d="M31 32h8M36 28l4 4-4 4" {...S} />
        <rect x="42" y="23" width="14" height="18" fill="currentColor" />
      </>
    ),
    // A globe.
    global: (
      <>
        <circle cx="32" cy="32" r="20" {...S} />
        <ellipse cx="32" cy="32" rx="9" ry="20" {...S} />
        <path d="M12 32h40M15 22h34M15 42h34" {...S} />
      </>
    ),
  }[id];
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={className}>
      {g}
    </svg>
  );
}

// One refined line icon per Areas of Work group.
export function GroupIcon({ id, className = '' }: { id: 'innovation' | 'people' | 'communication'; className?: string }) {
  const icons = {
    // A spark of an idea inside a precise frame
    innovation: (
      <>
        <rect x="6" y="6" width="36" height="36" {...S} />
        <path d="M24 13v6M24 29v6M13 24h6M29 24h6M16.5 16.5l4 4M27.5 27.5l4 4M31.5 16.5l-4 4M20.5 27.5l-4 4" {...S} />
        <circle cx="24" cy="24" r="2.5" fill="currentColor" />
      </>
    ),
    // Two people, one moving forward
    people: (
      <>
        <circle cx="16" cy="15" r="5" {...S} />
        <path d="M7 38v-6a9 9 0 0 1 18 0v6" {...S} />
        <circle cx="32" cy="15" r="5" {...S} />
        <path d="M29 26.5a9 9 0 0 1 12 8.5v3" {...S} />
        <path d="M36 6l5 4-5 4" {...S} />
      </>
    ),
    // A voice reaching outward
    communication: (
      <>
        <path d="M8 18h8l12-8v28l-12-8H8z" {...S} />
        <path d="M34 18a8 8 0 0 1 0 12M38 13a15 15 0 0 1 0 22" {...S} />
      </>
    ),
  };
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className={className}>
      {icons[id]}
    </svg>
  );
}
