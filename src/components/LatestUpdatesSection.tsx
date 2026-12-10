import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Check,
  Clock,
  FileText,
  Film,
  Headphones,
  Sparkles,
} from 'lucide-react';
import { PRODUCTIONS_DATA } from '../data/productions';
import { useProductionCover } from '../utils/imageManager';
import {
  getLatestAvailableUpdates,
  LatestUpdateItem,
  MAX_LATEST_UPDATES,
} from '../utils/latestUpdatesTracker';
import { formatReadingTime } from '../utils/readingTime';

interface LatestUpdatesSectionProps {
  onNavigate: (path: string) => void;
}

type UpdatesTab = 'all' | 'novelas' | 'series' | 'especiais';

function LatestUpdateCard({
  item,
  onNavigate,
}: {
  item: LatestUpdateItem;
  onNavigate: (path: string) => void;
}) {
  const { production, episode } = item;
  const coverUrl = useProductionCover(production.slug, production.coverImage);
  const [imgError, setImgError] = useState(false);

  const isEspecial = production.category === 'Especial';
  const isSerie = production.category === 'Web série';
  const usesEpisodes = production.unitType === 'episódios';
  const unitStatusLabel = usesEpisodes ? 'Episódio postado' : 'Capítulo postado';

  const episodeDisplayTitle =
    episode.title && episode.title !== episode.label
      ? episode.title
      : episode.label;

  const targetChapterPath = `/webs/${production.slug}/${episode.slug}`;
  const pageCount = episode.pdfPages?.length ?? 0;

  return (
    <article
      onClick={() => onNavigate(targetChapterPath)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onNavigate(targetChapterPath);
        }
      }}
      role="button"
      tabIndex={0}
      aria-label={`Ler ${episode.label} de ${production.title}`}
      className="group bg-white hover:bg-slate-50/70 rounded-2xl border border-slate-200/90 hover:border-slate-300 p-4 sm:p-5 flex flex-col justify-between gap-4 transition-all duration-150 shadow-2xs hover:shadow-md cursor-pointer focus:outline-none"
    >
      <div className="flex items-start gap-4 min-w-0">
        {/* Cover Thumbnail */}
        <div className="w-16 sm:w-20 aspect-[2/3] rounded-xl overflow-hidden bg-slate-900 border border-slate-200 shrink-0">
          {coverUrl && !imgError ? (
            <img
              src={coverUrl}
              alt={`Capa de ${production.title}`}
              onError={() => setImgError(true)}
              referrerPolicy="no-referrer"
              loading="lazy"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-slate-400">
              {usesEpisodes ? (
                <Film className="w-5 h-5" />
              ) : (
                <BookOpen className="w-5 h-5" />
              )}
            </div>
          )}
        </div>

        {/* Posted Episode / Chapter Details */}
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] font-bold">
            <span
              className={
                isEspecial
                  ? 'text-amber-700 uppercase tracking-wider'
                  : isSerie
                  ? 'text-blue-600 uppercase tracking-wider'
                  : 'text-[#D80050] uppercase tracking-wider'
              }
            >
              {production.category}
            </span>
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <span className="inline-flex items-center gap-1 text-emerald-700">
              <Check className="w-3 h-3 text-emerald-600" />
              <span>{unitStatusLabel}</span>
            </span>
          </div>

          {/* Episode / Chapter Primary Title */}
          <h3 className="mt-1 text-sm sm:text-base font-black text-slate-950 group-hover:text-[#D80050] font-brand leading-snug line-clamp-2 transition-colors">
            {episodeDisplayTitle} — {production.title}
          </h3>

          {/* Author & Link to Production */}
          <div className="mt-0.5 flex items-center gap-2">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onNavigate(`/webs/${production.slug}`);
              }}
              className="text-left text-xs font-semibold text-slate-500 hover:text-slate-950 transition-colors truncate cursor-pointer"
              title={`Abrir página de ${production.title}`}
            >
              Por {production.author}
            </button>
          </div>

          {episode.summary && (
            <p className="mt-1.5 text-xs text-slate-600 font-reading line-clamp-2 leading-relaxed">
              {episode.summary}
            </p>
          )}
        </div>
      </div>

      {/* Card Footer: Episode Metadata + Direct Reader/Audio/PDF Actions */}
      <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-[11px] font-semibold text-slate-500 tabular-nums">
          <span className="inline-flex items-center gap-1">
            <Clock className="w-3 h-3 text-slate-400" />
            <span>{formatReadingTime(episode, production.category)}</span>
          </span>
          {pageCount > 0 && (
            <>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span>{pageCount} páginas</span>
            </>
          )}
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onNavigate(`${targetChapterPath}?audio=true`);
            }}
            title="Ouvir leitura em áudio"
            className="px-2.5 py-1.5 rounded-lg border border-slate-200 hover:border-blue-600 bg-white text-slate-700 hover:text-blue-600 text-[11px] font-bold inline-flex items-center gap-1 transition-colors cursor-pointer whitespace-nowrap"
          >
            <Headphones className="w-3 h-3" />
            <span>Ouvir</span>
          </button>

          {episode.pdfUrl && (
            <a
              href={episode.pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              title="Abrir arquivo PDF original"
              className="px-2.5 py-1.5 rounded-lg border border-slate-200 hover:border-[#D80050] bg-white text-slate-700 hover:text-[#D80050] text-[11px] font-bold inline-flex items-center gap-1 transition-colors whitespace-nowrap"
            >
              <FileText className="w-3 h-3 text-[#D80050]" />
              <span>PDF</span>
            </a>
          )}

          <span className="px-3 py-1.5 rounded-lg bg-slate-950 group-hover:bg-[#D80050] text-white text-[11px] font-bold inline-flex items-center gap-1 transition-colors whitespace-nowrap">
            <span>Ler</span>
            <ArrowRight className="w-3 h-3" />
          </span>
        </div>
      </div>
    </article>
  );
}

