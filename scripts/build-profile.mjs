// Builds the profile artwork in assets/ and the merged-PR table in README.md from live GitHub data.
import { readFileSync, writeFileSync } from 'node:fs';

const USER = 'amitmishra11';
const MIN_STARS = 0;
const SKIP = [];
const TOKEN = process.env.GITHUB_TOKEN;
const GH_HEADERS = { Accept: 'application/vnd.github+json', ...(TOKEN && { Authorization: `Bearer ${TOKEN}` }) };
const api = async (path) => {
  const r = await fetch(`https://api.github.com${path}`, { headers: GH_HEADERS });
  if (!r.ok) throw new Error(`${path} -> ${r.status}`);
  return r.json();
};

// ---------- helpers ----------
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const fmt = (n) => (n >= 1000 ? `${(n / 1000).toFixed(n >= 10000 ? 0 : 1)}k` : `${n}`);
const SANS = "Inter, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";
const MONO = "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";
const svg = (w, h, label, defs, body, extraCss = '') =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${esc(label)}">` +
  `<style>text{font-family:${SANS}}.mono{font-family:${MONO}}${extraCss}</style><defs>${defs}</defs>${body}</svg>\n`;
const save = (name, content) => writeFileSync(`assets/${name}.svg`, content);

// Palette matches the personal portfolio site.
const THEMES = {
  dark: {
    bg: '#07070d', cardTop: '#141524', line: '#232438', track: '#171827',
    text: '#eef0f6', soft: '#c9d1e0', muted: '#9aa1b5', dim: '#6b7488',
    a: '#818cf8', b: '#22d3ee', c: '#f472b6', ok: '#34d399', warn: '#fbbf24',
    orb: 0.42, dots: 0.07,
    levels: ['#161725', '#2b2f6b', '#4f46e5', '#818cf8', '#22d3ee'],
  },
  light: {
    bg: '#f6f7fb', cardTop: '#ffffff', line: '#dfe3ef', track: '#e9ecf5',
    text: '#0f172a', soft: '#334155', muted: '#55607a', dim: '#8791a8',
    a: '#4f46e5', b: '#0891b2', c: '#db2777', ok: '#059669', warn: '#d97706',
    orb: 0.16, dots: 0.05,
    levels: ['#e9ecf5', '#c7d2fe', '#818cf8', '#4f46e5', '#0891b2'],
  },
};

// Horizontal gradient pairs used by bars.
const barDefs = (t) =>
  `<linearGradient id="gA" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${t.a}"/><stop offset="1" stop-color="${t.b}"/></linearGradient>` +
  `<linearGradient id="gB" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${t.b}"/><stop offset="1" stop-color="${t.c}"/></linearGradient>` +
  `<linearGradient id="gC" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${t.ok}"/><stop offset="1" stop-color="${t.b}"/></linearGradient>` +
  `<linearGradient id="gD" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${t.c}"/><stop offset="1" stop-color="${t.warn}"/></linearGradient>`;

