import React, { useState, useMemo } from 'react';
import {
  Search,
  BookMarked,
  Lightbulb,
  X,
  ArrowUpRight,
  Compass,
} from 'lucide-react';
import { Language } from '../types';
import {
  GLOSSARY_CATEGORIES,
  GLOSSARY_TERMS,
  GlossaryCategory,
  GlossaryTerm,
} from '../data/glossaryData';
import { tText } from '../data/curriculum';

function getCategoryLabel(cat: GlossaryCategory, lang: Language): string {
  const found = GLOSSARY_CATEGORIES.find((c) => c.id === cat);
  return found ? found[lang] : cat;
}

// ============================================================================
// 1. FULL TAB: "GLOSARIO & RECURSOS" (A–Z + SEARCH + CATEGORIES)
// ============================================================================
interface GlossaryPageProps {
  lang: Language;
  onJumpToChapter: (chapterId: number) => void;
}

export const GlossaryPage: React.FC<GlossaryPageProps> = ({
  lang,
  onJumpToChapter,
}) => {
  const [query, setQuery] = useState('');
  const [selectedCat, setSelectedCat] = useState<'all' | GlossaryCategory>('all');
  const [selectedLetter, setSelectedLetter] = useState<string>('ALL');

  const sortedTerms = useMemo(() => {
    return [...GLOSSARY_TERMS].sort((a, b) =>
      a.term[lang].localeCompare(b.term[lang], lang)
    );
  }, [lang]);

  const availableLetters = useMemo(() => {
    const set = new Set<string>();
    sortedTerms.forEach((t) => {
      const first = t.term[lang].trim().charAt(0).toUpperCase();
      if (/[A-Z0-9]/.test(first)) {
        set.add(/[0-9]/.test(first) ? '#' : first);
      }
    });
    return Array.from(set).sort();
  }, [sortedTerms, lang]);

  const filteredTerms = useMemo(() => {
    const q = query.trim().toLowerCase();
    return sortedTerms.filter((item) => {
      if (selectedCat !== 'all' && item.category !== selectedCat) return false;
      if (selectedLetter !== 'ALL') {
        const first = item.term[lang].trim().charAt(0).toUpperCase();
        const normalizedFirst = /[0-9]/.test(first) ? '#' : first;
        if (normalizedFirst !== selectedLetter) return false;
      }
      if (!q) return true;
      return (
        item.term[lang].toLowerCase().includes(q) ||
        item.shortLabel[lang].toLowerCase().includes(q) ||
        item.definition[lang].toLowerCase().includes(q) ||
        item.example[lang].toLowerCase().includes(q)
      );
    });
  }, [sortedTerms, selectedCat, selectedLetter, query, lang]);

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="rounded-2xl bg-[#111520] border border-[#202637] p-6 sm:p-7 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5 max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#F25100] tracking-wide">
              <BookMarked className="w-4 h-4 shrink-0" />
              <span>
                {lang === 'es'
                  ? `DICCIONARIO EJECUTIVO DE LA INDUSTRIA MUSICAL · ${GLOSSARY_TERMS.length} CONCEPTOS CLAVE`
                  : `EXECUTIVE MUSIC INDUSTRY DICTIONARY · ${GLOSSARY_TERMS.length} CORE CONCEPTS`}
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-[#f8fafc]">
              {lang === 'es'
                ? 'Glosario A–Z & Recursos Aplicados para Músicos'
                : 'A–Z Glossary & Applied Resources for Musicians'}
            </h1>
            <p className="text-sm text-[#94a3b8] leading-relaxed">
              {lang === 'es'
                ? 'Consulta en lenguaje directo cada sigla legal, métrica de anuncios, código de distribución y cláusula discográfica con ejemplos reales listos para aplicar a tu carrera.'
                : 'Look up every legal acronym, ad metric, distribution identifier, and record deal clause in plain language with practical real-world musician examples.'}
            </p>
          </div>

          {/* Instant Search Input */}
          <div className="w-full lg:w-96 shrink-0 relative">
            <Search className="w-4 h-4 text-[#F25100] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                lang === 'es'
                  ? 'Buscar sigla o concepto (ej. ISRC, Recoupment, CPM, SCD)...'
                  : 'Search acronym or term (e.g. ISRC, Recoupment, CPM, EPK)...'
              }
              className="w-full min-h-[46px] rounded-xl bg-[#090a0d] border border-[#202637] pl-10 pr-9 py-2.5 text-sm text-[#f8fafc] placeholder-[#94a3b8]/60 focus:border-[#F25100] focus:outline-none transition-colors"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#94a3b8] hover:text-[#f8fafc] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Buttons */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          {GLOSSARY_CATEGORIES.map((cat) => {
            const active = selectedCat === cat.id;
            const count =
              cat.id === 'all'
                ? GLOSSARY_TERMS.length
                : GLOSSARY_TERMS.filter((t) => t.category === cat.id).length;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCat(cat.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#F25100] border-[#F25100] text-white'
                    : 'bg-[#0c0e15] border-[#202637] text-[#94a3b8] hover:text-[#f8fafc] hover:border-[#334155]'
                }`}
              >
                {cat[lang]} ({count})
              </button>
            );
          })}
        </div>

        {/* A–Z Quick Index */}
        <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-[#202637]">
          <button
            type="button"
            onClick={() => setSelectedLetter('ALL')}
            className={`px-2.5 py-1 rounded-md text-xs font-bold transition-colors cursor-pointer ${
              selectedLetter === 'ALL'
                ? 'bg-[#F25100] text-white'
                : 'bg-[#090a0d] text-[#94a3b8] hover:text-[#f8fafc]'
            }`}
          >
            {lang === 'es' ? 'A–Z Todas' : 'A–Z All'}
          </button>
          {availableLetters.map((letter) => (
            <button
              key={letter}
              type="button"
              onClick={() => setSelectedLetter(letter)}
              className={`w-7 h-7 rounded-md font-mono-tabular text-xs font-bold transition-colors cursor-pointer flex items-center justify-center ${
                selectedLetter === letter
                  ? 'bg-[#F25100] text-white'
                  : 'bg-[#090a0d] border border-[#202637] text-[#94a3b8] hover:text-[#f8fafc] hover:border-[#334155]'
              }`}
            >
              {letter}
            </button>
          ))}
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between text-xs text-[#94a3b8] px-1">
        <span>
          {lang === 'es'
            ? `Mostrando ${filteredTerms.length} de ${GLOSSARY_TERMS.length} términos oficiales`
            : `Showing ${filteredTerms.length} of ${GLOSSARY_TERMS.length} official terms`}
        </span>
        {(query || selectedCat !== 'all' || selectedLetter !== 'ALL') && (
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setSelectedCat('all');
              setSelectedLetter('ALL');
            }}
            className="text-[#F25100] hover:underline font-semibold cursor-pointer"
          >
            {lang === 'es' ? 'Limpiar filtros' : 'Reset filters'}
          </button>
        )}
      </div>

      {/* Terms Grid */}
      {filteredTerms.length === 0 ? (
        <div className="rounded-2xl bg-[#111520] border border-[#202637] p-10 text-center space-y-3">
          <Compass className="w-8 h-8 text-[#F25100] mx-auto" />
          <p className="text-base font-bold text-[#f8fafc]">
            {lang === 'es'
              ? 'No se encontraron términos con ese filtro'
              : 'No matching glossary terms found'}
          </p>
          <p className="text-sm text-[#94a3b8]">
            {lang === 'es'
              ? 'Prueba buscando otra sigla (ej. ISRC, SCD, Split Sheet, CTR) o restablece las categorías.'
              : 'Try searching another keyword (e.g. ISRC, Split Sheet, CTR) or reset filters.'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filteredTerms.map((item) => (
            <article
              key={item.id}
              className="rounded-2xl bg-[#111520] border border-[#202637] p-6 flex flex-col justify-between gap-4 hover:border-[#334155] transition-colors"
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-bold text-[#F25100]">
                    {getCategoryLabel(item.category, lang)}
                  </span>
                  <div className="flex items-center gap-1.5 text-[#94a3b8]">
                    <span>{lang === 'es' ? 'Cap.:' : 'Ch.:'}</span>
                    {item.chapters.map((chNum, i) => (
                      <React.Fragment key={chNum}>
                        {i > 0 && <span>·</span>}
                        <button
                          type="button"
                          onClick={() => onJumpToChapter(chNum)}
                          className="font-mono-tabular font-bold text-[#f8fafc] hover:text-[#F25100] transition-colors cursor-pointer"
                          title={
                            lang === 'es'
                              ? `Ir al Capítulo 0${chNum}`
                              : `Go to Chapter 0${chNum}`
                          }
                        >
                          0{chNum}
                        </button>
                      </React.Fragment>
                    ))}
                  </div>
                </div>

                <h2 className="text-base sm:text-lg font-extrabold text-[#f8fafc] leading-snug">
                  {tText(item.term, lang)}
                </h2>

                <p className="text-sm text-[#cbd5e1] leading-relaxed">
                  {tText(item.definition, lang)}
                </p>
              </div>

              {/* Practical Musician Example Box */}
              <div className="rounded-xl bg-[#0c0e15] border border-[#202637] p-4 space-y-1.5">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#F25100]">
                  <Lightbulb className="w-3.5 h-3.5 shrink-0" />
                  <span>
                    {lang === 'es'
                      ? 'Ejemplo Práctico para un Músico'
                      : 'Practical Example for a Musician'}
                  </span>
                </div>
                <p className="text-xs sm:text-[13px] text-[#94a3b8] leading-relaxed tabular-nums">
                  {tText(item.example, lang)}
                </p>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};

// ============================================================================
// 2. QUICK GLOSSARY SLIDE-OVER DRAWER / MODAL (WITHOUT LOSING SCROLL POSITION)
// ============================================================================
interface QuickGlossaryDrawerProps {
  isOpen: boolean;
  lang: Language;
  initialChapterId?: number;
  onClose: () => void;
  onOpenFullGlossaryTab: () => void;
}

export const QuickGlossaryDrawer: React.FC<QuickGlossaryDrawerProps> = ({
  isOpen,
  lang,
  onClose,
  onOpenFullGlossaryTab,
}) => {
  const [search, setSearch] = useState('');
  const [cat, setCat] = useState<'all' | GlossaryCategory>('all');

  const results = useMemo(() => {
    const q = search.trim().toLowerCase();
    return GLOSSARY_TERMS.filter((item) => {
      if (cat !== 'all' && item.category !== cat) return false;
      if (!q) return true;
      return (
        item.term[lang].toLowerCase().includes(q) ||
        item.shortLabel[lang].toLowerCase().includes(q) ||
        item.definition[lang].toLowerCase().includes(q) ||
        item.example[lang].toLowerCase().includes(q)
      );
    });
  }, [search, cat, lang]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex justify-end no-print"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl h-full bg-[#111520] border-l border-[#202637] flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="p-5 border-b border-[#202637] space-y-4 bg-[#0c0e14]">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-bold text-[#F25100] tracking-wide">
                {lang === 'es' ? 'CONSULTA RÁPIDA SIN SALIR DEL CAPÍTULO' : 'QUICK IN-LESSON REFERENCE'}
              </p>
              <h2 className="text-lg font-extrabold text-[#f8fafc] mt-0.5">
                {lang === 'es' ? 'Glosario Ejecutivo A–Z' : 'Executive Glossary A–Z'}
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#111520] border border-[#202637] hover:border-[#F25100] text-xs font-semibold text-[#f8fafc] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4 text-[#F25100]" />
              <span>{lang === 'es' ? 'Cerrar' : 'Close'}</span>
            </button>
          </div>

          <div className="relative">
            <Search className="w-4 h-4 text-[#F25100] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              autoFocus
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={
                lang === 'es'
                  ? 'Escribe cualquier término (ej. CRM, ISRC, Recoupment, SCD)...'
                  : 'Type any term (e.g. CRM, ISRC, Recoupment, CPM)...'
              }
              className="w-full rounded-xl bg-[#090a0d] border border-[#202637] pl-10 pr-8 py-2.5 text-sm text-[#f8fafc] placeholder-[#94a3b8]/60 focus:border-[#F25100] focus:outline-none"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#94a3b8] hover:text-[#f8fafc] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap gap-1.5">
            {GLOSSARY_CATEGORIES.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setCat(c.id)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-colors cursor-pointer ${
                  cat === c.id
                    ? 'bg-[#F25100] border-[#F25100] text-white'
                    : 'bg-[#090a0d] border-[#202637] text-[#94a3b8] hover:text-[#f8fafc]'
                }`}
              >
                {c[lang]}
              </button>
            ))}
          </div>
        </div>

        {/* Scrollable Results */}
        <div className="flex-1 overflow-y-auto p-5 space-y-3.5">
          {results.map((item) => (
            <div
              key={item.id}
              className="rounded-xl bg-[#0c0e15] border border-[#202637] p-4 space-y-2.5"
            >
              <div className="flex items-center justify-between text-[11px]">
                <span className="font-bold text-[#F25100]">
                  {getCategoryLabel(item.category, lang)}
                </span>
                <span className="text-[#94a3b8] font-mono-tabular">
                  {lang === 'es' ? 'Cap.' : 'Ch.'}{' '}
                  {item.chapters.map((n) => `0${n}`).join(', ')}
                </span>
              </div>
              <h3 className="text-sm font-bold text-[#f8fafc]">
                {tText(item.term, lang)}
              </h3>
              <p className="text-xs text-[#cbd5e1] leading-relaxed">
                {tText(item.definition, lang)}
              </p>
              <div className="rounded-lg bg-[#090a0d] border border-[#202637] p-3 space-y-1">
                <p className="text-[11px] font-bold text-[#F25100] flex items-center gap-1">
                  <Lightbulb className="w-3 h-3 shrink-0" />
                  {lang === 'es' ? 'Ejemplo Práctico:' : 'Practical Example:'}
                </p>
                <p className="text-xs text-[#94a3b8] leading-relaxed">
                  {tText(item.example, lang)}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-[#202637] bg-[#0c0e14] flex items-center justify-between gap-3">
          <span className="text-xs text-[#94a3b8]">
            {results.length} {lang === 'es' ? 'conceptos' : 'concepts'}
          </span>
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenFullGlossaryTab();
            }}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#F25100] hover:underline cursor-pointer"
          >
            <span>
              {lang === 'es'
                ? 'Abrir Pestaña Completa de Glosario A–Z'
                : 'Open Full A–Z Glossary Tab'}
            </span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 3. INSTANT POPUP CARD WHEN CLICKING A KEY CONCEPT PILL INSIDE A LESSON
// ============================================================================
interface TermPopupModalProps {
  term: GlossaryTerm | null;
  lang: Language;
  onClose: () => void;
  onOpenQuickSearch: () => void;
}

export const TermPopupModal: React.FC<TermPopupModalProps> = ({
  term,
  lang,
  onClose,
  onOpenQuickSearch,
}) => {
  if (!term) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4 no-print"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl bg-[#111520] border border-[#F25100]/60 p-6 space-y-4 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3 pb-3 border-b border-[#202637]">
          <div>
            <span className="text-xs font-bold text-[#F25100] tracking-wide">
              {getCategoryLabel(term.category, lang)}
            </span>
            <h3 className="text-lg font-extrabold text-[#f8fafc] mt-1 leading-snug">
              {tText(term.term, lang)}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg bg-[#0c0e15] border border-[#202637] hover:border-[#F25100] text-[#94a3b8] hover:text-[#f8fafc] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-1.5">
          <p className="text-xs font-bold text-[#94a3b8] uppercase tracking-wider">
            {lang === 'es' ? 'Definición Sencilla' : 'Plain-Language Definition'}
          </p>
          <p className="text-sm text-[#f8fafc] leading-relaxed">
            {tText(term.definition, lang)}
          </p>
        </div>

        <div className="rounded-xl bg-[#0c0e15] border border-[#202637] p-4 space-y-1.5">
          <div className="flex items-center gap-1.5 text-xs font-bold text-[#F25100]">
            <Lightbulb className="w-4 h-4 shrink-0" />
            <span>
              {lang === 'es'
                ? 'Ejemplo Práctico para un Músico'
                : 'Practical Example for a Musician'}
            </span>
          </div>
          <p className="text-sm text-[#cbd5e1] leading-relaxed tabular-nums">
            {tText(term.example, lang)}
          </p>
        </div>

        <div className="pt-1 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenQuickSearch();
            }}
            className="text-xs font-bold text-[#F25100] hover:underline cursor-pointer"
          >
            {lang === 'es'
              ? 'Buscar otros términos en el Glosario →'
              : 'Search more terms in Quick Glossary →'}
          </button>

          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-[#F25100] hover:bg-[#ff6214] text-white text-xs font-bold transition-colors cursor-pointer"
          >
            {lang === 'es' ? 'Entendido, seguir leyendo' : 'Got it, continue reading'}
          </button>
        </div>
      </div>
    </div>
  );
};
