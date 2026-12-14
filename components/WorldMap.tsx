// World map for Global Engagement. The base map is a static file (public/images/world-map.svg, built by
// scripts/build-map.mjs); this component only adds markers, arcs and flags, computed at build time.
// Map data: Natural Earth via the world-atlas package (public domain / ISC).
import { geoNaturalEarth1 } from 'd3-geo';
import { feature } from 'topojson-client';
import type { FeatureCollection, Geometry } from 'geojson';
import world from 'world-atlas/countries-110m.json';
import type { Lang } from '@/lib/i18n';

const W = 1000, H = 500;

export type MapPoint = { code: string; iso: string; lat: number; lon: number; dx?: number; dy?: number };

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const countries = feature(world as any, (world as any).objects.countries) as unknown as FeatureCollection<Geometry, { name: string }>;
const shown = { ...countries, features: countries.features.filter((f) => f.id !== '010') }; // without Antarctica
const projection = geoNaturalEarth1().fitSize([W, H], shown);

export default function WorldMap({ points, lang, label }: { points: MapPoint[]; lang: Lang; label: string }) {
  const [rx, ry] = projection([46.7, 24.7])!; // Riyadh
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label} className="h-auto w-full">
      <image href="/images/world-map.svg" x={0} y={0} width={W} height={H} />
      {points.map((p) => {
        const [x, y] = projection([p.lon, p.lat])!;
        const mx = (x + rx) / 2, my = Math.min(y, ry) - Math.max(30, Math.abs(x - rx) * 0.22);
        return <path key={'arc' + p.code} d={`M${rx} ${ry} Q${mx} ${my} ${x} ${y}`} fill="none" stroke="#F8F7F3" strokeOpacity={0.55} strokeWidth={1.2} strokeDasharray="3 4" />;
      })}
      <circle cx={rx} cy={ry} r={5} fill="#F8F7F3" stroke="#192F38" strokeWidth={1.5} />
      <text x={rx - 44} y={ry + 16} textAnchor="end" fill="#DCE3E4" fontSize={13} fontWeight={600} fontFamily={lang === 'ar' ? 'IBM Plex Sans Arabic, sans-serif' : 'Manrope, sans-serif'}>
        {lang === 'ar' ? 'السعودية' : 'Saudi Arabia'}
      </text>
      {points.map((p) => {
        const [x, y] = projection([p.lon, p.lat])!;
        const fx = x - 14 + (p.dx ?? 0), fy = y - 30 + (p.dy ?? 0);
        return (
          <g key={'pin' + p.code}>
            {(p.dx || p.dy) && <line x1={x} y1={y} x2={fx + 14} y2={fy + 10} stroke="#F8F7F3" strokeOpacity={0.6} strokeWidth={1} />}
            <circle cx={x} cy={y} r={3.5} fill="#F8F7F3" />
            <image href={`/flags/${p.code}.svg`} x={fx} y={fy} width={28} height={21} preserveAspectRatio="xMidYMid slice" />
            <rect x={fx} y={fy} width={28} height={21} fill="none" stroke="#F8F7F3" strokeOpacity={0.6} strokeWidth={1} />
          </g>
        );
      })}
    </svg>
  );
}
