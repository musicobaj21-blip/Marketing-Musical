import React, { useState, useEffect, useCallback } from 'react';
import {
  Award,
  Lock,
  BookOpen,
  ClipboardCheck,
  ShieldAlert,
  BookMarked,
  User,
  X,
} from 'lucide-react';
import {
  ArtistProjectData,
  CourseProgress,
  DEFAULT_PROJECT_DATA,
  Language,
  PrintDocumentMode,
  StudentProfile,
} from './types';
import { ALL_CHAPTERS, UI_STRINGS, tText } from './data/curriculum';
import { GlossaryTerm } from './data/glossaryData';
import { LessonReader } from './components/LessonReader';
import { QuizEngine } from './components/QuizEngine';
import { PracticalLabPanel } from './components/PracticalLabPanel';
import { MarketingStudio } from './components/MarketingStudio';
import { CertificateModal } from './components/CertificateModal';
import { PrintableDocuments } from './components/PrintableDocuments';
import {
  GlossaryPage,
  QuickGlossaryDrawer,
  TermPopupModal,
} from './components/GlossarySystem';

function parseInitialStudentFromUrl(): {
  urlStudent: Partial<StudentProfile>;
  storageNamespace: string;
} {
  const params = new URLSearchParams(window.location.search);
  const nameParam = params.get('student_name');
  const emailParam = params.get('student_email');
  const rutParam = params.get('student_rut');
  const trialParam = params.get('is_trial');

  const normalizedEmail = (emailParam || '').trim().toLowerCase();
  const storageNamespace = normalizedEmail
    ? `rumie_mml_v1_${normalizedEmail}`
    : 'rumie_mml_v1_default';

  const urlStudent: Partial<StudentProfile> = {};
  if (nameParam !== null && nameParam.trim() !== '') urlStudent.name = nameParam.trim();
  if (emailParam !== null && emailParam.trim() !== '') urlStudent.email = normalizedEmail;
  if (rutParam !== null && rutParam.trim() !== '') urlStudent.rut = rutParam.trim();
  if (trialParam !== null) {
    urlStudent.isTrial = trialParam === '1';
  }

  return { urlStudent, storageNamespace };
}

