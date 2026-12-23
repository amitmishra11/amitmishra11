// Builds the charts in assets/ and the PR table in README.md from the GitHub API.
import { readFileSync, writeFileSync } from 'node:fs';

const USER = 'amitmishra11';
const MIN_STARS = 100;
const SKIP = ['crweiner/hacktoberfest-swag-list'];
const TOKEN = process.env.GITHUB_TOKEN;
const H = { Accept: 'application/vnd.github+json', ...(TOKEN && { Authorization: `Bearer ${TOKEN}` }) };
const api = async (path) => {
  const r = await fetch(`https://api.github.com${path}`, { headers: H });
  if (!r.ok) throw new Error(`${path} -> ${r.status}`);
  return r.json();
};

const items = [];
for (let page = 1; page <= 10; page++) {
  const j = await api(`/search/issues?q=author:${USER}+type:pr+is:merged&per_page=100&page=${page}`);
  items.push(...j.items);
  if (items.length >= j.total_count || !j.items.length) break;
}

const repos = new Map();
for (const i of items) {
  const name = i.repository_url.split('/repos/')[1];
  if (name.startsWith(`${USER}/`) || SKIP.includes(name)) continue;
  if (!repos.has(name)) repos.set(name, { name, prs: [] });
  repos.get(name).prs.push(i);
}
for (const r of repos.values()) {
  const info = await api(`/repos/${r.name}`);
  r.stars = info.stargazers_count;
  r.lang = info.language || 'Other';
}
const list = [...repos.values()].filter((r) => r.stars >= MIN_STARS).sort((a, b) => b.stars - a.stars);
const prs = list.flatMap((r) => r.prs.map((p) => ({ ...p, repo: r })));
if (!prs.length) throw new Error('no merged PRs found');

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const fmt = (n) => (n >= 1000 ? `${(n / 1000).toFixed(n >= 10000 ? 0 : 1)}k` : `${n}`);
const COLORS = ['#58a6ff', '#a371f7', '#3fb950', '#e3b341', '#f778ba', '#39c5cf', '#8b949e'];
const text = (x, y, s, size = 14, fill = '#8b949e', extra = '') =>
  `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" ${extra}>${esc(s)}</text>`;
const rect = (x, y, w, h, fill, rx = 4) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"/>`;
const card = (file, h, title, body) => writeFileSync(`assets/${file}.svg`,
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 ${h}" width="900" height="${h}" role="img" aria-label="${esc(title)}">` +
  `<style>text{font-family:-apple-system,Segoe UI,Helvetica,Arial,sans-serif}</style>${rect(0, 0, 900, h, '#0d1117', 14)}` +
  (title ? text(28, 36, title, 18, '#f0f6fc', 'font-weight="600"') : '') + body + '</svg>\n');

// Headline numbers
const tiles = [
  [prs.length, 'merged pull requests'],
  [list.length, 'open-source projects'],
  [`${fmt(list.reduce((a, r) => a + r.stars, 0))}+`, 'combined stars'],
  [new Set(list.map((r) => r.lang)).size, 'primary languages'],
];
card('stats', 130, '', tiles.map(([n, label], i) =>
  text(112 + i * 225, 68, n, 40, COLORS[i], 'font-weight="700" text-anchor="middle"') +
  text(112 + i * 225, 100, label, 14, '#8b949e', 'text-anchor="middle"')).join(''));

// Merged PRs per month, last 12 months
const now = new Date();
const months = Array.from({ length: 12 }, (_, i) => new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - 11 + i, 1)));
const counts = months.map((m) => prs.filter((p) => p.closed_at.startsWith(m.toISOString().slice(0, 7))).length);
const max = Math.max(1, ...counts);
card('timeline', 280, 'Merged pull requests per month', counts.map((n, i) => {
  const x = 40 + i * 70, h = Math.round((n / max) * 160);
  return rect(x, 235 - h, 42, Math.max(h, 2), n ? '#58a6ff' : '#21262d') +
    (n ? text(x + 21, 227 - h, n, 13, '#f0f6fc', 'text-anchor="middle"') : '') +
    text(x + 21, 258, months[i].toLocaleString('en', { month: 'short', timeZone: 'UTC' }), 12, '#8b949e', 'text-anchor="middle"');
}).join(''));

// Language mix of merged PRs (donut)
const byLang = {};
prs.forEach((p) => (byLang[p.repo.lang] = (byLang[p.repo.lang] || 0) + 1));
let langs = Object.entries(byLang).sort((a, b) => b[1] - a[1]);
if (langs.length > 7) langs = [...langs.slice(0, 6), ['Other', langs.slice(6).reduce((a, [, n]) => a + n, 0)]];
let offset = 0;
card('languages', 280, 'Merged pull requests by project language', langs.map(([lang, n], i) => {
  const pct = (n / prs.length) * 100;
  const arc = `<circle cx="190" cy="160" r="80" fill="none" stroke="${COLORS[i]}" stroke-width="34" pathLength="100" ` +
    `stroke-dasharray="${pct} ${100 - pct}" stroke-dashoffset="${-offset}" transform="rotate(-90 190 160)"/>`;
  offset += pct;
  return arc + rect(380, 72 + i * 27, 14, 14, COLORS[i]) + text(404, 84 + i * 27, lang, 15, '#c9d1d9') +
    text(720, 84 + i * 27, `${n}  (${Math.round(pct)}%)`, 15, '#8b949e', 'text-anchor="end"');
}).join('') + text(190, 168, prs.length, 26, '#f0f6fc', 'font-weight="700" text-anchor="middle"'));

// Largest projects contributed to
const top = list.slice(0, 8);
card('projects', 70 + top.length * 34, 'Largest projects contributed to (GitHub stars)', top.map((r, i) => {
  const y = 62 + i * 34, w = Math.max(4, Math.round((r.stars / top[0].stars) * 430));
  return text(28, y + 15, r.name, 14, '#c9d1d9') + rect(340, y, w, 20, COLORS[i % 6]) +
    text(350 + w, y + 15, `${fmt(r.stars)} \u00b7 ${r.prs.length} PR${r.prs.length > 1 ? 's' : ''}`, 13);
}).join(''));

// Table of latest merged PR per project
const table = ['| Project | Latest merged contribution | PRs |', '|---|---|:---:|',
  ...list.slice(0, 12).map((r) => {
    const p = [...r.prs].sort((a, b) => b.closed_at.localeCompare(a.closed_at))[0];
    return `| [${r.name}](https://github.com/${r.name}) | [${p.title.replace(/[|\[\]]/g, ' ')}](${p.html_url}) | ${r.prs.length} |`;
  }),
  '', `<sub>Projects with ${MIN_STARS}+ stars, excluding swag lists. Updated ${now.toISOString().slice(0, 10)}.</sub>`].join('\n');

const readme = readFileSync('README.md', 'utf8');
const re = /(<!--MERGED_PRS_START-->)[\s\S]*(<!--MERGED_PRS_END-->)/;
if (!re.test(readme)) throw new Error('MERGED_PRS markers missing');
writeFileSync('README.md', readme.replace(re, (_, a, b) => `${a}\n${table}\n${b}`));
console.log(`updated: ${prs.length} merged PRs across ${list.length} projects`);
