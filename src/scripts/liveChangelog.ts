export interface ReleaseEntry {
  version: string;
  publishedAt?: string;
  summary?: Record<string, string>;
  highlights?: Record<string, string[]>;
}

interface GithubReleaseAsset {
  name?: string;
  browser_download_url?: string;
}

interface GithubRelease {
  tag_name?: string;
  published_at?: string;
  body?: string;
  draft?: boolean;
  prerelease?: boolean;
  assets?: GithubReleaseAsset[];
}

export const GH_RELEASES_API =
  'https://api.github.com/repos/zongqir-apps/qollector/releases?per_page=15';

const GPUI_TAG_RE = /^gpui-v(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?)$/i;

export function normalizeGpuiVersion(raw: unknown): string {
  return String(raw || '').trim().replace(/^(?:gpui-)?v/i, '');
}

function parseReleaseBullets(body: string): string[] {
  return body
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => /^[-*]\s+/.test(line))
    .map((line) => line.replace(/^[-*]\s+/, '').trim())
    .filter(Boolean);
}

function parseSemverTuple(version: string): number[] {
  const core = version.split('-')[0] || '';
  return core.split('.').map((part) => {
    const n = Number.parseInt(part, 10);
    return Number.isFinite(n) ? n : 0;
  });
}

function compareVersionsDesc(a: string, b: string): number {
  const av = parseSemverTuple(a);
  const bv = parseSemverTuple(b);
  const len = Math.max(av.length, bv.length);
  for (let i = 0; i < len; i++) {
    const diff = (bv[i] ?? 0) - (av[i] ?? 0);
    if (diff !== 0) return diff;
  }
  return 0;
}

export async function fetchNewerGpuiReleases(
  knownVersions: Set<string>,
  timeoutMs = 5000,
): Promise<ReleaseEntry[]> {
  try {
    const res = await fetch(GH_RELEASES_API, {
      headers: { Accept: 'application/vnd.github+json' },
      signal: AbortSignal.timeout(timeoutMs),
    });
    if (!res.ok) return [];

    const payload = (await res.json()) as unknown;
    if (!Array.isArray(payload)) return [];

    const maxKnown = Array.from(knownVersions).sort(compareVersionsDesc)[0] || '';
    const extras: ReleaseEntry[] = [];
    for (const raw of payload as GithubRelease[]) {
      if (raw?.draft || raw?.prerelease) continue;
      const tag = String(raw?.tag_name || '').trim();
      const match = GPUI_TAG_RE.exec(tag);
      if (!match) continue;
      const version = match[1];
      if (knownVersions.has(version)) continue;
      if (maxKnown && compareVersionsDesc(version, maxKnown) >= 0) continue;

      const dateStr = raw.published_at ? String(raw.published_at).slice(0, 10) : '';
      const bullets = parseReleaseBullets(String(raw.body || ''));
      const summary = `Qollect Native GPUI v${version}`;

      extras.push({
        version,
        publishedAt: dateStr,
        summary: { 'zh-CN': summary, 'en-US': summary },
        highlights: { 'zh-CN': bullets, 'en-US': bullets },
      });
    }

    extras.sort((a, b) => compareVersionsDesc(a.version, b.version));
    return extras;
  } catch {
    return [];
  }
}

export function mergeGpuiReleases(
  curated: ReleaseEntry[],
  newer: ReleaseEntry[],
): ReleaseEntry[] {
  if (newer.length === 0) return curated;
  return [...newer, ...curated];
}

function buildReleaseSection(release: ReleaseEntry, primaryLang: 'zh-CN' | 'en-US'): HTMLElement {
  const fallbackLang = primaryLang === 'zh-CN' ? 'en-US' : 'zh-CN';
  const version = normalizeGpuiVersion(release.version);
  const anchorId = `v${version.replace(/\./g, '-')}`;
  const summary = release.summary?.[primaryLang] || release.summary?.[fallbackLang] || '';
  const highlights = release.highlights?.[primaryLang] || release.highlights?.[fallbackLang] || [];

  const section = document.createElement('section');
  section.id = anchorId;
  section.className = 'glass-card p-6 md:p-8 scroll-mt-24 transition-all';

  const header = document.createElement('div');
  header.className = 'flex flex-wrap items-baseline justify-between gap-3 border-b border-white/10 pb-4 mb-4';

  const titleWrap = document.createElement('div');
  titleWrap.className = 'flex items-center gap-3';

  const h2 = document.createElement('h2');
  h2.className = 'text-2xl font-bold text-text-primary';
  h2.textContent = `v${version}`;

  const anchor = document.createElement('a');
  anchor.href = `#${anchorId}`;
  anchor.className = 'text-text-muted hover:text-accent-blue text-sm font-mono transition-colors';
  anchor.textContent = `#${anchorId}`;

  titleWrap.append(h2, anchor);
  header.appendChild(titleWrap);

  if (release.publishedAt) {
    const dateEl = document.createElement('span');
    dateEl.className = 'text-sm text-text-muted font-mono';
    dateEl.textContent = String(release.publishedAt);
    header.appendChild(dateEl);
  }

  section.appendChild(header);

  if (summary) {
    const p = document.createElement('p');
    p.className = 'text-text-primary font-medium mb-4 leading-relaxed';
    p.textContent = summary;
    section.appendChild(p);
  }

  if (Array.isArray(highlights) && highlights.length > 0) {
    const ul = document.createElement('ul');
    ul.className = 'list-disc list-inside space-y-2 text-sm text-text-secondary leading-relaxed';
    for (const item of highlights) {
      const li = document.createElement('li');
      li.className = 'marker:text-accent-blue';
      li.textContent = String(item);
      ul.appendChild(li);
    }
    section.appendChild(ul);
  }

  return section;
}

export async function hydrateLiveChangelog(primaryLang: 'zh-CN' | 'en-US'): Promise<void> {
  const container = document.getElementById('changelog-list');
  if (!container) return;

  const knownRaw = container.dataset.knownVersions || '';
  const knownVersions = new Set(
    knownRaw
      .split(',')
      .map((v) => normalizeGpuiVersion(v))
      .filter(Boolean),
  );

  const newer = await fetchNewerGpuiReleases(knownVersions, 5000);
  if (newer.length === 0) return;

  const fragment = document.createDocumentFragment();
  for (const release of newer) {
    fragment.appendChild(buildReleaseSection(release, primaryLang));
    knownVersions.add(normalizeGpuiVersion(release.version));
  }

  container.prepend(fragment);
  container.dataset.knownVersions = Array.from(knownVersions).join(',');
  container.dataset.latestVersion = normalizeGpuiVersion(newer[0].version);
  container.dataset.releaseCount = String(container.querySelectorAll('section').length);

  if (window.location.hash) {
    const targetId = window.location.hash.slice(1);
    const targetEl = targetId ? document.getElementById(targetId) : null;
    targetEl?.scrollIntoView({ behavior: 'smooth' });
  }
}
