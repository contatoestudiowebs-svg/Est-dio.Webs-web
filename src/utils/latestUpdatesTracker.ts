import { PRODUCTIONS_DATA } from '../data/productions';
import { ChapterEpisode, WebProduction } from '../types';

export const MAX_LATEST_UPDATES = 10;

const TRACKER_STORAGE_KEY = 'estudiowebs_updates_tracker_v1';

// Baseline count of available chapters/episodes (with PDF pages or PDF URL) at current release.
// Whenever a production gains new chapters/episodes above this baseline (or a new production is added),
// it is automatically promoted to the top of Últimas Atualizações.
const BASELINE_AVAILABLE_COUNTS: Record<string, number> = {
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

interface SnapshotEntry {
  count: number;
  lastNumber: number;
  lastSlug: string;
  updatedAt: number;
}

export interface LatestUpdateItem {
  production: WebProduction;
  episode: ChapterEpisode;
  availableCount: number;
  updatedAt: number;
}

function readSnapshot(): Record<string, SnapshotEntry> {
  try {
    const raw = localStorage.getItem(TRACKER_STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function writeSnapshot(snapshot: Record<string, SnapshotEntry>): void {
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
  const nextSnapshot: Record<string, SnapshotEntry> = { ...prevSnapshot };
  const now = Date.now();
  let snapshotChanged = false;

  const items: LatestUpdateItem[] = [];

  for (let i = 0; i < productions.length; i++) {
    const production = productions[i];
    const available = production.episodes.filter(
      (ep) => (ep.pdfPages && ep.pdfPages.length > 0) || Boolean(ep.pdfUrl)
    );
    if (available.length === 0) continue;

    const latestEpisode = available[available.length - 1];
    const prev = prevSnapshot[production.slug];
    const baselineCount = BASELINE_AVAILABLE_COUNTS[production.slug] ?? 0;
    const isNewOrUpdatedBeyondBaseline = available.length > baselineCount;

    let updatedAt: number;

    if (prev) {
      const changedSinceVisit =
        available.length > prev.count ||
        latestEpisode.slug !== prev.lastSlug ||
        latestEpisode.number !== prev.lastNumber;

      if (changedSinceVisit) {
        updatedAt = now + i;
        snapshotChanged = true;
      } else {
        updatedAt = prev.updatedAt;
      }
    } else if (isNewOrUpdatedBeyondBaseline) {
      // Newly released chapters/episodes or newly added production since baseline
      updatedAt = now + (available.length - baselineCount) * 1000 + (productions.length - i);
      snapshotChanged = true;
    } else {
      const rank = rankMap.get(production.slug) ?? 999;
      updatedAt = now - (rank + 1) * 60_000;
      snapshotChanged = true;
    }

    nextSnapshot[production.slug] = {
      count: available.length,
      lastNumber: latestEpisode.number,
      lastSlug: latestEpisode.slug,
      updatedAt,
    };

    items.push({
      production,
      episode: latestEpisode,
      availableCount: available.length,
      updatedAt,
    });
  }

  if (snapshotChanged) {
    writeSnapshot(nextSnapshot);
  }

  return items.sort((a, b) => b.updatedAt - a.updatedAt);
}