// ---------- banner ----------
function banner(t) {
  const W = 1200, H = 340;
  const css =
    '.flow{stroke-dasharray:5 13;animation:flow linear infinite}' +
    '@keyframes flow{to{stroke-dashoffset:-180}}' +
    '@media(prefers-reduced-motion:reduce){.flow{animation:none}.pkt{display:none}}';

  const defs =
    `<clipPath id="clip"><rect width="${W}" height="${H}" rx="22"/></clipPath>` +
    `<linearGradient id="gText" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${t.a}"/><stop offset=".5" stop-color="${t.b}"/><stop offset="1" stop-color="${t.c}"/></linearGradient>` +
    `<linearGradient id="gEdge" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${t.a}" stop-opacity="0"/><stop offset=".2" stop-color="${t.a}"/><stop offset=".5" stop-color="${t.b}"/><stop offset=".8" stop-color="${t.c}"/><stop offset="1" stop-color="${t.c}" stop-opacity="0"/></linearGradient>` +
    `<radialGradient id="orbA"><stop offset="0" stop-color="${t.a}" stop-opacity="${t.orb}"/><stop offset="1" stop-color="${t.a}" stop-opacity="0"/></radialGradient>` +
    `<radialGradient id="orbB"><stop offset="0" stop-color="${t.b}" stop-opacity="${(t.orb * 0.85).toFixed(3)}"/><stop offset="1" stop-color="${t.b}" stop-opacity="0"/></radialGradient>` +
    `<radialGradient id="orbC"><stop offset="0" stop-color="${t.c}" stop-opacity="${(t.orb * 0.65).toFixed(3)}"/><stop offset="1" stop-color="${t.c}" stop-opacity="0"/></radialGradient>` +
    `<pattern id="dots" width="26" height="26" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.1" fill="${t.text}" fill-opacity="${t.dots}"/></pattern>`;

  // Right-side illustration: event sources flow into an AI core, then out to grounded outputs.
  const flows = [
    ['M824 96 C856 96 860 170 893 170', t.b, '2.6s'],
    ['M824 170 H893', t.a, '3.1s'],
    ['M824 244 C856 244 860 170 893 170', t.c, '3.4s'],
    ['M981 170 C1012 170 1020 140 1050 140', t.ok, '2.8s'],
    ['M981 170 C1012 170 1020 204 1050 204', t.c, '3.2s'],
  ].map(([d, color, dur]) =>
    `<path d="${d}" fill="none" stroke="${color}" stroke-opacity=".28" stroke-width="1.6"/>` +
    `<path class="flow" d="${d}" fill="none" stroke="${color}" stroke-width="1.8" style="animation-duration:${dur}"/>` +
    `<circle class="pkt" r="3.6" fill="${color}"><animateMotion dur="${dur}" repeatCount="indefinite" path="${d}"/></circle>`).join('');

  const nodes = [
    ['Kafka', 772, 96, t.b],
    ['REST APIs', 772, 170, t.a],
    ['pgvector', 772, 244, t.c],
    ['Agents', 1102, 140, t.ok],
    ['RAG', 1102, 204, t.c],
  ].map(([label, x, y, color]) =>
    `<rect x="${x - 52}" y="${y - 18}" width="104" height="36" rx="11" fill="${t.cardTop}" stroke="${t.line}"/>` +
    `<text x="${x}" y="${y + 4.5}" text-anchor="middle" font-size="13" fill="${color}" class="mono">${esc(label)}</text>`).join('');

  const core =
    `<circle class="pkt" cx="937" cy="170" r="44" fill="none" stroke="${t.b}" stroke-width="1.5"><animate attributeName="r" values="44;68" dur="3.2s" repeatCount="indefinite"/><animate attributeName="opacity" values=".5;0" dur="3.2s" repeatCount="indefinite"/></circle>` +
    `<circle class="pkt" cx="937" cy="170" r="44" fill="none" stroke="${t.a}" stroke-width="1.5"><animate attributeName="r" values="44;68" dur="3.2s" begin="1.6s" repeatCount="indefinite"/><animate attributeName="opacity" values=".5;0" dur="3.2s" begin="1.6s" repeatCount="indefinite"/></circle>` +
    `<circle cx="937" cy="170" r="44" fill="${t.cardTop}" stroke="url(#gText)" stroke-width="2.5"/>` +
    `<text x="937" y="177" text-anchor="middle" font-size="20" font-weight="800" fill="url(#gText)" class="mono">AI</text>`;

  const labels =
    `<text x="772" y="62" text-anchor="middle" font-size="10.5" letter-spacing="2.2" fill="${t.dim}" class="mono">SOURCES</text>` +
    `<text x="1102" y="110" text-anchor="middle" font-size="10.5" letter-spacing="2.2" fill="${t.dim}" class="mono">OUTPUTS</text>` +
    `<text x="937" y="252" text-anchor="middle" font-size="10.5" letter-spacing="2.2" fill="${t.dim}" class="mono">LLM CORE</text>`;

  // Left-side identity block.
  const pill =
    `<rect x="64" y="56" width="346" height="38" rx="19" fill="${t.cardTop}" stroke="${t.line}"/>` +
    `<circle class="pkt" cx="85" cy="75" r="4.5" fill="${t.ok}"><animate attributeName="r" values="4.5;9" dur="2s" repeatCount="indefinite"/><animate attributeName="opacity" values=".6;0" dur="2s" repeatCount="indefinite"/></circle>` +
    `<circle cx="85" cy="75" r="4.2" fill="${t.ok}"/>` +
    `<text x="99" y="79.5" font-size="13" fill="${t.muted}" class="mono">Software Development Engineer @ Cisco</text>`;

  const heading =
    `<text x="62" y="180" font-size="78" font-weight="800" letter-spacing="-2.5" fill="url(#gText)">Amit Mishra</text>` +
    `<text x="66" y="221" font-size="20.5" fill="${t.soft}">I build production AI systems and distributed backends.</text>`;

  const chipItems = [
    ['RAG', t.a], ['LLMs', t.b], ['AI Agents', t.c], ['MCP', t.a], ['pgvector', t.ok], ['Kafka', t.b], ['CI/CD', t.c],
  ];
  let cx = 64, chips = '';
  for (const [label, color] of chipItems) {
    const w = Math.round(label.length * 8.1 + 30);
    chips += `<rect x="${cx}" y="256" width="${w}" height="34" rx="11" fill="${t.cardTop}" stroke="${t.line}"/>` +
      `<text x="${cx + w / 2}" y="278" text-anchor="middle" font-size="13.5" fill="${color}" class="mono">${esc(label)}</text>`;
    cx += w + 10;
  }

  const body =
    `<g clip-path="url(#clip)">` +
    `<rect width="${W}" height="${H}" fill="${t.bg}"/>` +
    `<rect width="${W}" height="${H}" fill="url(#dots)"/>` +
    `<circle cx="120" cy="10" r="340" fill="url(#orbA)"/>` +
    `<circle cx="1020" cy="330" r="360" fill="url(#orbB)"/>` +
    `<circle cx="770" cy="-40" r="280" fill="url(#orbC)"/>` +
    flows + nodes + core + labels + pill + heading + chips +
    `<rect x="0" y="337" width="${W}" height="3" fill="url(#gEdge)"/>` +
    `<rect x=".75" y="1.5" width="1198.5" height="337" rx="21.25" fill="none" stroke="${t.line}"/>` +
    `</g>`;

  return svg(W, H, 'Amit Mishra, Software Development Engineer at Cisco. I build production AI systems and distributed backends.', defs, body, css);
}

