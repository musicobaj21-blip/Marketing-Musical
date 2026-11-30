import React, { useState, useEffect } from 'react';
import {
  CheckCircle2,
  XCircle,
  BookOpenCheck,
  RotateCcw,
  Award,
  Lock,
} from 'lucide-react';
import { ChapterData, Language } from '../types';
import { tText } from '../data/curriculum';

interface QuizEngineProps {
  chapter: ChapterData;
  lang: Language;
  isAlreadyApproved: boolean;
  isTrial: boolean;
  approvedChaptersCount: number;
  onRecordResult: (chapterId: number, score: number) => void;
  onAdvanceNextChapter: () => void;
  onOpenCertificate: () => void;
  onShowTrialNotice: () => void;
}

const LETTERS = ['A', 'B', 'C', 'D'] as const;

export const QuizEngine: React.FC<QuizEngineProps> = ({
  chapter,
  lang,
  isAlreadyApproved,
  isTrial,
  approvedChaptersCount,
  onRecordResult,
  onAdvanceNextChapter,
  onOpenCertificate,
  onShowTrialNotice,
}) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<(number | null)[]>(
    Array(chapter.quiz.length).fill(null)
  );
  const [isFinished, setIsFinished] = useState(false);

  // Reset local quiz state when chapter changes
  useEffect(() => {
    setCurrentIdx(0);
    setSelectedAnswers(Array(chapter.quiz.length).fill(null));
    setIsFinished(false);
  }, [chapter.id, chapter.quiz.length]);

  const totalQuestions = chapter.quiz.length;
  const currentQ = chapter.quiz[currentIdx];
  const chosenOption = selectedAnswers[currentIdx];
  const hasAnsweredCurrent = chosenOption !== null;

  const handleSelectOption = (optionIdx: number) => {
    if (hasAnsweredCurrent) return;
    const next = [...selectedAnswers];
    next[currentIdx] = optionIdx;
    setSelectedAnswers(next);
  };

  const handleNext = () => {
    if (currentIdx < totalQuestions - 1) {
      setCurrentIdx((prev) => prev + 1);
    } else {
      const finalScore = selectedAnswers.reduce<number>((acc, ans, idx) => {
        return ans === chapter.quiz[idx].correctIndex ? acc + 1 : acc;
      }, 0);
      onRecordResult(chapter.id, finalScore);
      setIsFinished(true);
    }
  };

  const handleRetry = () => {
    setCurrentIdx(0);
    setSelectedAnswers(Array(totalQuestions).fill(null));
    setIsFinished(false);
  };

  if (isFinished) {
    const score = selectedAnswers.reduce<number>((acc, ans, idx) => {
      return ans === chapter.quiz[idx].correctIndex ? acc + 1 : acc;
    }, 0);
    const passedPerfect = score === totalQuestions;
    const allNineCompleted = passedPerfect && approvedChaptersCount === 9 && !isTrial;

    return (
      <div className="space-y-6">
        <div
          className={`rounded-2xl border p-6 sm:p-8 space-y-5 ${
            passedPerfect
              ? 'bg-[#111520] border-[#10b981]/60'
              : 'bg-[#111520] border-[#ef4444]/50'
          }`}
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#202637]">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                {passedPerfect ? (
                  <CheckCircle2 className="w-6 h-6 text-[#10b981] shrink-0" />
                ) : (
                  <XCircle className="w-6 h-6 text-[#ef4444] shrink-0" />
                )}
                <span
                  className={`text-xs font-bold tracking-wide ${
                    passedPerfect ? 'text-[#10b981]' : 'text-[#ef4444]'
                  }`}
                >
                  {passedPerfect
                    ? lang === 'es'
                      ? 'MÓDULO APROBADO CON EXCELENCIA (10/10)'
                      : 'MODULE PASSED WITH EXCELLENCE (10/10)'
                    : lang === 'es'
                    ? 'EVALUACIÓN PENDIENTE — REQUIERE 10/10 PARA CERTIFICACIÓN OFICIAL'
                    : 'ASSESSMENT PENDING — 10/10 REQUIRED FOR OFFICIAL CERTIFICATION'}
                </span>
              </div>
              <h3 className="text-2xl font-extrabold text-[#f8fafc]">
                {lang === 'es' ? 'Resultado Obtenido:' : 'Final Score:'}{' '}
                <span className="font-mono-tabular">
                  {score} / {totalQuestions}
                </span>
              </h3>
            </div>

            <div className="font-mono-tabular text-3xl font-extrabold px-5 py-3 rounded-xl bg-[#090a0d] border border-[#202637] text-[#f8fafc] self-start">
              {Math.round((score / totalQuestions) * 100)}%
            </div>
          </div>

          <p className="text-sm text-[#cbd5e1] leading-relaxed">
            {allNineCompleted
              ? lang === 'es'
                ? '¡Felicitaciones! Has aprobado los 9 Capítulos (9/9) y las 90 Evaluaciones Oficiales. Tu Certificado Oficial NCh 2728 ya se encuentra desbloqueado para descarga e impresión en PDF.'
                : 'Congratulations! You have passed all 9 Chapters (9/9) and all 90 Official Assessments. Your Official NCh 2728 Certificate is now unlocked for PDF download and printing.'
              : passedPerfect
              ? lang === 'es'
                ? `¡Excelente dominio técnico! Este Capítulo 0${chapter.id} quedó acreditado con 10/10 (${approvedChaptersCount} de 9 capítulos aprobados rumbo a tu Certificado Oficial).`
                : `Outstanding mastery! Chapter 0${chapter.id} is now accredited at 10/10 (${approvedChaptersCount} of 9 chapters passed toward your Official Certificate).`
              : lang === 'es'
              ? `Obtuviste ${score} de 10 respuestas correctas. Para acreditar este módulo hacia la emisión de tu Certificado Oficial del Instituto de las Artes de Chile debes alcanzar 10/10. Revisa el detalle inferior y vuelve a intentarlo.`
              : `You scored ${score} out of 10. Accrediting this module toward your Official Certificate requires 10/10 mastery. Review your answers below and retry.`}
          </p>

          {/* Primary Action Button */}
          <div className="pt-2 flex flex-wrap gap-3">
            {passedPerfect ? (
              allNineCompleted ? (
                <button
                  type="button"
                  onClick={onOpenCertificate}
                  className="w-full sm:w-auto min-h-[48px] px-6 py-3.5 rounded-xl bg-[#F25100] hover:bg-[#ff6214] text-white text-sm font-bold transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Award className="w-5 h-5 shrink-0" />
                  <span>
                    {lang === 'es'
                      ? 'Abrir Certificado Oficial Aprobado (9/9) →'
                      : 'Open Approved Official Certificate (9/9) →'}
                  </span>
                </button>
              ) : isTrial ? (
                <button
                  type="button"
                  onClick={onShowTrialNotice}
                  className="w-full sm:w-auto min-h-[48px] px-6 py-3.5 rounded-xl bg-[#F25100] hover:bg-[#ff6214] text-white text-sm font-bold transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Lock className="w-4 h-4 shrink-0" />
                  <span>
                    {lang === 'es'
                      ? `Activar Licencia Perpetua (Capítulos 2 al 9)`
                      : `Activate Perpetual License (Chapters 2–9)`}
                  </span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onAdvanceNextChapter}
                  className="w-full sm:w-auto min-h-[48px] px-6 py-3.5 rounded-xl bg-[#F25100] hover:bg-[#ff6214] text-white text-sm font-bold transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>
                    {chapter.id < 9
                      ? lang === 'es'
                        ? `Continuar al Capítulo 0${chapter.id + 1} →`
                        : `Continue to Chapter 0${chapter.id + 1} →`
                      : lang === 'es'
                      ? 'Ir al Siguiente Capítulo Pendiente →'
                      : 'Go to Next Pending Chapter →'}
                  </span>
                </button>
              )
            ) : (
              <button
                type="button"
                onClick={handleRetry}
                className="w-full sm:w-auto min-h-[48px] px-6 py-3.5 rounded-xl bg-[#F25100] hover:bg-[#ff6214] text-white text-sm font-bold transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4 shrink-0" />
                <span>
                  {lang === 'es'
                    ? 'Reintentar Evaluación (Buscar 10/10)'
                    : 'Retry Assessment (Target 10/10)'}
                </span>
              </button>
            )}

            {passedPerfect && (
              <button
                type="button"
                onClick={handleRetry}
                className="min-h-[48px] px-5 py-3.5 rounded-xl bg-[#0c0e15] border border-[#202637] hover:border-[#334155] text-sm font-semibold text-[#94a3b8] hover:text-[#f8fafc] transition-colors cursor-pointer"
              >
                {lang === 'es' ? 'Practicar Nuevamente' : 'Practice Again'}
              </button>
            )}
          </div>
        </div>

        {/* Full Question Breakdown Summary */}
        <div className="rounded-2xl bg-[#111520] border border-[#202637] p-6 space-y-4">
          <h4 className="text-sm font-bold text-[#f8fafc]">
            {lang === 'es'
              ? 'Resumen Completo de Respuestas del Capítulo'
              : 'Complete Assessment Review'}
          </h4>
          <div className="space-y-3">
            {chapter.quiz.map((q, idx) => {
              const userAns = selectedAnswers[idx];
              const isOk = userAns === q.correctIndex;
              return (
                <div
                  key={q.id}
                  className={`rounded-xl border p-4 space-y-2 ${
                    isOk
                      ? 'bg-[#090a0d] border-[#10b981]/30'
                      : 'bg-[#090a0d] border-[#ef4444]/40'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-sm font-semibold text-[#f8fafc]">
                      <span className="font-mono-tabular text-[#F25100] mr-1.5">
                        {idx + 1}.
                      </span>
                      {tText(q.question, lang)}
                    </p>
                    {isOk ? (
                      <CheckCircle2 className="w-4 h-4 text-[#10b981] shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="w-4 h-4 text-[#ef4444] shrink-0 mt-0.5" />
                    )}
                  </div>
                  {!isOk && userAns !== null && (
                    <p className="text-xs text-[#ef4444]">
                      {lang === 'es' ? 'Tu respuesta: ' : 'Your answer: '}
                      {LETTERS[userAns]}) {q.options[lang][userAns]}
                    </p>
                  )}
                  <p className="text-xs text-[#10b981] font-medium">
                    {lang === 'es' ? 'Respuesta correcta: ' : 'Correct answer: '}
                    {LETTERS[q.correctIndex]}) {q.options[lang][q.correctIndex]}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  const isCorrect = chosenOption === currentQ.correctIndex;

  return (
    <div className="rounded-2xl bg-[#111520] border border-[#202637] p-6 sm:p-8 space-y-6">
      {/* Top Question Progress */}
      <div className="space-y-3">
        <div className="flex items-center justify-between text-xs">
          <span className="font-bold text-[#F25100] tracking-wide">
            {lang === 'es'
              ? `PREGUNTA ${currentIdx + 1} DE ${totalQuestions}`
              : `QUESTION ${currentIdx + 1} OF ${totalQuestions}`}
          </span>
          <span className="text-[#94a3b8] font-mono-tabular">
            {isAlreadyApproved
              ? lang === 'es'
                ? '✓ Capítulo ya aprobado (10/10)'
                : '✓ Chapter already passed (10/10)'
              : lang === 'es'
              ? 'Meta exigida: 10 / 10'
              : 'Required score: 10 / 10'}
          </span>
        </div>

        {/* 10-step progress bar */}
        <div className="grid grid-cols-10 gap-1.5">
          {chapter.quiz.map((q, idx) => {
            const ans = selectedAnswers[idx];
            let bg = 'bg-[#202637]';
            if (ans !== null) {
              bg = ans === q.correctIndex ? 'bg-[#10b981]' : 'bg-[#ef4444]';
            } else if (idx === currentIdx) {
              bg = 'bg-[#F25100]';
            }
            return <div key={q.id} className={`h-2 rounded-full ${bg} transition-colors`} />;
          })}
        </div>
      </div>

      {/* Question Prompt */}
      <h3 className="text-lg sm:text-xl font-bold text-[#f8fafc] leading-snug">
        {tText(currentQ.question, lang)}
      </h3>

      {/* 4 Options (A, B, C, D) */}
      <div className="space-y-3">
        {currentQ.options[lang].map((optText, optIdx) => {
          const isSelected = chosenOption === optIdx;
          const isRightOption = currentQ.correctIndex === optIdx;

          let cardStyle =
            'bg-[#0c0e15] border-[#202637] hover:border-[#F25100] text-[#f8fafc] cursor-pointer';
          let badgeStyle = 'bg-[#111520] border-[#202637] text-[#94a3b8]';

          if (hasAnsweredCurrent) {
            if (isRightOption) {
              cardStyle = 'bg-[#10b981]/15 border-[#10b981] text-[#f8fafc] cursor-default';
              badgeStyle = 'bg-[#10b981] border-[#10b981] text-white';
            } else if (isSelected && !isRightOption) {
              cardStyle = 'bg-[#ef4444]/15 border-[#ef4444] text-[#f8fafc] cursor-default';
              badgeStyle = 'bg-[#ef4444] border-[#ef4444] text-white';
            } else {
              cardStyle = 'bg-[#090a0d] border-[#202637] text-[#94a3b8]/70 cursor-default';
            }
          }

          return (
            <button
              key={optIdx}
              type="button"
              disabled={hasAnsweredCurrent}
              onClick={() => handleSelectOption(optIdx)}
              className={`w-full flex items-start gap-3.5 p-4 rounded-xl border text-left transition-colors ${cardStyle}`}
            >
              <span
                className={`w-7 h-7 rounded-lg border font-mono-tabular text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 ${badgeStyle}`}
              >
                {LETTERS[optIdx]}
              </span>
              <span className="text-sm sm:text-[15px] leading-relaxed flex-1">{optText}</span>
              {hasAnsweredCurrent && isRightOption && (
                <CheckCircle2 className="w-5 h-5 text-[#10b981] shrink-0 mt-0.5" />
              )}
              {hasAnsweredCurrent && isSelected && !isRightOption && (
                <XCircle className="w-5 h-5 text-[#ef4444] shrink-0 mt-0.5" />
              )}
            </button>
          );
        })}
      </div>

      {/* Immediate Feedback + Pedagogical Analysis Box + Tall Orange Next Button */}
      {hasAnsweredCurrent && (
        <div className="space-y-5 pt-2">
          <div
            className={`rounded-xl border p-5 space-y-2 ${
              isCorrect
                ? 'bg-[#10b981]/10 border-[#10b981]/50'
                : 'bg-[#ef4444]/10 border-[#ef4444]/50'
            }`}
          >
            <div className="flex items-center gap-2">
              <BookOpenCheck
                className={`w-4 h-4 shrink-0 ${
                  isCorrect ? 'text-[#10b981]' : 'text-[#ef4444]'
                }`}
              />
              <span
                className={`text-xs font-bold tracking-wide ${
                  isCorrect ? 'text-[#10b981]' : 'text-[#ef4444]'
                }`}
              >
                {isCorrect
                  ? lang === 'es'
                    ? '✓ RESPUESTA CORRECTA · ANÁLISIS PEDAGÓGICO'
                    : '✓ CORRECT ANSWER · PEDAGOGICAL ANALYSIS'
                  : lang === 'es'
                  ? '× RESPUESTA INCORRECTA · ANÁLISIS PEDAGÓGICO'
                  : '× INCORRECT ANSWER · PEDAGOGICAL ANALYSIS'}
              </span>
            </div>
            <p className="text-sm text-[#f8fafc] leading-relaxed">
              {tText(currentQ.explanation, lang)}
            </p>
          </div>

          <button
            type="button"
            onClick={handleNext}
            className="w-full min-h-[48px] py-[14px] px-[24px] rounded-xl bg-[#F25100] hover:bg-[#ff6214] text-white text-sm sm:text-base font-bold transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>
              {currentIdx < totalQuestions - 1
                ? lang === 'es'
                  ? 'Siguiente Pregunta →'
                  : 'Next Question →'
                : lang === 'es'
                ? 'Ver Calificación del Capítulo →'
                : 'View Chapter Score →'}
            </span>
          </button>
        </div>
      )}
    </div>
  );
};
