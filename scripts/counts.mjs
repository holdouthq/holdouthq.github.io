#!/usr/bin/env node
/**
 * Print the demand counters for holdouthq.github.io (see count.js). Read-only; no key needed.
 * Usage: node scripts/counts.mjs
 */
const NS = 'holdouthq-site';
const EVENTS = ['landing-view', 'demo-view', 'cta-demo', 'cta-estimate', 'demo-cta-estimate', 'demo-own-csv', 'demo-export-plan', 'demo-new-synthetic'];

const rows = await Promise.all(EVENTS.map(async (ev) => {
  const res = await fetch(`https://abacus.jasoncameron.dev/get/${NS}/${ev}`);
  if (res.status === 404) return [ev, 0];
  if (!res.ok) return [ev, `error ${res.status}`];
  return [ev, (await res.json()).value];
}));
console.log(`Counts as of ${new Date().toISOString()} (abacus.jasoncameron.dev/${NS})`);
for (const [ev, v] of rows) console.log(`${ev.padEnd(20)} ${v}`);
