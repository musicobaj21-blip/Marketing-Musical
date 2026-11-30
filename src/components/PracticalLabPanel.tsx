import React, { useState } from 'react';
import { Maximize2, X, Wrench, Check } from 'lucide-react';
import { ArtistProjectData, ChapterData, Language } from '../types';
import { UI_STRINGS, tText } from '../data/curriculum';
import { LabChapters1To4 } from './labs/LabChapters1To4';
import { LabChapter5Contracts } from './labs/LabChapter5Contracts';
import { LabChapters6To9 } from './labs/LabChapters6To9';

interface PracticalLabPanelProps {
  chapter: ChapterData;
  lang: Language;
  project: ArtistProjectData;
  onUpdate: (updater: (prev: ArtistProjectData) => ArtistProjectData) => void;
  onPrintSplitSheet: () => void;
  onPrintStrategicPlan: () => void;
}

export const PracticalLabPanel: React.FC<PracticalLabPanelProps> = ({
  chapter,
  lang,
  project,
  onUpdate,
  onPrintSplitSheet,
  onPrintStrategicPlan,
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const ui = UI_STRINGS[lang];

  const renderLabBody = (expanded: boolean) => {
    if (chapter.id >= 1 && chapter.id <= 4) {
      return (
        <LabChapters1To4
          chapterId={chapter.id}
          lang={lang}
          project={project}
          onUpdate={onUpdate}
          expanded={expanded}
        />
      );
    }
    if (chapter.id === 5) {
      return (
        <LabChapter5Contracts
          lang={lang}
          project={project}
          onUpdate={onUpdate}
          onPrintSplitSheet={onPrintSplitSheet}
          expanded={expanded}
        />
      );
    }
    return (
      <LabChapters6To9
        chapterId={chapter.id}
        lang={lang}
        project={project}
        onUpdate={onUpdate}
        onPrintStrategicPlan={onPrintStrategicPlan}
        expanded={expanded}
      />
    );
  };

  return (
    <>
      <div className="rounded-2xl bg-[#111520] border border-[#202637] p-4 space-y-4">
        {/* Header */}
        <div className="flex items-start justify-between gap-2 pb-3 border-b border-[#202637]">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#F25100] tracking-wide">
              <Wrench className="w-3.5 h-3.5 shrink-0" />
              <span>
                {ui.practicalLabBadge} · 0{chapter.id}
              </span>
            </div>
            <h3 className="text-sm font-bold text-[#f8fafc] mt-1 leading-snug">
              {tText(chapter.labTitle, lang)}
            </h3>
            <p className="text-xs text-[#94a3b8] mt-1 leading-relaxed">
              {tText(chapter.labDescription, lang)}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#0c0e15] border border-[#202637] hover:border-[#F25100] text-xs font-semibold text-[#f8fafc] transition-colors shrink-0 cursor-pointer"
          >
            <Maximize2 className="w-3.5 h-3.5 text-[#F25100]" />
            <span>{ui.expandLabBtn}</span>
          </button>
        </div>

        {/* Dynamic Lab Content */}
        <div>{renderLabBody(false)}</div>

        {/* Persistence Footer */}
        <div className="pt-2.5 border-t border-[#202637] flex items-center gap-1.5 text-[11px] text-[#94a3b8]">
          <Check className="w-3.5 h-3.5 text-[#10b981] shrink-0" />
          <span>{ui.autoSavedNote}</span>
        </div>
      </div>

      {/* Expanded Workstation Modal */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 no-print"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#111520] border border-[#202637] p-6 sm:p-7 space-y-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#202637]">
              <div>
                <p className="text-xs font-bold text-[#F25100] tracking-wide">
                  {ui.practicalLabBadge} · {ui.chapterPrefix} 0{chapter.id}
                </p>
                <h2 className="text-xl font-bold text-[#f8fafc] mt-1">
                  {tText(chapter.labTitle, lang)}
                </h2>
                <p className="text-sm text-[#94a3b8] mt-1">
                  {tText(chapter.labDescription, lang)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0c0e15] border border-[#202637] hover:border-[#F25100] text-xs font-semibold text-[#f8fafc] transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4 text-[#F25100]" />
                <span>{ui.closeModalBtn}</span>
              </button>
            </div>

            <div>{renderLabBody(true)}</div>
          </div>
        </div>
      )}
    </>
  );
};