export default function App() {
  const [{ urlStudent, storageNamespace }] = useState(parseInitialStudentFromUrl);

  // Language (ES by default)
  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('rumie_mml_lang');
      return saved === 'en' ? 'en' : 'es';
    } catch {
      return 'es';
    }
  });

  // Student Profile persisted + synced with URL params
  const [student, setStudent] = useState<StudentProfile>(() => {
    const base: StudentProfile = {
      name: '',
      email: '',
      rut: '',
      isTrial: false,
    };
    try {
      const raw = localStorage.getItem(`${storageNamespace}_profile`);
      if (raw) {
        const parsed = JSON.parse(raw);
        Object.assign(base, parsed);
      }
    } catch {
      // ignore storage errors
    }
    return {
      ...base,
      ...urlStudent,
      isTrial: urlStudent.isTrial ?? false,
    };
  });

  // Course Progress (Approved Chapters & Best Scores)
  const [progress, setProgress] = useState<CourseProgress>(() => {
    try {
      const raw = localStorage.getItem(`${storageNamespace}_progress`);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed.approvedChapters)) {
          return {
            approvedChapters: parsed.approvedChapters,
            bestScores: parsed.bestScores || {},
          };
        }
      }
    } catch {
      // ignore
    }
    return { approvedChapters: [], bestScores: {} };
  });

  // Interactive Lab Project Data (Chapters 1–9 + Studio)
  const [project, setProject] = useState<ArtistProjectData>(() => {
    try {
      const raw = localStorage.getItem(`${storageNamespace}_project`);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          ...DEFAULT_PROJECT_DATA,
          ...parsed,
          identity: { ...DEFAULT_PROJECT_DATA.identity, ...(parsed.identity || {}) },
          fanPersona: { ...DEFAULT_PROJECT_DATA.fanPersona, ...(parsed.fanPersona || {}) },
          viralPlan: {
            ...DEFAULT_PROJECT_DATA.viralPlan,
            ...(parsed.viralPlan || {}),
            weeklyGrid: {
              ...DEFAULT_PROJECT_DATA.viralPlan.weeklyGrid,
              ...(parsed.viralPlan?.weeklyGrid || {}),
            },
          },
          rightsAndRoyalties: {
            ...DEFAULT_PROJECT_DATA.rightsAndRoyalties,
            ...(parsed.rightsAndRoyalties || {}),
            checklist: {
              ...DEFAULT_PROJECT_DATA.rightsAndRoyalties.checklist,
              ...(parsed.rightsAndRoyalties?.checklist || {}),
            },
          },
          contractsAndSplits: {
            ...DEFAULT_PROJECT_DATA.contractsAndSplits,
            ...(parsed.contractsAndSplits || {}),
            clauses: {
              ...DEFAULT_PROJECT_DATA.contractsAndSplits.clauses,
              ...(parsed.contractsAndSplits?.clauses || {}),
            },
          },
          releasePlan: { ...DEFAULT_PROJECT_DATA.releasePlan, ...(parsed.releasePlan || {}) },
          metaAds: { ...DEFAULT_PROJECT_DATA.metaAds, ...(parsed.metaAds || {}) },
          epk: { ...DEFAULT_PROJECT_DATA.epk, ...(parsed.epk || {}) },
          careerStrategy: {
            ...DEFAULT_PROJECT_DATA.careerStrategy,
            ...(parsed.careerStrategy || {}),
          },
        };
      }
    } catch {
      // ignore
    }
    return DEFAULT_PROJECT_DATA;
  });

  // UI Navigation State
  const [mainTab, setMainTab] = useState<'course' | 'studio' | 'glossary'>('course');
  const [activeChapterId, setActiveChapterId] = useState<number>(1);
  const [chapterSubTab, setChapterSubTab] = useState<'lesson' | 'quiz'>('lesson');

  // Modals & Notices
  const [isCertModalOpen, setIsCertModalOpen] = useState(false);
  const [isTrialModalOpen, setIsTrialModalOpen] = useState(false);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [isQuickGlossaryOpen, setIsQuickGlossaryOpen] = useState(false);
  const [selectedPopupTerm, setSelectedPopupTerm] = useState<GlossaryTerm | null>(null);
  const [printMode, setPrintMode] = useState<PrintDocumentMode>('none');

  // Persist language
  useEffect(() => {
    try {
      localStorage.setItem('rumie_mml_lang', lang);
      document.documentElement.lang = lang;
    } catch {
      // ignore
    }
  }, [lang]);

  // Persist profile
  useEffect(() => {
    try {
      localStorage.setItem(`${storageNamespace}_profile`, JSON.stringify(student));
    } catch {
      // ignore
    }
  }, [student, storageNamespace]);

  // Persist progress
  useEffect(() => {
    try {
      localStorage.setItem(`${storageNamespace}_progress`, JSON.stringify(progress));
    } catch {
      // ignore
    }
  }, [progress, storageNamespace]);

  // Persist lab project
  useEffect(() => {
    try {
      localStorage.setItem(`${storageNamespace}_project`, JSON.stringify(project));
    } catch {
      // ignore
    }
  }, [project, storageNamespace]);

  // Reset printMode after printing completes
  useEffect(() => {
    const handleAfterPrint = () => setPrintMode('none');
    window.addEventListener('afterprint', handleAfterPrint);
    return () => window.removeEventListener('afterprint', handleAfterPrint);
  }, []);

  const triggerPrintDocument = useCallback((mode: PrintDocumentMode) => {
    setPrintMode(mode);
    setTimeout(() => {
      window.print();
    }, 100);
  }, []);

  // Open access to all 9 chapters for regular students; only trial mode locks Ch 2–9
  const isChapterUnlocked = useCallback(
    (chapterId: number): boolean => {
      if (chapterId === 1) return true;
      return !student.isTrial;
    },
    [student.isTrial]
  );

  const handleSelectChapter = (chapterId: number) => {
    if (student.isTrial && chapterId > 1) {
      setIsTrialModalOpen(true);
      return;
    }
    setActiveChapterId(chapterId);
    setChapterSubTab('lesson');
    setMainTab('course');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRecordQuizResult = (chapterId: number, score: number) => {
    setProgress((prev) => {
      const prevBest = prev.bestScores[chapterId] || 0;
      const nextBest = Math.max(prevBest, score);
      const nextApproved =
        score === 10 && !prev.approvedChapters.includes(chapterId)
          ? [...prev.approvedChapters, chapterId].sort((a, b) => a - b)
          : prev.approvedChapters;

      return {
        approvedChapters: nextApproved,
        bestScores: {
          ...prev.bestScores,
          [chapterId]: nextBest,
        },
      };
    });
  };

  const handleUpdateProject = useCallback(
    (updater: (prev: ArtistProjectData) => ArtistProjectData) => {
      setProject((prev) => updater(prev));
    },
    []
  );

  const handleUpdateStudent = useCallback((patch: Partial<StudentProfile>) => {
    setStudent((prev) => ({ ...prev, ...patch }));
  }, []);

  const ui = UI_STRINGS[lang];
  const activeChapter =
    ALL_CHAPTERS.find((c) => c.id === activeChapterId) || ALL_CHAPTERS[0];

  const approvedCount = student.isTrial
    ? progress.approvedChapters.filter((id) => id === 1).length
    : progress.approvedChapters.length;

  const totalQuestionsPassed = ALL_CHAPTERS.reduce((sum, ch) => {
    if (student.isTrial && ch.id > 1) return sum;
    if (progress.approvedChapters.includes(ch.id)) return sum + 10;
    return sum + (progress.bestScores[ch.id] || 0);
  }, 0);

  const levels = [
    {
      level: 1,
      title: ui.level1,
      chapters: ALL_CHAPTERS.filter((c) => c.level === 1),
    },
    {
      level: 2,
      title: ui.level2,
      chapters: ALL_CHAPTERS.filter((c) => c.level === 2),
    },
    {
      level: 3,
      title: ui.level3,
      chapters: ALL_CHAPTERS.filter((c) => c.level === 3),
    },
  ];

  return (
    <div className="min-h-screen bg-[#090a0d] text-[#f8fafc] overflow-x-clip">
      {/* Main Interactive Screen Wrapper (hidden during @media print) */}
      <div className="no-print">
        {/* ================================================================
            3. TOP EXECUTIVE HEADER (#0c0e14)
           ================================================================ */}
        <header className="bg-[#0c0e14] border-b border-[#202637]">
          <div className="max-w-[1520px] mx-auto px-4 sm:px-6 py-3.5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            {/* Left: Square #F25100 "R" Icon + Title & #F25100 Subtitle */}
            <div className="flex items-center gap-3.5 shrink-0">
              <div className="w-10 h-10 rounded-xl bg-[#F25100] text-white font-extrabold text-xl flex items-center justify-center shrink-0 shadow-sm">
                R
              </div>
              <div className="min-w-0">
                <span className="block text-base sm:text-lg font-extrabold text-[#f8fafc] tracking-tight leading-tight">
                  {ui.appTitle}
                </span>
                <span className="block text-xs font-semibold text-[#F25100] leading-snug mt-0.5">
                  {ui.appSubtitle}
                </span>
              </div>
            </div>

            {/* Center: 3 Main Platform Tabs */}
            <nav
              aria-label="Main Platform Navigation"
              className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-[#090a0d] border border-[#202637] self-start lg:self-auto"
            >
              <button
                type="button"
                onClick={() => setMainTab('course')}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-bold transition-colors whitespace-nowrap cursor-pointer ${
                  mainTab === 'course'
                    ? 'bg-[#F25100] text-white'
                    : 'text-[#94a3b8] hover:text-[#f8fafc]'
                }`}
              >
                {ui.tabCourse}
              </button>
              <button
                type="button"
                onClick={() => setMainTab('studio')}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-bold transition-colors whitespace-nowrap cursor-pointer ${
                  mainTab === 'studio'
                    ? 'bg-[#F25100] text-white'
                    : 'text-[#94a3b8] hover:text-[#f8fafc]'
                }`}
              >
                {ui.tabStudio}
              </button>
              <button
                type="button"
                onClick={() => setMainTab('glossary')}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-bold transition-colors whitespace-nowrap cursor-pointer inline-flex items-center gap-1.5 ${
                  mainTab === 'glossary'
                    ? 'bg-[#F25100] text-white'
                    : 'text-[#94a3b8] hover:text-[#f8fafc]'
                }`}
              >
                <BookMarked className="w-3.5 h-3.5 shrink-0" />
                <span>{ui.tabGlossary}</span>
              </button>
            </nav>

            {/* Right: Language Selector "ES | EN" */}
            <div className="flex items-center gap-2 self-end lg:self-auto shrink-0">
              <div className="inline-flex items-center rounded-lg bg-[#090a0d] border border-[#202637] p-1">
                <button
                  type="button"
                  onClick={() => setLang('es')}
                  className={`px-2.5 py-1 rounded-md text-xs font-bold transition-colors cursor-pointer ${
                    lang === 'es'
                      ? 'bg-[#F25100] text-white'
                      : 'text-[#94a3b8] hover:text-[#f8fafc]'
                  }`}
                >
                  ES
                </button>
                <span className="text-[#202637] px-1 select-none">|</span>
                <button
                  type="button"
                  onClick={() => setLang('en')}
                  className={`px-2.5 py-1 rounded-md text-xs font-bold transition-colors cursor-pointer ${
                    lang === 'en'
                      ? 'bg-[#F25100] text-white'
                      : 'text-[#94a3b8] hover:text-[#f8fafc]'
                  }`}
                >
                  EN
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* ================================================================
            MAIN WORKSPACE CONTAINER
           ================================================================ */}
        <main className="max-w-[1520px] mx-auto px-4 sm:px-6 py-6">
          {mainTab === 'course' ? (
            <div className="space-y-6">
              {/* ============================================================
                  EXECUTIVE CERTIFICATION PROGRESS BAR
                 ============================================================ */}
              <section className="rounded-2xl bg-[#111520] border border-[#202637] p-4 sm:p-5 flex flex-col xl:flex-row xl:items-center justify-between gap-4">
                <div className="space-y-2.5 flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                    <span className="font-extrabold text-[#F25100] tracking-wider">
                      {ui.certRouteLabel}
                    </span>

                    <span className="text-[#202637]" aria-hidden="true">
                      •
                    </span>

                    <button
                      type="button"
                      onClick={() => setIsProfileModalOpen(true)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#f8fafc] hover:text-[#F25100] transition-colors cursor-pointer"
                    >
                      <User className="w-3.5 h-3.5 text-[#F25100]" />
                      <span>
                        {student.name.trim()
                          ? `${student.name}${student.rut ? ` (${student.rut})` : ''}`
                          : ui.configureProfile}
                      </span>
                    </button>

                    {student.isTrial && (
                      <>
                        <span className="text-[#202637]" aria-hidden="true">
                          •
                        </span>
                        <span className="font-bold text-[#F25100]">{ui.trialBadge}</span>
                      </>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-4">
                    <p className="font-mono-tabular text-xs sm:text-sm font-bold text-[#f8fafc]">
                      {approvedCount} / 9 {ui.chaptersApproved} • {totalQuestionsPassed} / 90{' '}
                      {ui.questionsPassed}
                    </p>
                  </div>

                  {/* 9-Block Segmented Progress Bar */}
                  <div className="grid grid-cols-9 gap-1.5 max-w-2xl pt-0.5">
                    {ALL_CHAPTERS.map((ch) => {
                      const isPassed =
                        progress.approvedChapters.includes(ch.id) &&
                        (!student.isTrial || ch.id === 1);
                      const isCurrent = activeChapterId === ch.id;

                      let barColor = 'bg-[#202637] hover:bg-[#334155]';
                      if (isPassed) {
                        barColor = 'bg-[#10b981]';
                      } else if (isCurrent) {
                        barColor = 'bg-[#F25100]';
                      }

                      return (
                        <button
                          key={ch.id}
                          type="button"
                          onClick={() => handleSelectChapter(ch.id)}
                          title={`${ui.chapterPrefix} 0${ch.id}: ${tText(ch.shortTitle, lang)}`}
                          className={`h-2.5 rounded-sm transition-colors cursor-pointer ${barColor}`}
                        />
                      );
                    })}
                  </div>
                </div>

                {/* Right: Sober Graphite Executive Certificate Button */}
                <div className="shrink-0">
                  <button
                    type="button"
                    onClick={() => setIsCertModalOpen(true)}
                    className="w-full sm:w-auto min-h-[46px] px-5 py-2.5 rounded-xl bg-[#161b28] border border-[#334155] hover:border-[#F25100] text-white text-xs sm:text-sm font-bold transition-colors inline-flex items-center justify-center gap-2.5 cursor-pointer whitespace-nowrap"
                  >
                    <Award className="w-4 h-4 text-[#F25100] shrink-0" />
                    <span>
                      {ui.viewCertificateBtn} ({approvedCount}/9)
                    </span>
                  </button>
                </div>
              </section>

              {/* ============================================================
                  3-COLUMN DESKTOP ARCHITECTURE (24% | 52% | 24%)
                 ============================================================ */}
              <div className="grid grid-cols-1 lg:grid-cols-[24fr_52fr_24fr] gap-5 items-start">
                {/* ----------------------------------------------------------
                    COLUMN 1 (LEFT 24%, STICKY TOP-5): OPEN 9-CHAPTER SYLLABUS
                   ---------------------------------------------------------- */}
                <aside className="lg:sticky lg:top-5 rounded-2xl bg-[#111520] border border-[#202637] p-4 space-y-4">
                  <div className="pb-2.5 border-b border-[#202637]">
                    <h2 className="text-xs font-extrabold text-[#f8fafc] tracking-wider">
                      {ui.syllabusTitle}
                    </h2>
                  </div>

                  <div className="space-y-4">
                    {levels.map((lvl) => (
                      <div key={lvl.level} className="space-y-1.5">
                        <p className="text-[10px] font-extrabold text-[#F25100] tracking-wider px-1">
                          {lvl.title}
                        </p>
                        <div className="space-y-1.5">
                          {lvl.chapters.map((ch) => {
                            const unlocked = isChapterUnlocked(ch.id);
                            const approved =
                              progress.approvedChapters.includes(ch.id) &&
                              (!student.isTrial || ch.id === 1);
                            const isActive = activeChapterId === ch.id;
                            const best = progress.bestScores[ch.id];

                            return (
                              <button
                                key={ch.id}
                                type="button"
                                onClick={() => handleSelectChapter(ch.id)}
                                className={`w-full flex items-start gap-2.5 px-3 py-2.5 rounded-xl border text-left transition-colors cursor-pointer ${
                                  isActive
                                    ? 'bg-[#0c0e15] border-[#F25100] text-[#f8fafc]'
                                    : unlocked
                                    ? 'bg-[#090a0d]/60 border-[#202637] hover:border-[#334155] text-[#f8fafc]'
                                    : 'bg-[#090a0d]/30 border-[#202637]/60 text-[#94a3b8]/75 hover:border-[#202637]'
                                }`}
                              >
                                {/* Chapter Number Badge (01 to 09) */}
                                <span
                                  className={`w-6 h-6 rounded-md font-mono-tabular text-[11px] font-extrabold flex items-center justify-center shrink-0 mt-0.5 ${
                                    isActive
                                      ? 'bg-[#F25100] text-white'
                                      : approved
                                      ? 'bg-[#10b981]/15 text-[#10b981] border border-[#10b981]/40'
                                      : 'bg-[#111520] text-[#94a3b8] border border-[#202637]'
                                  }`}
                                >
                                  0{ch.id}
                                </span>

                                <div className="min-w-0 flex-1">
                                  <p className="text-xs font-bold leading-snug">
                                    {tText(ch.shortTitle, lang)}
                                  </p>
                                  {unlocked ? (
                                    approved ? (
                                      <p className="text-[11px] font-semibold text-[#10b981] mt-0.5">
                                        {ui.sidebarApproved}
                                      </p>
                                    ) : (
                                      <p className="text-[11px] text-[#94a3b8] mt-0.5">
                                        {ui.sidebarPending}
                                        {best !== undefined ? ` (${best}/10)` : ''}
                                      </p>
                                    )
                                  ) : (
                                    <p className="text-[11px] text-[#94a3b8]/70 mt-0.5">
                                      {lang === 'es' ? 'Licencia Perpetua' : 'Perpetual License'}
                                    </p>
                                  )}
                                </div>

                                {!unlocked && (
                                  <div className="shrink-0 mt-0.5">
                                    <Lock className="w-3.5 h-3.5 text-[#94a3b8]" />
                                  </div>
                                )}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                </aside>

                {/* ----------------------------------------------------------
                    COLUMN 2 (CENTER 52%): FULL LESSON & 10-QUESTION QUIZ
                   ---------------------------------------------------------- */}
                <div className="space-y-5 min-w-0">
                  {/* Chapter Header Card */}
                  <div className="rounded-2xl bg-[#111520] border border-[#202637] p-6 sm:p-7 space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
                      <span className="font-extrabold text-[#F25100] tracking-wider">
                        {ui.chapterPrefix} 0{activeChapter.id} / 09 •{' '}
                        {tText(activeChapter.levelLabel, lang)}
                      </span>

                      <div className="flex flex-wrap items-center gap-3">
                        {progress.approvedChapters.includes(activeChapter.id) ? (
                          <span className="font-bold text-[#10b981]">{ui.moduleApproved}</span>
                        ) : (
                          <span className="font-medium text-[#94a3b8]">{ui.modulePending}</span>
                        )}

                        <button
                          type="button"
                          onClick={() => setIsQuickGlossaryOpen(true)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0c0e15] border border-[#202637] hover:border-[#F25100] text-xs font-bold text-[#f8fafc] transition-colors cursor-pointer whitespace-nowrap"
                        >
                          <BookMarked className="w-3.5 h-3.5 text-[#F25100]" />
                          <span>{ui.quickGlossaryBtn}</span>
                        </button>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <h1 className="text-2xl sm:text-3xl font-extrabold text-[#f8fafc] leading-tight text-balance">
                        {tText(activeChapter.title, lang)}
                      </h1>
                      <p className="text-sm sm:text-base text-[#94a3b8] leading-relaxed">
                        {tText(activeChapter.subtitle, lang)}
                      </p>
                    </div>

                    {/* 2 Tall Comfortable Sub-Tabs: Lesson vs 10-Question Evaluation */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                      <button
                        type="button"
                        onClick={() => setChapterSubTab('lesson')}
                        className={`min-h-[50px] px-5 py-3 rounded-xl font-bold text-sm transition-colors flex items-center justify-center gap-2.5 border cursor-pointer ${
                          chapterSubTab === 'lesson'
                            ? 'bg-[#F25100] border-[#F25100] text-white'
                            : 'bg-[#0c0e15] border-[#202637] hover:border-[#334155] text-[#94a3b8] hover:text-[#f8fafc]'
                        }`}
                      >
                        <BookOpen className="w-4 h-4 shrink-0" />
                        <span>{ui.subTabLesson}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setChapterSubTab('quiz')}
                        className={`min-h-[50px] px-5 py-3 rounded-xl font-bold text-sm transition-colors flex items-center justify-center gap-2.5 border cursor-pointer ${
                          chapterSubTab === 'quiz'
                            ? 'bg-[#F25100] border-[#F25100] text-white'
                            : 'bg-[#0c0e15] border-[#202637] hover:border-[#334155] text-[#94a3b8] hover:text-[#f8fafc]'
                        }`}
                      >
                        <ClipboardCheck className="w-4 h-4 shrink-0" />
                        <span>{ui.subTabQuiz}</span>
                      </button>
                    </div>
                  </div>

                  {/* Active Sub-Tab View */}
                  {chapterSubTab === 'lesson' ? (
                    <LessonReader
                      chapter={activeChapter}
                      lang={lang}
                      onStartQuiz={() => {
                        setChapterSubTab('quiz');
                        window.scrollTo({ top: 180, behavior: 'smooth' });
                      }}
                      onSelectGlossaryTerm={(term) => setSelectedPopupTerm(term)}
                      onOpenQuickGlossary={() => setIsQuickGlossaryOpen(true)}
                    />
                  ) : (
                    <QuizEngine
                      chapter={activeChapter}
                      lang={lang}
                      isAlreadyApproved={progress.approvedChapters.includes(activeChapter.id)}
                      isTrial={student.isTrial}
                      approvedChaptersCount={approvedCount}
                      onRecordResult={handleRecordQuizResult}
                      onAdvanceNextChapter={() => {
                        if (activeChapter.id < 9) {
                          setActiveChapterId(activeChapter.id + 1);
                        } else {
                          const nextPending = ALL_CHAPTERS.find(
                            (c) =>
                              !progress.approvedChapters.includes(c.id) &&
                              c.id !== activeChapter.id
                          );
                          if (nextPending) setActiveChapterId(nextPending.id);
                        }
                        setChapterSubTab('lesson');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      onOpenCertificate={() => setIsCertModalOpen(true)}
                      onShowTrialNotice={() => setIsTrialModalOpen(true)}
                    />
                  )}
                </div>

                {/* ----------------------------------------------------------
                    COLUMN 3 (RIGHT 24%, STICKY TOP-5): CONTEXTUAL LAB
                   ---------------------------------------------------------- */}
                <aside className="lg:sticky lg:top-5">
                  <PracticalLabPanel
                    chapter={activeChapter}
                    lang={lang}
                    project={project}
                    onUpdate={handleUpdateProject}
                    onPrintSplitSheet={() => triggerPrintDocument('split-sheet')}
                    onPrintStrategicPlan={() => triggerPrintDocument('strategic-plan')}
                  />
                </aside>
              </div>
            </div>
          ) : mainTab === 'studio' ? (
            /* ==============================================================
                TAB 2: MARKETING & LEGAL STUDIO
               ============================================================== */
            <MarketingStudio
              lang={lang}
              project={project}
              onUpdate={handleUpdateProject}
              onPrintSplitSheet={() => triggerPrintDocument('split-sheet')}
              onPrintStrategicPlan={() => triggerPrintDocument('strategic-plan')}
            />
          ) : (
            /* ==============================================================
                TAB 3: GLOSARIO A–Z & RECURSOS
               ============================================================== */
            <GlossaryPage
              lang={lang}
              onJumpToChapter={(chapterId) => handleSelectChapter(chapterId)}
            />
          )}
        </main>

        {/* Quiet Institutional Footer */}
        <footer className="border-t border-[#202637] bg-[#0c0e14] mt-12 py-6 px-4 sm:px-6">
          <div className="max-w-[1520px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#94a3b8]">
            <p>
              © {new Date().getFullYear()} Rumie Music Marketing Lab · Instituto de las Artes de
              Chile
            </p>
            <p>
              {lang === 'es'
                ? 'Certificación Académica NCh 2728 · Propiedad Intelectual Ley 17.336'
                : 'NCh 2728 Academic Certification · Music Business & Artist Development'}
            </p>
          </div>
        </footer>
      </div>

      {/* ====================================================================
          MODAL: TRIAL LICENSE UPGRADE NOTICE (WHEN is_trial === "1")
         ==================================================================== */}
      {isTrialModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4 no-print"
          onClick={() => setIsTrialModalOpen(false)}
        >
          <div
            className="w-full max-w-lg rounded-2xl bg-[#111520] border border-[#202637] p-6 sm:p-7 space-y-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-[#F25100]/15 border border-[#F25100]/40 flex items-center justify-center shrink-0">
                <ShieldAlert className="w-5 h-5 text-[#F25100]" />
              </div>
              <div>
                <p className="text-xs font-bold text-[#F25100] tracking-wide">
                  {ui.trialBadge}
                </p>
                <h3 className="text-lg font-bold text-[#f8fafc]">{ui.trialModalTitle}</h3>
              </div>
            </div>

            <p className="text-sm text-[#cbd5e1] leading-relaxed">{ui.trialModalDesc}</p>

            <button
              type="button"
              onClick={() => setIsTrialModalOpen(false)}
              className="w-full min-h-[48px] px-5 py-3 rounded-xl bg-[#F25100] hover:bg-[#ff6214] text-white text-sm font-bold transition-colors cursor-pointer"
            >
              {ui.trialModalUnderstood}
            </button>
          </div>
        </div>
      )}

      {/* ====================================================================
          MODAL: STUDENT PROFILE EDITOR
         ==================================================================== */}
      {isProfileModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4 no-print"
          onClick={() => setIsProfileModalOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-[#111520] border border-[#202637] p-6 space-y-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-[#202637]">
              <h3 className="text-base font-bold text-[#f8fafc]">
                {lang === 'es'
                  ? 'Datos del Estudiante (Certificado Oficial)'
                  : 'Student Details (Official Certificate)'}
              </h3>
              <button
                type="button"
                onClick={() => setIsProfileModalOpen(false)}
                className="text-[#94a3b8] hover:text-[#f8fafc] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-[#94a3b8] mb-1">
                  {lang === 'es' ? 'Nombre Completo' : 'Full Legal Name'}
                </label>
                <input
                  type="text"
                  value={student.name}
                  placeholder={lang === 'es' ? 'Ej. Javiera Morales Soto' : 'e.g. Alex Rivera'}
                  onChange={(e) => handleUpdateStudent({ name: e.target.value })}
                  className="w-full rounded-lg bg-[#090a0d] border border-[#202637] px-3 py-2 text-sm text-[#f8fafc] focus:border-[#F25100] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#94a3b8] mb-1">
                  {lang === 'es' ? 'RUT o Documento de Identidad' : 'RUT / National ID'}
                </label>
                <input
                  type="text"
                  value={student.rut}
                  placeholder="18.234.567-8"
                  onChange={(e) => handleUpdateStudent({ rut: e.target.value })}
                  className="w-full rounded-lg bg-[#090a0d] border border-[#202637] px-3 py-2 text-sm text-[#f8fafc] focus:border-[#F25100] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#94a3b8] mb-1">
                  {lang === 'es' ? 'Correo Electrónico Académico' : 'Academic Email'}
                </label>
                <input
                  type="email"
                  value={student.email}
                  placeholder="alumno@artesdechile.cl"
                  onChange={(e) => handleUpdateStudent({ email: e.target.value })}
                  className="w-full rounded-lg bg-[#090a0d] border border-[#202637] px-3 py-2 text-sm text-[#f8fafc] focus:border-[#F25100] focus:outline-none"
                />
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsProfileModalOpen(false)}
              className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-[#F25100] hover:bg-[#ff6214] text-white text-sm font-bold transition-colors cursor-pointer"
            >
              {lang === 'es' ? 'Guardar Datos' : 'Save Student Info'}
            </button>
          </div>
        </div>
      )}

      {/* ====================================================================
          FLOATING QUICK GLOSSARY TRIGGER (WHEN READING LONG CHAPTERS)
         ==================================================================== */}
      {mainTab === 'course' && !isQuickGlossaryOpen && !selectedPopupTerm && (
        <button
          type="button"
          onClick={() => setIsQuickGlossaryOpen(true)}
          className="group fixed bottom-5 right-5 z-40 px-4 py-2.5 rounded-full bg-[#111520] border border-[#F25100]/70 hover:bg-[#F25100] text-xs font-bold text-[#f8fafc] hover:text-white shadow-xl transition-colors inline-flex items-center gap-2 cursor-pointer no-print"
        >
          <BookMarked className="w-4 h-4 text-[#F25100] group-hover:text-white shrink-0" />
          <span>{ui.quickGlossaryBtn}</span>
        </button>
      )}

      {/* ====================================================================
          QUICK GLOSSARY SLIDE-OVER DRAWER & TERM POPUP MODAL
         ==================================================================== */}
      <QuickGlossaryDrawer
        isOpen={isQuickGlossaryOpen}
        lang={lang}
        initialChapterId={activeChapterId}
        onClose={() => setIsQuickGlossaryOpen(false)}
        onOpenFullGlossaryTab={() => setMainTab('glossary')}
      />

      <TermPopupModal
        term={selectedPopupTerm}
        lang={lang}
        onClose={() => setSelectedPopupTerm(null)}
        onOpenQuickSearch={() => setIsQuickGlossaryOpen(true)}
      />

      {/* ====================================================================
          MODAL: OFFICIAL INSTITUTIONAL CERTIFICATE (WHITE SHEET)
         ==================================================================== */}
      <CertificateModal
        isOpen={isCertModalOpen}
        lang={lang}
        student={student}
        approvedChaptersCount={approvedCount}
        questionsPassedCount={totalQuestionsPassed}
        onClose={() => setIsCertModalOpen(false)}
        onUpdateStudent={handleUpdateStudent}
        onPrintCertificate={() => triggerPrintDocument('certificate')}
      />

      {/* ====================================================================
          PRINTABLE WHITE A4 DOCUMENTS (@media print)
         ==================================================================== */}
      <PrintableDocuments
        mode={printMode}
        lang={lang}
        student={student}
        project={project}
        approvedChaptersCount={approvedCount}
        questionsPassedCount={totalQuestionsPassed}
      />
    </div>
  );
}
