import { PRODUCTIONS_DATA } from '../data/productions';
import { ChapterEpisode, WebProduction } from '../types';

export const MAX_LATEST_UPDATES = 10;

const TRACKER_STORAGE_KEY = 'estudiowebs_episode_updates_tracker_v2';

// Baseline count of available chapters/episodes (with PDF pages or PDF URL) before new posts.
// Any episode/chapter beyond this baseline (or in newly added/updated productions)
// is automatically placed at the top of Últimas Atualizações individually.
const BASELINE_AVAILABLE_COUNTS: Record<string, number> = {
  'amores-feridos': 0,
  'busca-de-bercos': 35,
  'socio-do-amor': 25,
  'caminho-ao-poder': 10,
  'amar-a-seu-modo': 31,
  'um-novo-rei-2': 12,
  'infidelidade': 15,
  'nada-alem-do-seu-amor': 21,
  'coracoes-de-acucar': 16,
  'debora-e-rebeca': 16,
  'cold-case-brasil': 6,
  'rasga-mortalha-2': 5,
  '451': 8,
  'no-te-pido-flores': 11,
  'as-mina': 14,
  'eu-sou-piaf': 16,
  'terra-de-bravos': 16,
  'topazio': 25,
  'acesso-1': 20,
  'sangue-cruzado': 20,
  'rute': 18,
  'destino-ao-coracao': 12,
  'as-mina-parte-2': 16,
  'pandorum-2': 7,
  'medusa-a-maldicao-de-atena': 6,
  'a-santa-do-pau-oco': 6,
  'homem-com-h': 8,
  'pandorum': 8,
  'ponto-fraco': 6,
  'sena': 6,
  'o-suplicio': 6,
  'um-novo-rei-1-temporada': 11,
};

const INITIAL_RELEASE_ORDER: string[] = Object.keys(BASELINE_AVAILABLE_COUNTS);

export interface LatestUpdateItem {
  production: WebProduction;
  episode: ChapterEpisode;
  postedAt: number;
}

function readSnapshot(): Record<string, number> {
  try {
    const raw = localStorage.getItem(TRACKER_STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function writeSnapshot(snapshot: Record<string, number>): void {
  try {
    localStorage.setItem(TRACKER_STORAGE_KEY, JSON.stringify(snapshot));
  } catch {
    // Ignore storage quota / private mode errors
  }
}

export function getLatestAvailableUpdates(
  productions: WebProduction[] = PRODUCTIONS_DATA
): LatestUpdateItem[] {
  const rankMap = new Map<string, number>();
  INITIAL_RELEASE_ORDER.forEach((slug, idx) => rankMap.set(slug, idx));

  const prevSnapshot = readSnapshot();
  const hasExistingSnapshot = Object.keys(prevSnapshot).length > 0;
  const nextSnapshot: Record<string, number> = { ...prevSnapshot };
  const now = Date.now();
  let snapshotChanged = false;

  const items: LatestUpdateItem[] = [];

  for (let i = 0; i < productions.length; i++) {
    const production = productions[i];
    const available = production.episodes.filter(
      (ep) => (ep.pdfPages && ep.pdfPages.length > 0) || Boolean(ep.pdfUrl)
    );
    if (available.length === 0) continue;

    const baselineCount = BASELINE_AVAILABLE_COUNTS[production.slug] ?? 0;
    const rank = rankMap.get(production.slug) ?? 999;

    for (let idx = 0; idx < available.length; idx++) {
      const episode = available[idx];
      const key = `${production.slug}::${episode.slug}`;
      const existingTimestamp = prevSnapshot[key];

      let postedAt: number;

      if (typeof existingTimestamp === 'number') {
        postedAt = existingTimestamp;
      } else if (hasExistingSnapshot || idx >= baselineCount) {
        // Newly posted episode/chapter (either added after first visit or beyond release baseline)
        postedAt =
          now +
          (idx - baselineCount) * 1_000 +
          (productions.length - i);
        snapshotChanged = true;
      } else {
        // Baseline episode ordering: latest episode from each baseline production comes first
        const distanceFromLast = available.length - 1 - idx;
        postedAt = now - distanceFromLast * 120_000 - (rank + 1) * 1_000;
        snapshotChanged = true;
      }

      nextSnapshot[key] = postedAt;

      items.push({
        production,
        episode,
        postedAt,
      });
    }
  }

  if (snapshotChanged) {
    writeSnapshot(nextSnapshot);
  }

  return items.sort((a, b) => b.postedAt - a.postedAt);
}