// ---------- impact card ----------
function impact(t) {
  const W = 900, H = 244;
  const rows = [
    ['Infrastructure required', '\u221270%', 0.70, 'url(#gA)'],
    ['Scheduling latency', '\u221240%', 0.40, 'url(#gB)'],
    ['Task parallelism', '+30%', 0.30, 'url(#gC)'],
    ['Log retrieval time', '\u221230%', 0.30, 'url(#gD)'],
  ];
  let body =
    `<rect width="${W}" height="${H}" rx="18" fill="${t.bg}" stroke="${t.line}"/>` +
    `<text x="32" y="38" font-size="11" letter-spacing="2" fill="${t.b}" class="mono">IMPACT AT CISCO</text>` +
    `<text x="32" y="70" font-size="22" font-weight="700" fill="${t.text}">Measured improvements</text>` +
    `<text x="868" y="40" text-anchor="end" font-size="12.5" fill="${t.dim}">measured in production</text>`;
  rows.forEach(([label, value, frac, fill], i) => {
    const y = 92 + i * 36;
    const w = Math.round(520 * frac);
    body +=
      `<text x="32" y="${y + 14}" font-size="14.5" fill="${t.soft}">${esc(label)}</text>` +
      `<rect x="250" y="${y}" width="520" height="18" rx="9" fill="${t.track}"/>` +
      `<rect x="250" y="${y}" width="${w}" height="18" rx="9" fill="${fill}"><animate attributeName="width" from="0" to="${w}" dur="1s" begin="${(0.15 + i * 0.12).toFixed(2)}s" fill="freeze"/></rect>` +
      `<text x="868" y="${y + 14.5}" text-anchor="end" font-size="17" font-weight="700" fill="${t.text}">${esc(value)}</text>`;
  });
  return svg(W, H, 'Measured impact at Cisco: ' + rows.map(([l, v]) => `${l} ${v}`).join(', '), barDefs(t), body);
}

// ---------- stats card ----------
function stats(t, tiles) {
  const W = 900, H = 150;
  const col = W / tiles.length;
  let body =
    `<rect width="${W}" height="${H}" rx="18" fill="${t.bg}" stroke="${t.line}"/>` +
    `<text x="32" y="34" font-size="11" letter-spacing="2" fill="${t.a}" class="mono">BY THE NUMBERS</text>`;
  tiles.forEach(([value, label, color], i) => {
    const center = col * (i + 0.5);
    body +=
      `<text x="${center}" y="88" text-anchor="middle" font-size="40" font-weight="800" fill="${color}">${esc(value)}</text>` +
      `<text x="${center}" y="113" text-anchor="middle" font-size="13.5" fill="${t.muted}">${esc(label)}</text>`;
    if (i) body += `<line x1="${col * i}" y1="52" x2="${col * i}" y2="122" stroke="${t.line}"/>`;
  });
  return svg(W, H, tiles.map(([v, l]) => `${v} ${l}`).join(', '), '', body);
}

