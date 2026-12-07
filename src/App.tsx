import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { GlobalSearchModal } from './components/GlobalSearchModal';
import { HomePage } from './pages/HomePage';
import { CatalogPage } from './pages/CatalogPage';
import { CategoriesPage } from './pages/CategoriesPage';
import { ProductionDetailPage } from './pages/ProductionDetailPage';
import { ChapterEpisodeReaderPage } from './pages/ChapterEpisodeReaderPage';
import { AuthorsPage } from './pages/AuthorsPage';
import { AuthorDetailPage } from './pages/AuthorDetailPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { SubmitProjectPage } from './pages/SubmitProjectPage';
import { ConfiguracoesPage } from './pages/ConfiguracoesPage';
import { CommunityPage } from './pages/CommunityPage';
import { CommunityStoryDetailPage } from './pages/CommunityStoryDetailPage';
import { SalaDeImprensaPage } from './pages/SalaDeImprensaPage';
import { VemAiPage } from './pages/VemAiPage';
import { ProductionCategory } from './types';
import { ManagerProvider, useManager } from './utils/managerAuth';
import { ManagerModal, ManagerFloatingBar } from './components/ManagerModal';

function AppContent() {
  const [currentPath, setCurrentPath] = useState<string>(() => {
    return window.location.pathname || '/';
  });
  const [searchOpen, setSearchOpen] = useState(false);
  const { openManagerModal } = useManager();

  // Sync with browser back/forward buttons
  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname || '/');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Check direct /gerenciador route
  useEffect(() => {
    if (currentPath === '/gerenciador' || currentPath === '/admin') {
      openManagerModal();
    }
  }, [currentPath, openManagerModal]);

  // Navigation function
  const navigate = (path: string) => {
    if (path === currentPath) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    window.history.pushState({}, '', path);
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Route matcher
  const renderCurrentRoute = () => {
    // Extract pathname and query
    const [pathOnly, searchParamsString] = currentPath.split('?');
    const searchParams = new URLSearchParams(searchParamsString || '');

    // 1. Home (or /gerenciador /admin shortcut)
    if (pathOnly === '/' || pathOnly === '' || pathOnly === '/gerenciador' || pathOnly === '/admin') {
      return <HomePage onNavigate={navigate} />;
    }

    // 2. Chapter / Episode Reader: /webs/:productionSlug/:chapterSlug
    // Pattern: /webs/slug-of-work/capitulo-01 or episodio-01
    const chapterMatch = pathOnly.match(/^\/webs\/([^/]+)\/([^/]+)$/);
    if (chapterMatch) {
      const [, productionSlug, chapterSlug] = chapterMatch;
      return (
        <ChapterEpisodeReaderPage
          productionSlug={productionSlug}
          chapterSlug={chapterSlug}
          onNavigate={navigate}
        />
      );
    }

    // Direct shortcut for /rasga-mortalha-2
    if (pathOnly === '/rasga-mortalha-2') {
      return <ProductionDetailPage key="rasga-mortalha-2" slug="rasga-mortalha-2" onNavigate={navigate} />;
    }
    const rasgaChapterMatch = pathOnly.match(/^\/rasga-mortalha-2\/([^/]+)$/);
    if (rasgaChapterMatch) {
      const [, chapterSlug] = rasgaChapterMatch;
      return (
        <ChapterEpisodeReaderPage
          productionSlug="rasga-mortalha-2"
          chapterSlug={chapterSlug}
          onNavigate={navigate}
        />
      );
    }

    // Direct shortcut for /caminho-ao-poder
    if (pathOnly === '/caminho-ao-poder') {
      return <ProductionDetailPage key="caminho-ao-poder" slug="caminho-ao-poder" onNavigate={navigate} />;
    }
    const caminhoChapterMatch = pathOnly.match(/^\/caminho-ao-poder\/([^/]+)$/);
    if (caminhoChapterMatch) {
      const [, chapterSlug] = caminhoChapterMatch;
      return (
        <ChapterEpisodeReaderPage
          productionSlug="caminho-ao-poder"
          chapterSlug={chapterSlug}
          onNavigate={navigate}
        />
      );
    }

    // Direct shortcut for /cold-case-brasil
    if (pathOnly === '/cold-case-brasil') {
      return <ProductionDetailPage key="cold-case-brasil" slug="cold-case-brasil" onNavigate={navigate} />;
    }
    const coldCaseChapterMatch = pathOnly.match(/^\/cold-case-brasil\/([^/]+)$/);
    if (coldCaseChapterMatch) {
      const [, chapterSlug] = coldCaseChapterMatch;
      return (
        <ChapterEpisodeReaderPage
          productionSlug="cold-case-brasil"
          chapterSlug={chapterSlug}
          onNavigate={navigate}
        />
      );
    }

    // Direct shortcut for /451
    if (pathOnly === '/451') {
      return <ProductionDetailPage key="451" slug="451" onNavigate={navigate} />;
    }
    const match451Chapter = pathOnly.match(/^\/451\/([^/]+)$/);
    if (match451Chapter) {
      const [, chapterSlug] = match451Chapter;
      return (
        <ChapterEpisodeReaderPage
          productionSlug="451"
          chapterSlug={chapterSlug}
          onNavigate={navigate}
        />
      );
    }

    // Direct shortcuts for /medusa-a-maldicao-de-atena and /a-maldicao-de-atena
    if (pathOnly === '/medusa-a-maldicao-de-atena' || pathOnly === '/a-maldicao-de-atena') {
      return <ProductionDetailPage key="medusa-a-maldicao-de-atena" slug="medusa-a-maldicao-de-atena" onNavigate={navigate} />;
    }
    const medusaChapterMatch = pathOnly.match(/^\/(?:medusa-a-maldicao-de-atena|a-maldicao-de-atena)\/([^/]+)$/);
    if (medusaChapterMatch) {
      const [, chapterSlug] = medusaChapterMatch;
      return (
        <ChapterEpisodeReaderPage
          productionSlug="medusa-a-maldicao-de-atena"
          chapterSlug={chapterSlug}
          onNavigate={navigate}
        />
      );
    }

    // Direct shortcuts for /pandorum
    if (pathOnly === '/pandorum') {
      return <ProductionDetailPage key="pandorum" slug="pandorum" onNavigate={navigate} />;
    }
    const pandorumChapterMatch = pathOnly.match(/^\/pandorum\/([^/]+)$/);
    if (pandorumChapterMatch) {
      const [, chapterSlug] = pandorumChapterMatch;
      return (
        <ChapterEpisodeReaderPage
          productionSlug="pandorum"
          chapterSlug={chapterSlug}
          onNavigate={navigate}
        />
      );
    }

    // Direct shortcuts for /pandorum-2 and /pandorum2
    if (pathOnly === '/pandorum-2' || pathOnly === '/pandorum2') {
      return <ProductionDetailPage key="pandorum-2" slug="pandorum-2" onNavigate={navigate} />;
    }
    const pandorum2ChapterMatch = pathOnly.match(/^\/(?:pandorum-2|pandorum2)\/([^/]+)$/);
    if (pandorum2ChapterMatch) {
      const [, chapterSlug] = pandorum2ChapterMatch;
      return (
        <ChapterEpisodeReaderPage
          productionSlug="pandorum-2"
          chapterSlug={chapterSlug}
          onNavigate={navigate}
        />
      );
    }

    // Direct shortcuts for /a-santa-do-pau-oco and /santa-do-pau-oco
    if (pathOnly === '/a-santa-do-pau-oco' || pathOnly === '/santa-do-pau-oco') {
      return <ProductionDetailPage key="a-santa-do-pau-oco" slug="a-santa-do-pau-oco" onNavigate={navigate} />;
    }
    const santaChapterMatch = pathOnly.match(/^\/(?:a-santa-do-pau-oco|santa-do-pau-oco)\/([^/]+)$/);
    if (santaChapterMatch) {
      const [, chapterSlug] = santaChapterMatch;
      return (
        <ChapterEpisodeReaderPage
          productionSlug="a-santa-do-pau-oco"
          chapterSlug={chapterSlug}
          onNavigate={navigate}
        />
      );
    }

    // Direct shortcuts for /homem-com-h
    if (pathOnly === '/homem-com-h') {
      return <ProductionDetailPage key="homem-com-h" slug="homem-com-h" onNavigate={navigate} />;
    }
    const homemChapterMatch = pathOnly.match(/^\/homem-com-h\/([^/]+)$/);
    if (homemChapterMatch) {
      const [, chapterSlug] = homemChapterMatch;
      return (
        <ChapterEpisodeReaderPage
          productionSlug="homem-com-h"
          chapterSlug={chapterSlug}
          onNavigate={navigate}
        />
      );
    }

    // Direct shortcuts for /o-suplicio
    if (pathOnly === '/o-suplicio') {
      return <ProductionDetailPage key="o-suplicio" slug="o-suplicio" onNavigate={navigate} />;
    }
    const suplicioChapterMatch = pathOnly.match(/^\/o-suplicio\/([^/]+)$/);
    if (suplicioChapterMatch) {
      const [, chapterSlug] = suplicioChapterMatch;
      return (
        <ChapterEpisodeReaderPage
          productionSlug="o-suplicio"
          chapterSlug={chapterSlug}
          onNavigate={navigate}
        />
      );
    }

    // Direct shortcuts for /ponto-fraco
    if (pathOnly === '/ponto-fraco') {
      return <ProductionDetailPage key="ponto-fraco" slug="ponto-fraco" onNavigate={navigate} />;
    }
    const pontoFracoChapterMatch = pathOnly.match(/^\/ponto-fraco\/([^/]+)$/);
    if (pontoFracoChapterMatch) {
      const [, chapterSlug] = pontoFracoChapterMatch;
      return (
        <ChapterEpisodeReaderPage
          productionSlug="ponto-fraco"
          chapterSlug={chapterSlug}
          onNavigate={navigate}
        />
      );
    }

    // Direct shortcuts for /sena
    if (pathOnly === '/sena') {
      return <ProductionDetailPage key="sena" slug="sena" onNavigate={navigate} />;
    }
    const senaChapterMatch = pathOnly.match(/^\/sena\/([^/]+)$/);
    if (senaChapterMatch) {
      const [, chapterSlug] = senaChapterMatch;
      return (
        <ChapterEpisodeReaderPage
          productionSlug="sena"
          chapterSlug={chapterSlug}
          onNavigate={navigate}
        />
      );
    }

    // Direct shortcuts for /infidelidade
    if (pathOnly === '/infidelidade') {
      return <ProductionDetailPage key="infidelidade" slug="infidelidade" onNavigate={navigate} />;
    }
    const infidelidadeChapterMatch = pathOnly.match(/^\/infidelidade\/([^/]+)$/);
    if (infidelidadeChapterMatch) {
      const [, chapterSlug] = infidelidadeChapterMatch;
      return (
        <ChapterEpisodeReaderPage
          productionSlug="infidelidade"
          chapterSlug={chapterSlug}
          onNavigate={navigate}
        />
      );
    }

    // Direct shortcuts for /nada-alem-do-seu-amor
    if (pathOnly === '/nada-alem-do-seu-amor') {
      return <ProductionDetailPage key="nada-alem-do-seu-amor" slug="nada-alem-do-seu-amor" onNavigate={navigate} />;
    }
    const nadaAlemChapterMatch = pathOnly.match(/^\/nada-alem-do-seu-amor\/([^/]+)$/);
    if (nadaAlemChapterMatch) {
      const [, chapterSlug] = nadaAlemChapterMatch;
      return (
        <ChapterEpisodeReaderPage
          productionSlug="nada-alem-do-seu-amor"
          chapterSlug={chapterSlug}
          onNavigate={navigate}
        />
      );
    }

    // Direct shortcuts for /socio-do-amor
    if (pathOnly === '/socio-do-amor') {
      return <ProductionDetailPage key="socio-do-amor" slug="socio-do-amor" onNavigate={navigate} />;
    }
    const socioDoAmorChapterMatch = pathOnly.match(/^\/socio-do-amor\/([^/]+)$/);
    if (socioDoAmorChapterMatch) {
      const [, chapterSlug] = socioDoAmorChapterMatch;
      return (
        <ChapterEpisodeReaderPage
          productionSlug="socio-do-amor"
          chapterSlug={chapterSlug}
          onNavigate={navigate}
        />
      );
    }

    // Direct shortcut for /o-natal-que-ficou
    if (pathOnly === '/o-natal-que-ficou') {
      return <ProductionDetailPage key="o-natal-que-ficou" slug="o-natal-que-ficou" onNavigate={navigate} />;
    }
    const natalChapterMatch = pathOnly.match(/^\/o-natal-que-ficou\/([^/]+)$/);
    if (natalChapterMatch) {
      const [, chapterSlug] = natalChapterMatch;
      return (
        <ChapterEpisodeReaderPage
          productionSlug="o-natal-que-ficou"
          chapterSlug={chapterSlug}
          onNavigate={navigate}
        />
      );
    }

    // 3. Production Detail: /webs/:slug
    const productionMatch = pathOnly.match(/^\/webs\/([^/]+)$/);
    if (productionMatch) {
      const [, slug] = productionMatch;
      return <ProductionDetailPage key={slug} slug={slug} onNavigate={navigate} />;
    }

    // 4. Catalog: /webs
    if (pathOnly === '/webs') {
      const catParam = searchParams.get('categoria') as ProductionCategory | null;
      return <CatalogPage onNavigate={navigate} initialCategory={catParam || undefined} />;
    }

    // Community Episode Reader: /comunidade/:slug/:chapterSlug
    const communityEpisodeMatch = pathOnly.match(/^\/comunidade\/([^/]+)\/([^/]+)$/);
    if (communityEpisodeMatch) {
      const [, prodSlug, chSlug] = communityEpisodeMatch;
      return (
        <ChapterEpisodeReaderPage
          productionSlug={prodSlug}
          chapterSlug={chSlug}
          onNavigate={navigate}
        />
      );
    }

    // Community Story Detail: /comunidade/:slug
    const communityStoryMatch = pathOnly.match(/^\/comunidade\/([^/]+)$/);
    if (communityStoryMatch) {
      const [, slug] = communityStoryMatch;
      return <CommunityStoryDetailPage key={slug} slug={slug} onNavigate={navigate} />;
    }

    // Community Home: /comunidade
    if (pathOnly === '/comunidade') {
      return <CommunityPage onNavigate={navigate} />;
    }

    // 5. Categories: /categorias
    if (pathOnly === '/categorias') {
      return <CategoriesPage onNavigate={navigate} />;
    }

    // 6. Author Detail: /autores/:authorSlug
    const authorMatch = pathOnly.match(/^\/autores\/([^/]+)$/);
    if (authorMatch) {
      const [, authorSlug] = authorMatch;
      return <AuthorDetailPage slug={authorSlug} onNavigate={navigate} />;
    }

    // 7. Authors List: /autores
    if (pathOnly === '/autores') {
      return <AuthorsPage onNavigate={navigate} />;
    }

    // 8. About: /sobre
    if (pathOnly === '/sobre') {
      return <AboutPage onNavigate={navigate} />;
    }

    // 9. Contact: /contato
    if (pathOnly === '/contato') {
      return <ContactPage />;
    }

    // 10. Submit Project: /envie-seu-projeto
    if (pathOnly === '/envie-seu-projeto') {
      return <SubmitProjectPage />;
    }

    // 11. Sala de Imprensa: /sala-de-imprensa, /imprensa, /press
    if (pathOnly === '/sala-de-imprensa' || pathOnly === '/imprensa' || pathOnly === '/press') {
      return <SalaDeImprensaPage onNavigate={navigate} />;
    }

    // 12. Vem Aí: /vem-ai, /vem-aí, /vemai
    if (pathOnly === '/vem-ai' || pathOnly === '/vem-a%C3%AD' || pathOnly === '/vem-aí' || pathOnly === '/vemai') {
      return <VemAiPage onNavigate={navigate} />;
    }

    // 13. Configurations & Covers: /configuracoes & /configuracao
    if (pathOnly === '/configuracoes' || pathOnly === '/configuracao') {
      return <ConfiguracoesPage onNavigate={navigate} />;
    }

    // Fallback: 404
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
        <h2 className="text-3xl font-black text-slate-900 font-brand mb-2">Página Não Encontrada</h2>
        <p className="text-sm text-slate-600 mb-6 max-w-md">
          O endereço solicitado não pertence à grade de programação oficial do Estúdio Webs.
        </p>
        <button
          onClick={() => navigate('/')}
          className="px-6 py-2.5 rounded-xl bg-[#D80050] hover:bg-[#be0044] text-white text-xs font-bold uppercase tracking-wider transition shadow-md shadow-[#D80050]/20"
        >
          Voltar para a Página Inicial
        </button>
      </div>
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F5F5] text-slate-800">
      {/* Broadcast Header */}
      <Header
        currentPath={currentPath}
        onNavigate={navigate}
        onOpenSearch={() => setSearchOpen(true)}
      />

      {/* Main View Router */}
      <main className="flex-1">{renderCurrentRoute()}</main>

      {/* Global Broadcast Search Modal */}
      <GlobalSearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onNavigate={navigate}
      />

      {/* Broadcast Footer */}
      <Footer onNavigate={navigate} />

      {/* Manager Panel & Floating Bar */}
      <ManagerModal onNavigate={navigate} />
      <ManagerFloatingBar onNavigate={navigate} />
    </div>
  );
}

export function App() {
  return (
    <ManagerProvider>
      <AppContent />
    </ManagerProvider>
  );
}

export default App;
