import { ChapterEpisode } from '../types';
import { O_NATAL_QUE_FICOU_EPISODE_01_PAGES } from './oNatalQueFicouEpisodes/episode01';
import { O_NATAL_QUE_FICOU_EPISODE_02_PAGES } from './oNatalQueFicouEpisodes/episode02';

interface ONatalQueFicouEpisodeDef {
  number: number;
  label: string;
  slug: string;
  title: string;
  summary: string;
  pages: string[];
  pdfUrl: string;
}

const O_NATAL_QUE_FICOU_RAW: ONatalQueFicouEpisodeDef[] = [
  {
    number: 1,
    label: 'Episódio 01',
    slug: 'episodio-01',
    title: 'Episódio 01',
    summary:
      'Gabriel comemora a conquista da casa própria e prepara uma noite especial para receber os pais em seu primeiro Natal no novo lar. Helena e Roberto ficam emocionados com a realização do filho e prometem chegar para a ceia. Enquanto Gabriel finaliza os preparativos, uma ligação inesperada anuncia um grave acidente de carro envolvendo seus pais. No hospital, ele recebe a notícia devastadora de que os dois não sobreviveram.',
    pages: O_NATAL_QUE_FICOU_EPISODE_01_PAGES,
    pdfUrl: '/assets/aistudio/O_Natal_que_Ficou.EP.01.docx_6196cc4a.pdf',
  },
  {
    number: 2,
    label: 'Episódio 02',
    slug: 'episodio-02',
    title: 'Episódio 02',
    summary:
      'Gabriel participa do velório e enterro dos pais, muito comovido e triste. Ao voltar para casa no carro do namorado, ele vê um abrigo de idosos. Ao conhecer a realidade de um abrigo de idosos, ele se sensibiliza com a solidão dos moradores e decide transformar sua dor em solidariedade. Gabriel faz uma doação financeira, organiza a entrega de presentes e passa a colaborar nas atividades do abrigo. Na noite de Natal, ao lado dos idosos, ele compreende que, mesmo diante de uma perda irreparável, ainda é possível espalhar amor e esperança.',
    pages: O_NATAL_QUE_FICOU_EPISODE_02_PAGES,
    pdfUrl: '/assets/aistudio/O_Natal_que_Ficou.EP.02.docx_d99e6656.pdf',
  },
];

export const O_NATAL_QUE_FICOU_EPISODES: ChapterEpisode[] = O_NATAL_QUE_FICOU_RAW.map((ep) => ({
  number: ep.number,
  label: ep.label,
  slug: ep.slug,
  title: ep.title,
  summary: ep.summary,
  content: ep.pages.join('\n\n--- PÁGINA SEGUINTE ---\n\n'),
  pdfPages: ep.pages,
  pdfUrl: ep.pdfUrl,
}));
