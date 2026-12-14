// Builds public/images/world-map.svg (the base map for Global Engagement).
// Re-run after changing the highlighted countries:  node scripts/build-map.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { geoNaturalEarth1, geoPath } from 'd3-geo';
import { feature } from 'topojson-client';

const W = 1000, H = 500;
const SAUDI = '682';
// ISO 3166 numeric codes of the countries in content/about.ts
const VISITED = new Set(['840', '504', '756', '784', '512', '156']);

const world = JSON.parse(readFileSync(new URL('../node_modules/world-atlas/countries-110m.json', import.meta.url)));
const all = feature(world, world.objects.countries);
const shown = { ...all, features: all.features.filter((f) => f.id !== '010') };
const path = geoPath(geoNaturalEarth1().fitSize([W, H], shown)).digits(1);
const body = shown.features
  .map((f) => `<path d="${path(f)}" fill="${f.id === SAUDI ? '#F8F7F3' : VISITED.has(String(f.id)) ? '#9AB0B4' : '#2C4752'}"/>`)
  .join('');
writeFileSync(
  new URL('../public/images/world-map.svg', import.meta.url),
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}"><g stroke="#192F38" stroke-width="0.5">${body}</g></svg>`,
);
console.log('written');
