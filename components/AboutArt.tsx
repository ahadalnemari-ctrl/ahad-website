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

// Minimal 24px line icons for the Areas of Work grid, in the same order as `areasOfWork`.
export function AreaIcon({ i, className = '' }: { i: number; className?: string }) {
  const icons = [
    // AI in Healthcare: a medical cross inside a circuit
    <><rect x="4" y="4" width="16" height="16" rx="1" {...S} /><path d="M12 8v8M8 12h8" {...S} /><path d="M2 8h2M2 16h2M20 8h2M20 16h2M8 2v2M16 2v2M8 20v2M16 20v2" {...S} /></>,
    // Innovation: a bulb
    <><path d="M9 17h6M10 20h4" {...S} /><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V17h5v-1.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z" {...S} /></>,
    // Change: two turning arrows
    <><path d="M4 12a8 8 0 0 1 13.7-5.6L20 8" {...S} /><path d="M20 4v4h-4" {...S} /><path d="M20 12a8 8 0 0 1-13.7 5.6L4 16" {...S} /><path d="M4 20v-4h4" {...S} /></>,
    // Behavioral science: a decision point
    <><circle cx="6" cy="12" r="2" {...S} /><path d="M8 12h4l4-5h4M12 12l4 5h4" {...S} /></>,
    // Initiative design & execution: a flag
    <><path d="M5 21V4" {...S} /><path d="M5 4h12l-2 4 2 4H5" {...S} /></>,
    // Impact measurement: a target
    <><circle cx="12" cy="12" r="9" {...S} /><circle cx="12" cy="12" r="5" {...S} /><circle cx="12" cy="12" r="1.5" fill="currentColor" /></>,
    // Public speaking: a microphone
    <><rect x="9" y="3" width="6" height="11" rx="3" {...S} /><path d="M6 11a6 6 0 0 0 12 0M12 17v4M9 21h6" {...S} /></>,
    // International representation: meridians
    <><circle cx="12" cy="12" r="9" {...S} /><ellipse cx="12" cy="12" rx="4" ry="9" {...S} /><path d="M3 12h18" {...S} /></>,
  ];
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      {icons[i]}
    </svg>
  );
}
