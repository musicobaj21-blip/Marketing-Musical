import React, { useState } from 'react';
import { Language, StudentProfile } from '../types';

interface CertificateSheetProps {
  lang: Language;
  student: StudentProfile;
  approvedChaptersCount: number;
  questionsPassedCount: number;
}

export const CertificateSheet: React.FC<CertificateSheetProps> = ({
  lang,
  student,
  approvedChaptersCount,
  questionsPassedCount,
}) => {
  const [logoFailed, setLogoFailed] = useState(false);
  const [stampFailed, setStampFailed] = useState(false);
  const [sigFailed, setSigFailed] = useState(false);
  const [qrFailed, setQrFailed] = useState(false);

  const isFullyApproved = approvedChaptersCount === 9 && questionsPassedCount === 90 && !student.isTrial;
  const pct = Math.round((approvedChaptersCount / 9) * 100);
  const currentYear = new Date().getFullYear();

  const displayName =
    student.name.trim() ||
    (lang === 'es' ? 'ESTUDIANTE EN FORMACIÓN' : 'ENROLLED STUDENT');

  // Deterministic verification code from student identity
  const cleanSeed = (student.email || student.rut || student.name || 'IDA2026')
    .replace(/[^a-zA-Z0-9]/g, '')
    .toUpperCase()
    .slice(0, 8);
  const verificationFolio = `IDA-MML-${currentYear}-${cleanSeed || 'CL90'}`;

  const issueDate = new Date().toLocaleDateString(lang === 'es' ? 'es-CL' : 'en-US', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });

  return (
    <div className="font-certificate bg-[#ffffff] text-[#0f172a] border border-[#cbd5e1] relative overflow-hidden shadow-xl select-none">
      {/* Top-right #F25100 Institutional Geometric Accent */}
      <div className="absolute top-0 right-0 w-40 h-2 bg-[#F25100]" />
      <div className="absolute top-0 right-0 w-2 h-24 bg-[#F25100]" />

      <div className="flex min-h-[640px]">
        {/* Left Lateral Light Gray Band (#f8fafc) + Vertical Text + #F25100 Thin Fillet */}
        <div className="hidden sm:flex w-14 bg-[#f8fafc] border-r border-[#e2e8f0] relative items-center justify-center shrink-0">
          <div className="absolute top-0 bottom-0 right-0 w-[2px] bg-[#F25100]" />
          <span
            className="text-[10px] font-bold tracking-[0.34em] text-[#94a3b8] uppercase whitespace-nowrap"
            style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
          >
            INSTITUTO DE LAS ARTES DE CHILE
          </span>
        </div>

        {/* Main Pure White Certificate Body */}
        <div className="flex-1 px-6 py-8 sm:px-12 sm:py-10 flex flex-col justify-between gap-7 bg-[#ffffff]">
          {/* Institutional Centered Header */}
          <div className="text-center space-y-2.5">
            <div className="flex flex-col items-center justify-center gap-2">
              {!logoFailed ? (
                <img
                  src="/images/logo-ida.png"
                  alt="Instituto de las Artes de Chile"
                  referrerPolicy="no-referrer"
                  onError={() => setLogoFailed(true)}
                  className="h-12 object-contain mx-auto"
                />
              ) : (
                <div className="inline-flex items-center gap-2.5 px-4 py-1.5 border border-[#cbd5e1] bg-[#f8fafc]">
                  <div className="w-7 h-7 bg-[#F25100] text-white font-extrabold text-sm flex items-center justify-center">
                    IDA
                  </div>
                  <span className="text-xs sm:text-sm font-extrabold tracking-[0.18em] text-[#0f172a]">
                    INSTITUTO DE LAS ARTES DE CHILE
                  </span>
                </div>
              )}
              {!logoFailed && (
                <p className="text-xs font-extrabold tracking-[0.22em] text-[#0f172a]">
                  INSTITUTO DE LAS ARTES DE CHILE
                </p>
              )}
            </div>

            <div className="pt-2 space-y-1.5">
              <p className="text-[10px] sm:text-[11px] font-bold tracking-[0.25em] text-[#F25100] uppercase">
                {lang === 'es'
                  ? 'CERTIFICACIÓN ACADÉMICA OFICIAL · NCh 2728'
                  : 'OFFICIAL ACADEMIC CERTIFICATION · NCh 2728 STANDARD'}
              </p>
              <h1 className="text-2xl sm:text-4xl font-extrabold tracking-[0.06em] text-[#0f172a] uppercase">
                {lang === 'es' ? 'CERTIFICADO DE APROBACIÓN' : 'CERTIFICATE OF COMPLETION'}
              </h1>
              <p className="text-xs sm:text-sm font-bold tracking-[0.14em] text-[#334155] uppercase pt-0.5">
                {lang === 'es'
                  ? 'CERTIFICACIÓN EN MARKETING MUSICAL Y DESARROLLO ARTÍSTICO'
                  : 'CERTIFICATION IN MUSIC MARKETING & ARTIST DEVELOPMENT'}
              </p>
            </div>
          </div>

          {/* Formal Academic Conferral Body */}
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <p className="text-xs sm:text-sm text-[#475569]">
              {lang === 'es'
                ? 'La Dirección Académica del Instituto de las Artes de Chile certifica que:'
                : 'The Academic Board of Instituto de las Artes de Chile hereby certifies that:'}
            </p>

            <div className="py-2 border-b border-[#cbd5e1]">
              <p className="text-xl sm:text-3xl font-extrabold text-[#0f172a] tracking-wide uppercase">
                {displayName}
              </p>
              {student.rut.trim() && (
                <p className="text-xs font-semibold text-[#475569] mt-1 tracking-wider">
                  {lang === 'es' ? 'RUT / DOCUMENTO:' : 'ID / RUT:'} {student.rut.trim()}
                </p>
              )}
            </div>

            <p className="text-xs sm:text-[13px] text-[#334155] leading-relaxed pt-1">
              {isFullyApproved
                ? lang === 'es'
                  ? 'Ha aprobado satisfactoriamente la totalidad de los 9 Capítulos Progresivos, los Laboratorios Aplicados de Industria Musical, Propiedad Intelectual (Ley 17.336 / SCD), Contratos Discográficos, Estrategia Digital y el 100% de las 90 Evaluaciones Teórico-Prácticas exigidas por el programa Rumie Music Marketing Lab.'
                  : 'Has satisfactorily completed all 9 Progressive Chapters, Applied Music Industry Labs, Intellectual Property & Record Contract Simulations, Digital Growth Strategy, and 100% of the 90 Theoretical-Practical Assessments required by Rumie Music Marketing Lab.'
                : lang === 'es'
                ? `Se encuentra cursando el programa oficial Rumie Music Marketing Lab, registrando a la fecha ${approvedChaptersCount} de 9 Capítulos Progresivos aprobados y ${questionsPassedCount} de 90 Evaluaciones Teórico-Prácticas superadas. La validez definitiva de aprobación requiere completar el 100% curricular (9/9).`
                : `Is currently enrolled in the official Rumie Music Marketing Lab program, having completed ${approvedChaptersCount} of 9 Progressive Chapters and ${questionsPassedCount} of 90 Official Assessments to date. Full certification requires 100% completion (9/9).`}
            </p>
          </div>

          {/* 4-Indicator Pearl Gray Bar (#f8fafc) with #F25100 Left Accent */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="bg-[#f8fafc] border border-[#e2e8f0] border-l-[3px] border-l-[#F25100] px-3.5 py-2.5">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#64748b]">
                {lang === 'es' ? 'Año Académico' : 'Academic Year'}
              </p>
              <p className="text-xs sm:text-sm font-extrabold text-[#0f172a] mt-0.5 tabular-nums">
                {currentYear}
              </p>
            </div>

            <div className="bg-[#f8fafc] border border-[#e2e8f0] border-l-[3px] border-l-[#F25100] px-3.5 py-2.5">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#64748b]">
                {lang === 'es' ? 'Plan Curricular' : 'Curriculum'}
              </p>
              <p className="text-xs sm:text-sm font-extrabold text-[#0f172a] mt-0.5 tabular-nums">
                {approvedChaptersCount}/9 {lang === 'es' ? 'Capítulos' : 'Chapters'}
              </p>
            </div>

            <div className="bg-[#f8fafc] border border-[#e2e8f0] border-l-[3px] border-l-[#F25100] px-3.5 py-2.5">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#64748b]">
                {lang === 'es' ? 'Evaluaciones' : 'Assessments'}
              </p>
              <p className="text-xs sm:text-sm font-extrabold text-[#0f172a] mt-0.5 tabular-nums">
                {questionsPassedCount}/90 {lang === 'es' ? 'Superadas' : 'Passed'}
              </p>
            </div>

            <div className="bg-[#f8fafc] border border-[#e2e8f0] border-l-[3px] border-l-[#F25100] px-3.5 py-2.5">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#64748b]">
                {lang === 'es' ? 'Calificación Final' : 'Final Grade'}
              </p>
              <p
                className={`text-xs sm:text-sm font-extrabold mt-0.5 tabular-nums ${
                  isFullyApproved ? 'text-[#059669]' : 'text-[#F25100]'
                }`}
              >
                {isFullyApproved
                  ? lang === 'es'
                    ? 'NOTA 7.0 · APROBADO'
                    : 'GRADE 7.0 · PASSED'
                  : lang === 'es'
                  ? `EN CURSO (${pct}%)`
                  : `IN PROGRESS (${pct}%)`}
              </p>
            </div>
          </div>

          {/* Symmetrical 3-Column Bottom Row: Stamp | Signature | Verification QR */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 items-end pt-3 border-t border-[#e2e8f0]">
            {/* Left: Official Coordination Stamp */}
            <div className="flex flex-col items-center text-center">
              {!stampFailed ? (
                <img
                  src="/images/timbre-coordinacion.png"
                  alt="Timbre Coordinación Académica"
                  referrerPolicy="no-referrer"
                  onError={() => setStampFailed(true)}
                  className="h-20 w-20 object-contain mb-1"
                />
              ) : (
                <svg
                  viewBox="0 0 110 110"
                  className="w-20 h-20 mb-1 text-[#1e293b]"
                  aria-label="Timbre Oficial Instituto de las Artes de Chile"
                >
                  <circle
                    cx="55"
                    cy="55"
                    r="50"
                    fill="none"
                    stroke="#334155"
                    strokeWidth="2"
                  />
                  <circle
                    cx="55"
                    cy="55"
                    r="44"
                    fill="none"
                    stroke="#F25100"
                    strokeWidth="1"
                    strokeDasharray="3 2"
                  />
                  <text
                    x="55"
                    y="43"
                    textAnchor="middle"
                    fontSize="7.5"
                    fontWeight="700"
                    fill="#0f172a"
                    letterSpacing="1"
                  >
                    COORDINACIÓN
                  </text>
                  <text
                    x="55"
                    y="55"
                    textAnchor="middle"
                    fontSize="9"
                    fontWeight="800"
                    fill="#F25100"
                    letterSpacing="1.2"
                  >
                    IDA CHILE
                  </text>
                  <text
                    x="55"
                    y="67"
                    textAnchor="middle"
                    fontSize="7"
                    fontWeight="700"
                    fill="#334155"
                    letterSpacing="1"
                  >
                    NCh 2728
                  </text>
                </svg>
              )}
              <p className="text-[10px] font-bold text-[#334155] uppercase tracking-wider">
                {lang === 'es' ? 'Timbre Coordinación Académica' : 'Academic Coordination Seal'}
              </p>
              <p className="text-[9px] text-[#64748b]">{issueDate}</p>
            </div>

            {/* Center: Director General Signature */}
            <div className="flex flex-col items-center text-center">
              {!sigFailed ? (
                <img
                  src="/images/firma-francisco.png"
                  alt="Firma Francisco Rumie Merino"
                  referrerPolicy="no-referrer"
                  onError={() => setSigFailed(true)}
                  className="h-14 object-contain mb-1"
                />
              ) : (
                <svg
                  viewBox="0 0 200 56"
                  className="h-14 w-44 mb-1"
                  aria-label="Firma Director General"
                >
                  <path
                    d="M18 40 C36 12, 52 14, 60 34 C68 18, 86 16, 94 35 C106 20, 125 10, 146 28 C156 36, 170 24, 184 20"
                    fill="none"
                    stroke="#0f172a"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M42 45 L162 42"
                    fill="none"
                    stroke="#F25100"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                  />
                </svg>
              )}
              <div className="w-48 border-t border-[#94a3b8] pt-1.5">
                <p className="text-[11px] font-extrabold text-[#0f172a]">
                  Francisco Rumie Merino
                </p>
                <p className="text-[9px] font-semibold text-[#475569] uppercase tracking-wider">
                  {lang === 'es'
                    ? 'Director General · Instituto de las Artes de Chile'
                    : 'General Director · Instituto de las Artes de Chile'}
                </p>
              </div>
            </div>

            {/* Right: Verification QR Code */}
            <div className="flex flex-col items-center text-center">
              {!qrFailed ? (
                <img
                  src={`/certificado-oficial/qr/${verificationFolio}.png`}
                  alt="Código QR Verificación"
                  referrerPolicy="no-referrer"
                  onError={() => setQrFailed(true)}
                  className="w-20 h-20 object-contain mb-1 border border-[#e2e8f0] p-1"
                />
              ) : (
                <div className="w-20 h-20 mb-1 border border-[#cbd5e1] p-1.5 bg-white flex items-center justify-center">
                  <svg viewBox="0 0 64 64" className="w-full h-full" aria-label="QR Verificación">
                    <rect x="2" y="2" width="18" height="18" fill="none" stroke="#0f172a" strokeWidth="4" />
                    <rect x="8" y="8" width="6" height="6" fill="#0f172a" />
                    <rect x="44" y="2" width="18" height="18" fill="none" stroke="#0f172a" strokeWidth="4" />
                    <rect x="50" y="8" width="6" height="6" fill="#0f172a" />
                    <rect x="2" y="44" width="18" height="18" fill="none" stroke="#0f172a" strokeWidth="4" />
                    <rect x="8" y="50" width="6" height="6" fill="#0f172a" />
                    <rect x="26" y="6" width="6" height="6" fill="#0f172a" />
                    <rect x="26" y="18" width="6" height="12" fill="#0f172a" />
                    <rect x="6" y="26" width="12" height="6" fill="#0f172a" />
                    <rect x="24" y="34" width="14" height="6" fill="#F25100" />
                    <rect x="42" y="26" width="6" height="14" fill="#0f172a" />
                    <rect x="52" y="28" width="8" height="6" fill="#0f172a" />
                    <rect x="28" y="46" width="6" height="14" fill="#0f172a" />
                    <rect x="40" y="46" width="12" height="6" fill="#0f172a" />
                    <rect x="48" y="54" width="12" height="6" fill="#0f172a" />
                  </svg>
                </div>
              )}
              <p className="text-[9px] font-bold text-[#334155] uppercase tracking-wider">
                {lang === 'es' ? 'Verificación QR Oficial' : 'Official QR Verification'}
              </p>
              <p className="font-mono-tabular text-[9px] text-[#64748b]">{verificationFolio}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