export function LatestUpdatesSection({ onNavigate }: LatestUpdatesSectionProps) {
  const [activeTab, setActiveTab] = useState<UpdatesTab>('all');
  const [refreshTick, setRefreshTick] = useState(0);

  // Automatically refresh if catalog or storage updates occur
  useEffect(() => {
    const refresh = () => setRefreshTick((prev) => prev + 1);
    window.addEventListener('productions_updated', refresh);
    window.addEventListener('storage', refresh);
    return () => {
      window.removeEventListener('productions_updated', refresh);
      window.removeEventListener('storage', refresh);
    };
  }, []);

  const allAvailableUpdates = useMemo<LatestUpdateItem[]>(() => {
    return getLatestAvailableUpdates(PRODUCTIONS_DATA);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [refreshTick]);

  const topAllUpdates = useMemo(
    () => allAvailableUpdates.slice(0, MAX_LATEST_UPDATES),
    [allAvailableUpdates]
  );

  const novelasUpdates = useMemo(
    () =>
      allAvailableUpdates
        .filter((u) => u.production.category === 'Web novela')
        .slice(0, MAX_LATEST_UPDATES),
    [allAvailableUpdates]
  );

  const seriesUpdates = useMemo(
    () =>
      allAvailableUpdates
        .filter((u) => u.production.category === 'Web série')
        .slice(0, MAX_LATEST_UPDATES),
    [allAvailableUpdates]
  );

  const especiaisUpdates = useMemo(
    () =>
      allAvailableUpdates
        .filter((u) => u.production.category === 'Especial')
        .slice(0, MAX_LATEST_UPDATES),
    [allAvailableUpdates]
  );

  const visibleUpdates = useMemo(() => {
    if (activeTab === 'novelas') return novelasUpdates;
    if (activeTab === 'series') return seriesUpdates;
    if (activeTab === 'especiais') return especiaisUpdates;
    return topAllUpdates;
  }, [activeTab, topAllUpdates, novelasUpdates, seriesUpdates, especiaisUpdates]);

  if (topAllUpdates.length === 0) return null;

  return (
    <section
      aria-labelledby="ultimas-atualizacoes-heading"
      className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pb-12 sm:pb-16"
    >
      <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 lg:p-10 shadow-xs">
        {/* Section Header + Category Filter Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-6 mb-7 border-b border-slate-200/80">
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#D80050] inline-flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Atualização Automática · Últimos {MAX_LATEST_UPDATES} Postados</span>
            </span>
            <h2
              id="ultimas-atualizacoes-heading"
              className="mt-1.5 text-2xl sm:text-3xl font-black text-slate-950 font-brand tracking-tight"
            >
              Últimas Atualizações
            </h2>
            <p className="mt-1.5 text-xs sm:text-sm text-slate-600 font-reading max-w-2xl">
              Os {MAX_LATEST_UPDATES} últimos capítulos e episódios postados e liberados para leitura no Estúdio Webs.
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex items-center flex-wrap gap-1.5 p-1.5 rounded-2xl bg-slate-100 border border-slate-200 self-start lg:self-auto">
            <button
              type="button"
              onClick={() => setActiveTab('all')}
              className={`px-4 py-2 rounded-xl text-xs font-extrabold uppercase tracking-wider transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === 'all'
                  ? 'bg-slate-950 text-white shadow-xs'
                  : 'text-slate-700 hover:text-slate-950'
              }`}
            >
              Todos ({topAllUpdates.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('novelas')}
              className={`px-4 py-2 rounded-xl text-xs font-extrabold uppercase tracking-wider transition-colors inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                activeTab === 'novelas'
                  ? 'bg-[#D80050] text-white shadow-xs'
                  : 'text-slate-700 hover:text-slate-950'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Capítulos ({novelasUpdates.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('series')}
              className={`px-4 py-2 rounded-xl text-xs font-extrabold uppercase tracking-wider transition-colors inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                activeTab === 'series'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-700 hover:text-slate-950'
              }`}
            >
              <Film className="w-3.5 h-3.5" />
              <span>Séries ({seriesUpdates.length})</span>
            </button>
            {especiaisUpdates.length > 0 && (
              <button
                type="button"
                onClick={() => setActiveTab('especiais')}
                className={`px-4 py-2 rounded-xl text-xs font-extrabold uppercase tracking-wider transition-colors inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                  activeTab === 'especiais'
                    ? 'bg-amber-600 text-white shadow-xs'
                    : 'text-slate-700 hover:text-slate-950'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Especiais ({especiaisUpdates.length})</span>
              </button>
            )}
          </div>
        </div>

        {/* Updates Grid (2 balanced columns for up to 10 posted episodes/chapters) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {visibleUpdates.map((item) => (
            <LatestUpdateCard
              key={`${item.production.slug}-${item.episode.slug}`}
              item={item}
              onNavigate={onNavigate}
            />
          ))}
        </div>

        {/* Clean Catalog Link Footer */}
        <div className="mt-7 pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs font-semibold text-slate-500">
            Exibindo os {MAX_LATEST_UPDATES} episódios e capítulos mais recentes · Atualizado automaticamente a cada nova postagem
          </span>
          <button
            type="button"
            onClick={() => onNavigate('/webs')}
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#D80050] hover:text-slate-950 transition-colors cursor-pointer"
          >
            <span>Explorar todo o catálogo</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
}