// ---------- contributions heatmap ----------
function contributions(t, days, total) {
  const W = 900, H = 212;
  const cell = 13, gap = 3, pitch = cell + gap;
  const cols = Math.ceil(days.length / 7);
  const x0 = Math.round((W - (cols * pitch - gap)) / 2);
  const y0 = 62;
  const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  let cells = '', months = '', lastMonth = -1;
  days.forEach((d, i) => {
    const col = Math.floor(i / 7), row = i % 7;
    const month = new Date(`${d.date}T00:00:00Z`).getUTCMonth();
    if (row === 0 && month !== lastMonth) {
      months += `<text x="${x0 + col * pitch}" y="52" font-size="10.5" fill="${t.dim}" class="mono">${MONTHS[month]}</text>`;
      lastMonth = month;
    }
    cells += `<rect x="${x0 + col * pitch}" y="${y0 + row * pitch}" width="${cell}" height="${cell}" rx="3" fill="${t.levels[Math.min(4, d.level || 0)]}"/>`;
  });
  const lx = W - 28 - (28 + 8 + 71 + 8 + 28);
  let legend = `<text x="${lx}" y="197" font-size="11" fill="${t.dim}">Less</text>`;
  for (let i = 0; i < 5; i++) {
    legend += `<rect x="${lx + 36 + i * 15}" y="187" width="11" height="11" rx="3" fill="${t.levels[i]}"/>`;
  }
  legend += `<text x="${lx + 36 + 71 + 8}" y="197" font-size="11" fill="${t.dim}">More</text>`;
  const body =
    `<rect width="${W}" height="${H}" rx="18" fill="${t.bg}" stroke="${t.line}"/>` +
    `<text x="28" y="34" font-size="11" letter-spacing="2" fill="${t.b}" class="mono">CONTRIBUTION ACTIVITY</text>` +
    `<text x="872" y="34" text-anchor="end" font-size="13.5" fill="${t.muted}">${total} contributions in the last year</text>` +
    months + cells + legend;
  return svg(W, H, `Contribution activity: ${total} contributions in the last year`, '', body);
}

// ---------- GitHub data ----------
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

let contrib = null;
try {
  const r = await fetch(`https://github-contributions-api.jogruber.de/v4/${USER}?y=last`, { signal: AbortSignal.timeout(15000) });
  if (r.ok) {
    const j = await r.json();
    if (Array.isArray(j.contributions) && j.contributions.length) {
      const total = j.total?.lastYear ?? j.contributions.reduce((a, d) => a + d.count, 0);
      contrib = { days: j.contributions, total };
    }
  }
} catch {
  // Keep going without the heatmap when the optional API is down.
}

// ---------- write assets ----------
const combinedStars = fmt(list.reduce((a, r) => a + r.stars, 0));
for (const [name, t] of Object.entries(THEMES)) {
  const suffix = name === 'dark' ? '' : `-${name}`;
  save(`banner${suffix}`, banner(t));
  save(`impact${suffix}`, impact(t));
  const tiles = [
    [String(prs.length), 'merged pull requests', t.a],
    [String(list.length), 'open-source projects', t.b],
    [`${combinedStars}+`, 'combined stars', t.c],
  ];
  if (contrib) tiles.push([String(contrib.total), 'contributions · last year', t.ok]);
  save(`stats${suffix}`, stats(t, tiles));
  if (contrib) save(`contributions${suffix}`, contributions(t, contrib.days, contrib.total));
}

// ---------- update README table ----------
const head = ['| Project | Latest merged contribution | PRs |', '|---|---|:---:|'];
const rows = list.map((r) => {
  const p = [...r.prs].sort((a, b) => b.closed_at.localeCompare(a.closed_at))[0];
  return `| [${r.name}](https://github.com/${r.name}) · ★ ${fmt(r.stars)} | [${p.title.replace(/[|[\]]/g, ' ')}](${p.html_url}) | ${r.prs.length} |`;
});
const more = rows.slice(10);
const table = [
  ...head, ...rows.slice(0, 10),
  ...(more.length ? ['', '<details>', `<summary>${more.length} more projects</summary>`, '', ...head, ...more, '', '</details>'] : []),
  '', "<sub>All merged pull requests in other people's repositories. Updated automatically every day.</sub>",
].join('\n');

const readme = readFileSync('README.md', 'utf8');
const re = /(<!--MERGED_PRS_START-->)[\s\S]*(<!--MERGED_PRS_END-->)/;
if (!re.test(readme)) throw new Error('MERGED_PRS markers missing');
writeFileSync('README.md', readme.replace(re, (_, a, b) => `${a}\n${table}\n${b}`));
console.log(`updated: ${prs.length} merged PRs across ${list.length} projects, ${combinedStars} combined stars, ${contrib ? `${contrib.total} contributions` : 'no contribution data'}`);
