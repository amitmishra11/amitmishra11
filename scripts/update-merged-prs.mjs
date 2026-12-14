// Regenerates the merged-PR section of README.md between the markers.
import { readFileSync, writeFileSync } from 'node:fs';

const USER = 'amitmishra11';
const TOKEN = process.env.GITHUB_TOKEN;
const H = { Accept: 'application/vnd.github+json', ...(TOKEN && { Authorization: `Bearer ${TOKEN}` }) };
const api = async (u) => {
  const r = await fetch(u.startsWith('http') ? u : `https://api.github.com${u}`, { headers: H });
  if (!r.ok) throw new Error(`${u} -> ${r.status}`);
  return r.json();
};

const items = [];
for (let page = 1; page <= 5; page++) {
  const j = await api(`/search/issues?q=author:${USER}+type:pr+is:merged&per_page=100&page=${page}`);
  items.push(...j.items);
  if (items.length >= j.total_count) break;
}

const external = items.filter((i) => !i.repository_url.includes(`/repos/${USER}/`) && new Date(i.closed_at).getFullYear() >= 2024);
const repos = new Map();
for (const i of external) {
  const name = i.repository_url.split('/repos/')[1];
  (repos.get(name) ?? repos.set(name, []).get(name)).push(i);
}

const stars = Object.fromEntries(await Promise.all([...repos.keys()].map(async (n) => {
  try { return [n, (await api(`/repos/${n}`)).stargazers_count]; } catch { return [n, 0]; }
})));
const fmt = (n) => (n >= 1000 ? `${(n / 1000).toFixed(n >= 10000 ? 0 : 1)}k` : `${n}`);

const rows = [...repos.entries()]
  .sort((a, b) => stars[b[0]] - stars[a[0]])
  .slice(0, 15)
  .map(([name, prs]) => {
    const pr = prs.sort((a, b) => new Date(b.closed_at) - new Date(a.closed_at))[0];
    const title = pr.title.length > 78 ? pr.title.slice(0, 77).trimEnd() + '…' : pr.title;
    const safeTitle = title.replace(/\|/g, '\\|');
    const extra = prs.length > 1 ? ` (+${prs.length - 1} more)` : '';
    return `| [${name}](https://github.com/${name}) | ⭐ ${fmt(stars[name])} | [#${pr.number}](${pr.html_url}) ${safeTitle}${extra} | ${pr.closed_at.slice(0, 10)} |`;
  });

const totalStars = Object.values(stars).reduce((a, b) => a + b, 0);
const badge = (label, msg, color) =>
  `![${label}](https://img.shields.io/badge/${encodeURIComponent(label)}-${encodeURIComponent(msg)}-${color}?style=for-the-badge&labelColor=0d1117)`;

const md = [
  `${badge('Merged PRs', external.length, '8957e5')} ${badge('Projects', repos.size, '238636')} ${badge('Combined stars', fmt(totalStars) + '+', 'e3b341')}`,
  '',
  '| Project | Stars | Highlight | Merged |',
  '|---|---|---|---|',
  ...rows,
  '',
  `<sub>Auto-generated from the GitHub API · ${external.length} merged PRs in other people's repos · updated ${new Date().toISOString().slice(0, 10)}</sub>`,
].join('\n');

const readme = readFileSync('README.md', 'utf8');
const re = /(<!--MERGED_PRS_START-->)[\s\S]*(<!--MERGED_PRS_END-->)/;
if (!re.test(readme)) throw new Error('markers missing');
writeFileSync('README.md', readme.replace(re, `$1\n${md}\n$2`));
console.log(`updated: ${external.length} external merged PRs across ${repos.size} projects`);
