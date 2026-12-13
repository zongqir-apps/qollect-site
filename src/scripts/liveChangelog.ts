interface ReleaseEntry {
  version?: string;
  publishedAt?: string;
  summary?: Record<string, string>;
  highlights?: Record<string, string[]>;
}

interface ReleaseNotesPayload {
  releases?: ReleaseEntry[];
}

const RELEASE_NOTES_SOURCES = [
  'https://dl.zongqir.com/release-notes.json',
  'https://raw.githubusercontent.com/zongqir-apps/qollector/dev-fav/src/data/release-notes.json',
];

async function fetchLatestReleaseNotes(): Promise<ReleaseEntry[] | null> {
  const bust = Date.now();
  for (const baseUrl of RELEASE_NOTES_SOURCES) {
    try {
      const res = await fetch(`${baseUrl}?t=${bust}`, {
        cache: 'no-store',
        signal: AbortSignal.timeout(5000),
      });
      if (!res.ok) continue;
      const data = (await res.json()) as ReleaseNotesPayload;
      if (Array.isArray(data?.releases) && data.releases.length > 0) {
        return data.releases;
      }
    } catch {
      // Try next source (e.g. R2 CORS fallback to GitHub raw)
    }
  }
  return null;
}

function buildReleaseSection(release: ReleaseEntry, primaryLang: 'zh-CN' | 'en-US'): HTMLElement {
  const fallbackLang = primaryLang === 'zh-CN' ? 'en-US' : 'zh-CN';
  const version = String(release.version || '').replace(/^v/, '');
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

  const liveReleases = await fetchLatestReleaseNotes();
  if (!liveReleases || liveReleases.length === 0) return;

  const ssrLatest = container.dataset.latestVersion || '';
  const ssrCount = Number(container.dataset.releaseCount || '0');
  const liveLatest = String(liveReleases[0]?.version || '').replace(/^v/, '');

  if (liveLatest === ssrLatest && liveReleases.length === ssrCount) {
    return;
  }

  const fragment = document.createDocumentFragment();
  for (const release of liveReleases) {
    fragment.appendChild(buildReleaseSection(release, primaryLang));
  }
  container.replaceChildren(fragment);
  container.dataset.latestVersion = liveLatest;
  container.dataset.releaseCount = String(liveReleases.length);

  if (window.location.hash) {
    const targetId = window.location.hash.slice(1);
    const targetEl = targetId ? document.getElementById(targetId) : null;
    targetEl?.scrollIntoView({ behavior: 'smooth' });
  }
}
