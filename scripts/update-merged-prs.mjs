// Builds the charts in assets/ and the PR table in README.md from the GitHub API.
import { readFileSync, writeFileSync } from 'node:fs';

const USER = 'amitmishra11';
const MIN_STARS = 0;
const SKIP = [];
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
];
card('stats', 130, '', tiles.map(([n, label], i) =>
  text(150 + i * 300, 68, n, 40, COLORS[i], 'font-weight="700" text-anchor="middle"') +
  text(150 + i * 300, 100, label, 14, '#8b949e', 'text-anchor="middle"')).join(''));

const now = new Date();

// Table of latest merged PR per project
const head = ['| Project | Latest merged contribution | PRs |', '|---|---|:---:|'];
const rows = [
  ...list.map((r) => {
    const p = [...r.prs].sort((a, b) => b.closed_at.localeCompare(a.closed_at))[0];
    return `| [${r.name}](https://github.com/${r.name}) | [${p.title.replace(/[|\[\]]/g, ' ')}](${p.html_url}) | ${r.prs.length} |`;
  }),
].map((x) => x);
const more = rows.slice(10);
const table = [...head, ...rows.slice(0, 10),
  ...(more.length ? ['', '<details>', `<summary>${more.length} more projects</summary>`, '', ...head, ...more, '', '</details>'] : []),
  '', `<sub>All merged pull requests in other people\'s repositories. Updated ${now.toISOString().slice(0, 10)}.</sub>`].join('\n');

const readme = readFileSync('README.md', 'utf8');
const re = /(<!--MERGED_PRS_START-->)[\s\S]*(<!--MERGED_PRS_END-->)/;
if (!re.test(readme)) throw new Error('MERGED_PRS markers missing');
writeFileSync('README.md', readme.replace(re, (_, a, b) => `${a}\n${table}\n${b}`));
console.log(`updated: ${prs.length} merged PRs across ${list.length} projects`);
