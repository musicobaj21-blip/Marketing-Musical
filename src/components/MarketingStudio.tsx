import React, { useState } from 'react';
import {
  Scale,
  TrendingUp,
  Calendar,
  FileText,
  Printer,
  Briefcase,
} from 'lucide-react';
import { ArtistProjectData, Language } from '../types';
import { LabChapters1To4 } from './labs/LabChapters1To4';
import { LabChapter5Contracts } from './labs/LabChapter5Contracts';
import { LabChapters6To9 } from './labs/LabChapters6To9';

interface MarketingStudioProps {
  lang: Language;
  project: ArtistProjectData;
  onUpdate: (updater: (prev: ArtistProjectData) => ArtistProjectData) => void;
  onPrintSplitSheet: () => void;
  onPrintStrategicPlan: () => void;
}

type StudioSubTab = 'contracts' | 'ads' | 'countdown' | 'epk';

export const MarketingStudio: React.FC<MarketingStudioProps> = ({
  lang,
  project,
  onUpdate,
  onPrintSplitSheet,
  onPrintStrategicPlan,
}) => {
  const [activeTool, setActiveTool] = useState<StudioSubTab>('contracts');

  const tools: {
    id: StudioSubTab;
    icon: React.FC<{ className?: string }>;
    es: string;
    en: string;
    descEs: string;
    descEn: string;
  }[] = [
    {
      id: 'contracts',
      icon: Scale,
      es: '1. Contratos & Split Sheet',
      en: '1. Deals & Split Sheet',
      descEs:
        'Simulador de Recoupment con sellos discográficos, Semáforo de Cláusulas y Acuerdo de Split Sheet imprimible en PDF listo para firmar.',
      descEn:
        'Record deal Recoupment simulator, Critical Clauses audit, and ready-to-sign printable Split Sheet PDF generator.',
    },
    {
      id: 'ads',
      icon: TrendingUp,
      es: '2. Meta Ads & Regalías',
      en: '2. Meta Ads & Royalties',
      descEs:
        'Proyección matemática de campañas de conversión (CPM, CTR, CPC, CPA) en CLP junto con calculadora de retorno en Spotify, Apple Music y SCD.',
      descEn:
        'Live conversion ad math (CPM, CTR, CPC, CPA) paired with Master + Publishing royalty projections.',
    },
    {
      id: 'countdown',
      icon: Calendar,
      es: '3. Planificador Countdown',
      en: '3. Release Countdown',
      descEs:
        'Cronograma inverso automático T-28 a T+14 días para singles/álbumes + Checklist técnico de audio WAV 24-bit, ISRC y derechos.',
      descEn:
        'Automated T-28 to T+14 reverse release calendar + 24-bit WAV, ISRC, and legal pre-flight checklist.',
    },
    {
      id: 'epk',
      icon: FileText,
      es: '4. Dossier EPK & Plan PDF',
      en: '4. EPK Dossier & Plan PDF',
      descEs:
        'Constructor integral de Identidad, Fan Persona, EPK de Prensa/Booking y Plan Estratégico a 6–12 meses con exportación PDF unificada.',
      descEn:
        'Unified Brand Identity, Fan Persona, Press/Booking EPK, and 6–12 Month Strategic Plan builder with clean PDF export.',
    },
  ];

  const currentToolMeta = tools.find((t) => t.id === activeTool)!;

  return (
    <div className="space-y-6">
      {/* Studio Executive Banner */}
      <div className="rounded-2xl bg-[#111520] border border-[#202637] p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div className="space-y-1.5 max-w-3xl">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-[#F25100] tracking-wide">
            <Briefcase className="w-4 h-4 shrink-0" />
            <span>
              {lang === 'es'
                ? 'SUITE EJECUTIVA ABIERTA · HERRAMIENTAS DE USO PERMANENTE'
                : 'OPEN EXECUTIVE SUITE · PERMANENT RELEASE WORKSTATION'}
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-[#f8fafc]">
            Marketing & Legal Studio
          </h1>
          <p className="text-sm text-[#94a3b8] leading-relaxed">
            {lang === 'es'
              ? 'Todas las calculadoras financieras, simuladores contractuales y generadores de dossieres desbloqueados permanentemente para tus futuros lanzamientos. Sincronizado en tiempo real con tu proyecto del curso.'
              : 'All financial calculators, deal simulators, and dossier generators permanently unlocked for every future release—synced in real time with your course project.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onPrintSplitSheet}
            className="min-h-[44px] px-4 py-2.5 rounded-xl bg-[#0c0e15] border border-[#202637] hover:border-[#F25100] text-xs font-bold text-[#f8fafc] transition-colors inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
          >
            <Printer className="w-4 h-4 text-[#F25100]" />
            <span>{lang === 'es' ? 'PDF Split Sheet' : 'Split Sheet PDF'}</span>
          </button>

          <button
            type="button"
            onClick={onPrintStrategicPlan}
            className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#F25100] hover:bg-[#ff6214] text-xs font-bold text-white transition-colors inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
          >
            <Printer className="w-4 h-4" />
            <span>
              {lang === 'es'
                ? 'Exportar Dossier & Plan Unificado PDF'
                : 'Export Unified EPK & Plan PDF'}
            </span>
          </button>
        </div>
      </div>

      {/* 4 Sub-Navigation Tool Tabs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {tools.map((tool) => {
          const Icon = tool.icon;
          const active = activeTool === tool.id;
          return (
            <button
              key={tool.id}
              type="button"
              onClick={() => setActiveTool(tool.id)}
              className={`p-4 rounded-xl border text-left transition-colors cursor-pointer flex items-center gap-3 ${
                active
                  ? 'bg-[#F25100] border-[#F25100] text-white'
                  : 'bg-[#111520] border-[#202637] hover:border-[#334155] text-[#f8fafc]'
              }`}
            >
              <div
                className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                  active ? 'bg-white/15 text-white' : 'bg-[#0c0e15] text-[#F25100]'
                }`}
              >
                <Icon className="w-4 h-4" />
              </div>
              <span className="text-sm font-bold leading-snug">
                {lang === 'es' ? tool.es : tool.en}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Studio Workstation */}
      <div className="rounded-2xl bg-[#111520] border border-[#202637] p-6 sm:p-8 space-y-6">
        <div className="pb-4 border-b border-[#202637]">
          <h2 className="text-lg sm:text-xl font-bold text-[#f8fafc]">
            {lang === 'es' ? currentToolMeta.es : currentToolMeta.en}
          </h2>
          <p className="text-sm text-[#94a3b8] mt-1">
            {lang === 'es' ? currentToolMeta.descEs : currentToolMeta.descEn}
          </p>
        </div>

        {activeTool === 'contracts' && (
          <LabChapter5Contracts
            lang={lang}
            project={project}
            onUpdate={onUpdate}
            onPrintSplitSheet={onPrintSplitSheet}
            expanded={true}
          />
        )}

        {activeTool === 'ads' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            <div className="rounded-2xl bg-[#0c0e15] border border-[#202637] p-6 space-y-4">
              <h3 className="text-base font-bold text-[#f8fafc]">
                {lang === 'es'
                  ? 'Simulador de Campañas Meta Ads (CLP)'
                  : 'Meta Ads Conversion Simulator (CLP)'}
              </h3>
              <LabChapters6To9
                chapterId={7}
                lang={lang}
                project={project}
                onUpdate={onUpdate}
                expanded={true}
              />
            </div>

            <div className="rounded-2xl bg-[#0c0e15] border border-[#202637] p-6 space-y-4">
              <h3 className="text-base font-bold text-[#f8fafc]">
                {lang === 'es'
                  ? 'Calculadora de Regalías de Streaming & SCD'
                  : 'Streaming & PRO Royalty Calculator'}
              </h3>
              <LabChapters1To4
                chapterId={4}
                lang={lang}
                project={project}
                onUpdate={onUpdate}
                expanded={true}
              />
            </div>
          </div>
        )}

        {activeTool === 'countdown' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            <div className="lg:col-span-2 rounded-2xl bg-[#0c0e15] border border-[#202637] p-6">
              <LabChapters6To9
                chapterId={6}
                lang={lang}
                project={project}
                onUpdate={onUpdate}
                expanded={true}
              />
            </div>
            <div className="rounded-2xl bg-[#0c0e15] border border-[#202637] p-6 space-y-4">
              <h3 className="text-sm font-bold text-[#F25100]">
                {lang === 'es'
                  ? 'Grilla Semanal de Contenido Corto'
                  : 'Weekly Short-Form Content Grid'}
              </h3>
              <LabChapters1To4
                chapterId={3}
                lang={lang}
                project={project}
                onUpdate={onUpdate}
                expanded={false}
              />
            </div>
          </div>
        )}

        {activeTool === 'epk' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="rounded-2xl bg-[#0c0e15] border border-[#202637] p-6 space-y-3">
                <h3 className="text-sm font-bold text-[#F25100]">
                  {lang === 'es' ? 'A. Identidad y Marca Artística' : 'A. Brand & Sonic Identity'}
                </h3>
                <LabChapters1To4
                  chapterId={1}
                  lang={lang}
                  project={project}
                  onUpdate={onUpdate}
                  expanded={true}
                />
              </div>

              <div className="rounded-2xl bg-[#0c0e15] border border-[#202637] p-6 space-y-3">
                <h3 className="text-sm font-bold text-[#F25100]">
                  {lang === 'es' ? 'B. Fan Persona & Mercados Foco' : 'B. Fan Persona & Target Markets'}
                </h3>
                <LabChapters1To4
                  chapterId={2}
                  lang={lang}
                  project={project}
                  onUpdate={onUpdate}
                  expanded={true}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="rounded-2xl bg-[#0c0e15] border border-[#202637] p-6 space-y-3">
                <h3 className="text-sm font-bold text-[#F25100]">
                  {lang === 'es'
                    ? 'C. Electronic Press Kit (Prensa, Rider & Booking)'
                    : 'C. Electronic Press Kit (Press, Rider & Booking)'}
                </h3>
                <LabChapters6To9
                  chapterId={8}
                  lang={lang}
                  project={project}
                  onUpdate={onUpdate}
                  expanded={true}
                />
              </div>

              <div className="rounded-2xl bg-[#0c0e15] border border-[#202637] p-6 space-y-3">
                <h3 className="text-sm font-bold text-[#F25100]">
                  {lang === 'es'
                    ? 'D. Plan Estratégico a 6–12 Meses & Exportación PDF'
                    : 'D. 6–12 Month Strategic Plan & PDF Export'}
                </h3>
                <LabChapters6To9
                  chapterId={9}
                  lang={lang}
                  project={project}
                  onUpdate={onUpdate}
                  onPrintStrategicPlan={onPrintStrategicPlan}
                  expanded={true}
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
