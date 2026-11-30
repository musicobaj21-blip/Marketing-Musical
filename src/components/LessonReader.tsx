import React from 'react';
import {
  AlertOctagon,
  CheckCircle2,
  Coins,
  BookMarked,
  GraduationCap,
} from 'lucide-react';
import { ChapterData, Language } from '../types';
import { UI_STRINGS, tText } from '../data/curriculum';
import { GlossaryTerm, getTermsForChapter } from '../data/glossaryData';

interface LessonReaderProps {
  chapter: ChapterData;
  lang: Language;
  onStartQuiz: () => void;
  onSelectGlossaryTerm: (term: GlossaryTerm) => void;
  onOpenQuickGlossary: () => void;
}

export const LessonReader: React.FC<LessonReaderProps> = ({
  chapter,
  lang,
  onStartQuiz,
  onSelectGlossaryTerm,
  onOpenQuickGlossary,
}) => {
  const ui = UI_STRINGS[lang];
  const chapterTerms = getTermsForChapter(chapter.id);

  return (
    <div className="space-y-8">
      {/* Compact Key Concepts Bar at Start of Every Lesson */}
      <div className="rounded-2xl bg-[#0c0e15] border border-[#202637] p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-bold text-[#F25100]">
            <BookMarked className="w-4 h-4 shrink-0" />
            <span>{ui.keyConceptsTitle}</span>
            <span className="text-[#94a3b8] font-normal hidden sm:inline">
              · {ui.keyConceptsHint}
            </span>
          </div>
          <button
            type="button"
            onClick={onOpenQuickGlossary}
            className="text-xs font-bold text-[#f8fafc] hover:text-[#F25100] transition-colors cursor-pointer whitespace-nowrap"
          >
            {lang === 'es' ? 'Ver Diccionario A–Z →' : 'Browse A–Z Dictionary →'}
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          {chapterTerms.map((term) => (
            <button
              key={term.id}
              type="button"
              onClick={() => onSelectGlossaryTerm(term)}
              className="px-3 py-1.5 rounded-full bg-[#111520] border border-[#202637] hover:border-[#F25100] hover:bg-[#F25100]/10 text-xs font-semibold text-[#f8fafc] transition-colors cursor-pointer"
            >
              {tText(term.shortLabel, lang)}
            </button>
          ))}
        </div>
      </div>

      {/* Structured Academic Sections */}
      {chapter.sections.map((section) => (
        <section
          key={section.id}
          className="rounded-2xl bg-[#111520] border border-[#202637] p-6 sm:p-7 space-y-5"
        >
          <h3 className="text-lg sm:text-xl font-bold text-[#f8fafc] leading-snug text-balance">
            {tText(section.heading, lang)}
          </h3>

          <div className="space-y-4">
            {section.paragraphs[lang].map((para, pIdx) => (
              <p
                key={pIdx}
                className="text-[15px] text-[#cbd5e1] leading-[1.75] tracking-[0.005em]"
              >
                {para}
              </p>
            ))}
          </div>

          {/* Comparative Table */}
          {section.table && (
            <div className="pt-2 space-y-2.5">
              <p className="text-xs font-bold text-[#F25100] tracking-wide">
                {tText(section.table.caption, lang)}
              </p>
              <div className="overflow-x-auto rounded-xl border border-[#202637] bg-[#090a0d]">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-[#202637] bg-[#0c0e15]">
                      {section.table.headers[lang].map((hdr, hIdx) => (
                        <th
                          key={hIdx}
                          className="px-4 py-3 font-bold text-[#f8fafc] whitespace-nowrap"
                        >
                          {hdr}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#202637]">
                    {section.table.rows[lang].map((row, rIdx) => (
                      <tr
                        key={rIdx}
                        className="hover:bg-[#111520]/70 transition-colors"
                      >
                        {row.map((cell, cIdx) => (
                          <td
                            key={cIdx}
                            className={`px-4 py-3 align-top leading-relaxed ${
                              cIdx === 0
                                ? 'font-semibold text-[#f8fafc]'
                                : 'text-[#94a3b8] tabular-nums'
                            }`}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Bullets Block */}
          {section.bullets && (
            <div className="rounded-xl bg-[#0c0e15] border border-[#202637] p-5 space-y-3">
              <h4 className="text-sm font-bold text-[#f8fafc]">
                {tText(section.bullets.title, lang)}
              </h4>
              <ul className="space-y-2.5">
                {section.bullets.items[lang].map((item, bIdx) => (
                  <li
                    key={bIdx}
                    className="flex items-start gap-2.5 text-sm text-[#cbd5e1] leading-relaxed"
                  >
                    <span className="font-mono-tabular text-xs font-bold text-[#F25100] mt-0.5 shrink-0">
                      0{bIdx + 1}.
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* CLP / USD Financial Benchmark Callout */}
          {section.financialBox && (
            <div className="rounded-xl bg-[#0c0e15] border border-[#F25100]/40 p-5 space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-[#F25100]">
                <Coins className="w-4 h-4 shrink-0" />
                <span>{tText(section.financialBox.title, lang)}</span>
              </div>
              <p className="text-sm text-[#f8fafc] leading-relaxed tabular-nums">
                {tText(section.financialBox.content, lang)}
              </p>
            </div>
          )}
        </section>
      ))}

      {/* Frequent Mistakes & Actionable Steps Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="rounded-2xl bg-[#111520] border border-[#202637] p-6 space-y-4">
          <div className="flex items-center gap-2 text-sm font-bold text-[#ef4444]">
            <AlertOctagon className="w-4 h-4 shrink-0" />
            <span>{ui.commonMistakesTitle}</span>
          </div>
          <ul className="space-y-3">
            {chapter.commonMistakes[lang].map((mistake, idx) => (
              <li
                key={idx}
                className="text-sm text-[#cbd5e1] leading-relaxed flex items-start gap-2.5"
              >
                <span className="text-[#ef4444] font-bold shrink-0">×</span>
                <span>{mistake}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl bg-[#111520] border border-[#202637] p-6 space-y-4">
          <div className="flex items-center gap-2 text-sm font-bold text-[#10b981]">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{ui.actionableStepsTitle}</span>
          </div>
          <ul className="space-y-3">
            {chapter.actionableSteps[lang].map((step, idx) => (
              <li
                key={idx}
                className="text-sm text-[#cbd5e1] leading-relaxed flex items-start gap-2.5"
              >
                <span className="font-mono-tabular text-xs font-bold text-[#10b981] mt-0.5 shrink-0">
                  {idx + 1}.
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* End-of-Lesson CTA Card */}
      <div className="rounded-2xl bg-[#0c0e15] border border-[#F25100]/50 p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-[#F25100]">
            <GraduationCap className="w-4 h-4 shrink-0" />
            <span>
              {ui.chapterPrefix} 0{chapter.id} / 09
            </span>
          </div>
          <h4 className="text-lg sm:text-xl font-bold text-[#f8fafc]">
            {ui.readyForQuizTitle}
          </h4>
          <p className="text-sm text-[#94a3b8] leading-relaxed">{ui.readyForQuizDesc}</p>
        </div>

        <button
          type="button"
          onClick={onStartQuiz}
          className="w-full sm:w-auto min-h-[48px] px-6 py-3.5 rounded-xl bg-[#F25100] hover:bg-[#ff6214] text-white text-sm font-bold transition-colors flex items-center justify-center gap-2 shrink-0 cursor-pointer"
        >
          <span>{ui.startQuizBtn}</span>
        </button>
      </div>
    </div>
  );
};
