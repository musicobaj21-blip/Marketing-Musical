import React from 'react';
import { X, Lock, Printer, UserCheck } from 'lucide-react';
import { Language, StudentProfile } from '../types';
import { CertificateSheet } from './CertificateSheet';

interface CertificateModalProps {
  isOpen: boolean;
  lang: Language;
  student: StudentProfile;
  approvedChaptersCount: number;
  questionsPassedCount: number;
  onClose: () => void;
  onUpdateStudent: (patch: Partial<StudentProfile>) => void;
  onPrintCertificate: () => void;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({
  isOpen,
  lang,
  student,
  approvedChaptersCount,
  questionsPassedCount,
  onClose,
  onUpdateStudent,
  onPrintCertificate,
}) => {
  if (!isOpen) return null;

  const canDownload =
    approvedChaptersCount === 9 && questionsPassedCount === 90 && !student.isTrial;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto no-print"
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl my-auto rounded-2xl bg-[#111520] border border-[#202637] p-4 sm:p-6 space-y-5 shadow-2xl max-h-[94vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Executive Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#202637]">
          <div>
            <p className="text-xs font-bold text-[#F25100] tracking-wide">
              {lang === 'es'
                ? 'VISTA PREVIA OFICIAL · INSTITUTO DE LAS ARTES DE CHILE'
                : 'OFFICIAL DIPLOMA PREVIEW · INSTITUTO DE LAS ARTES DE CHILE'}
            </p>
            <h2 className="text-lg font-bold text-[#f8fafc] mt-0.5">
              {lang === 'es'
                ? `Estado de Certificación: ${approvedChaptersCount} / 9 Capítulos Aprobados`
                : `Certification Status: ${approvedChaptersCount} / 9 Chapters Approved`}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="self-end sm:self-auto inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0c0e15] border border-[#202637] hover:border-[#F25100] text-xs font-semibold text-[#f8fafc] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4 text-[#F25100]" />
            <span>{lang === 'es' ? 'Cerrar Vista Previa' : 'Close Preview'}</span>
          </button>
        </div>

        {/* Editable Student Data Bar (if student wants to customize or verify Name/RUT for Diploma) */}
        <div className="rounded-xl bg-[#0c0e15] border border-[#202637] p-3.5 grid grid-cols-1 md:grid-cols-3 gap-3 items-center">
          <div className="flex items-center gap-2 text-xs text-[#94a3b8]">
            <UserCheck className="w-4 h-4 text-[#F25100] shrink-0" />
            <span>
              {lang === 'es'
                ? 'Datos del Titular en el Diploma:'
                : 'Student Details on Diploma:'}
            </span>
          </div>
          <input
            type="text"
            value={student.name}
            placeholder={
              lang === 'es' ? 'Nombre Completo del Alumno' : 'Student Full Legal Name'
            }
            onChange={(e) => onUpdateStudent({ name: e.target.value })}
            className="w-full rounded-lg bg-[#090a0d] border border-[#202637] px-3 py-2 text-xs text-[#f8fafc] placeholder-[#94a3b8]/60 focus:border-[#F25100] focus:outline-none"
          />
          <input
            type="text"
            value={student.rut}
            placeholder={lang === 'es' ? 'RUT o Documento (ej. 18.456.789-K)' : 'RUT / National ID'}
            onChange={(e) => onUpdateStudent({ rut: e.target.value })}
            className="w-full rounded-lg bg-[#090a0d] border border-[#202637] px-3 py-2 text-xs text-[#f8fafc] placeholder-[#94a3b8]/60 focus:border-[#F25100] focus:outline-none"
          />
        </div>

        {/* Pure White Institutional Diploma Preview */}
        <CertificateSheet
          lang={lang}
          student={student}
          approvedChaptersCount={approvedChaptersCount}
          questionsPassedCount={questionsPassedCount}
        />

        {/* Strict Download Lock / Unlock Action Bar */}
        <div className="rounded-xl bg-[#0c0e15] border border-[#202637] p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs font-bold text-[#f8fafc]">
              {canDownload
                ? lang === 'es'
                  ? '✓ Requisitos Académicos Completados (9/9 Módulos · 90/90 Preguntas)'
                  : '✓ All Academic Requirements Met (9/9 Modules · 90/90 Questions)'
                : student.isTrial
                ? lang === 'es'
                  ? 'Emisión Bloqueada en Modo Prueba Gratuita (3 Días)'
                  : 'Certificate Download Locked in 3-Day Free Trial Mode'
                : lang === 'es'
                ? `Descarga Bloqueada — Te faltan ${9 - approvedChaptersCount} capítulos aprobados (10/10) para habilitar la emisión oficial`
                : `Download Locked — Complete ${9 - approvedChaptersCount} remaining chapters (10/10) to unlock official issuance`}
            </p>
            <p className="text-xs text-[#94a3b8]">
              {canDownload
                ? lang === 'es'
                  ? 'Haz clic en el botón naranja para imprimir o guardar como PDF A4 en alta resolución.'
                  : 'Click the orange button to print or save as a high-resolution A4 PDF.'
                : lang === 'es'
                ? 'La vista previa está disponible en todo momento, pero el documento oficial solo se libera al alcanzar 90/90 respuestas correctas con Licencia Perpetua.'
                : 'Preview is always visible, while official PDF export unlocks strictly upon passing 90/90 questions under a Perpetual License.'}
            </p>
          </div>

          {canDownload ? (
            <button
              type="button"
              onClick={onPrintCertificate}
              className="w-full sm:w-auto min-h-[48px] px-6 py-3 rounded-xl bg-[#F25100] hover:bg-[#ff6214] text-white text-xs sm:text-sm font-bold transition-colors inline-flex items-center justify-center gap-2 shrink-0 cursor-pointer"
            >
              <Printer className="w-4 h-4 shrink-0" />
              <span>
                {lang === 'es'
                  ? 'Descargar PDF Oficial / Imprimir Certificado'
                  : 'Download Official PDF / Print Certificate'}
              </span>
            </button>
          ) : (
            <button
              type="button"
              disabled
              className="w-full sm:w-auto min-h-[48px] px-6 py-3 rounded-xl bg-[#161b28] border border-[#334155] text-[#94a3b8] text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 shrink-0 cursor-not-allowed opacity-85"
            >
              <Lock className="w-4 h-4 text-[#F25100] shrink-0" />
              <span>
                {lang === 'es'
                  ? `Descargar PDF Oficial / Imprimir (${approvedChaptersCount}/9)`
                  : `Download Official PDF / Print (${approvedChaptersCount}/9)`}
              </span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
