import React from 'react';
import {
  ArtistProjectData,
  Language,
  PrintDocumentMode,
  StudentProfile,
} from '../types';
import { CertificateSheet } from './CertificateSheet';
import { addDaysToDateStr } from './labs/LabChapters6To9';

interface PrintableDocumentsProps {
  mode: PrintDocumentMode;
  lang: Language;
  student: StudentProfile;
  project: ArtistProjectData;
  approvedChaptersCount: number;
  questionsPassedCount: number;
}

export const PrintableDocuments: React.FC<PrintableDocumentsProps> = ({
  mode,
  lang,
  student,
  project,
  approvedChaptersCount,
  questionsPassedCount,
}) => {
  if (mode === 'none') return null;

  const today = new Date().toLocaleDateString(lang === 'es' ? 'es-CL' : 'en-US', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });

  if (mode === 'certificate') {
    return (
      <div className="hidden print-only bg-white text-slate-900 p-2">
        <CertificateSheet
          lang={lang}
          student={student}
          approvedChaptersCount={approvedChaptersCount}
          questionsPassedCount={questionsPassedCount}
        />
      </div>
    );
  }

  if (mode === 'split-sheet') {
    const cs = project.contractsAndSplits;
    return (
      <div className="hidden print-only font-certificate bg-white text-slate-900 p-8 space-y-6">
        <div className="border-b-2 border-[#F25100] pb-4 flex items-start justify-between">
          <div>
            <p className="text-[10px] font-bold tracking-[0.2em] text-[#F25100] uppercase">
              RUMIE MUSIC MARKETING LAB · LEGAL STUDIO
            </p>
            <h1 className="text-2xl font-extrabold text-slate-900 mt-1">
              {lang === 'es'
                ? 'ACUERDO DE REPARTO DE DERECHOS (SPLIT SHEET)'
                : 'MUSIC COPYRIGHT & MASTER SPLIT SHEET AGREEMENT'}
            </h1>
            <p className="text-xs text-slate-600 mt-1">
              {lang === 'es'
                ? 'Documento declarativo de porcentajes de Obra Musical (Ley 17.336 / SCD) y Fonograma (Máster)'
                : 'Binding declaration of Musical Composition (Publishing) and Sound Recording (Master) ownership shares'}
            </p>
          </div>
          <div className="text-right text-xs text-slate-600">
            <p className="font-bold text-slate-900">{today}</p>
            <p className="font-mono-tabular">ISRC: {cs.isrcCode || '—'}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 bg-slate-50 border border-slate-200 p-4 text-xs">
          <div>
            <span className="text-slate-500 block">
              {lang === 'es' ? 'Título Oficial de la Obra / Fonograma:' : 'Work / Track Title:'}
            </span>
            <strong className="text-sm text-slate-900">{cs.songTitle || '—'}</strong>
          </div>
          <div>
            <span className="text-slate-500 block">
              {lang === 'es' ? 'Proyecto / Artista Principal:' : 'Primary Artist Project:'}
            </span>
            <strong className="text-sm text-slate-900">
              {project.identity.artistName || student.name || '—'}
            </strong>
          </div>
        </div>

        <table className="w-full border-collapse border border-slate-300 text-xs">
          <thead>
            <tr className="bg-slate-100 text-left">
              <th className="border border-slate-300 p-2.5">
                {lang === 'es' ? 'Nombre Legal & RUT/ID' : 'Legal Name & Tax ID'}
              </th>
              <th className="border border-slate-300 p-2.5">
                {lang === 'es' ? 'Rol Artístico' : 'Role'}
              </th>
              <th className="border border-slate-300 p-2.5">
                {lang === 'es' ? 'Sociedad / IPI (SCD)' : 'PRO / IPI Number'}
              </th>
              <th className="border border-slate-300 p-2.5 text-right">
                {lang === 'es' ? '% Obra (Autor)' : '% Publishing'}
              </th>
              <th className="border border-slate-300 p-2.5 text-right">
                {lang === 'es' ? '% Máster' : '% Master'}
              </th>
            </tr>
          </thead>
          <tbody>
            {cs.contributors.map((c) => (
              <tr key={c.id}>
                <td className="border border-slate-300 p-2.5">
                  <p className="font-bold text-slate-900">{c.legalName || '—'}</p>
                  <p className="text-slate-600">{c.rutOrId || '—'}</p>
                </td>
                <td className="border border-slate-300 p-2.5">{c.role}</td>
                <td className="border border-slate-300 p-2.5 font-mono-tabular">
                  {c.societyIpi}
                </td>
                <td className="border border-slate-300 p-2.5 text-right font-mono-tabular font-bold">
                  {c.publishingShare}%
                </td>
                <td className="border border-slate-300 p-2.5 text-right font-mono-tabular font-bold">
                  {c.masterShare}%
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <p className="text-[11px] text-slate-700 leading-relaxed">
          {lang === 'es'
            ? 'Los firmantes declaran de libre y mutuo acuerdo que los porcentajes arriba indicados reflejan fielmente su participación creativa y patrimonial sobre la composición musical y la fijación fonográfica señalada, obligándose a respetar estas proporciones en su inscripción ante SCD, distribuidoras digitales y licencias de sincronización.'
            : 'The undersigned rightsholders mutually agree and warrant that the percentages stated above accurately govern all worldwide publishing and master recording revenues, registrations, and synchronization licenses for the work.'}
        </p>

        <div className="grid grid-cols-2 gap-8 pt-8">
          {cs.contributors.map((c, idx) => (
            <div key={c.id} className="pt-10 border-t border-slate-400 text-xs">
              <p className="font-bold text-slate-900">
                {c.legalName || `${lang === 'es' ? 'Titular' : 'Rightsholder'} #${idx + 1}`}
              </p>
              <p className="text-slate-600">ID / RUT: {c.rutOrId || '________________'}</p>
              <p className="text-slate-500 mt-1">
                {lang === 'es' ? 'Firma y Fecha' : 'Signature & Date'}
              </p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // STRATEGIC PLAN & CONSOLIDATED EPK DOSSIER
  const ma = project.metaAds;
  const impressions = Math.round((ma.budgetClp / Math.max(100, ma.cpmClp)) * 1000);
  const clicks = Math.round(impressions * (ma.ctrPercent / 100));
  const conversions = Math.round(clicks * (ma.landingConversionPercent / 100));

  return (
    <div className="hidden print-only font-certificate bg-white text-slate-900 p-8 space-y-6">
      <div className="border-b-2 border-[#F25100] pb-4 flex items-start justify-between">
        <div>
          <p className="text-[10px] font-bold tracking-[0.2em] text-[#F25100] uppercase">
            RUMIE MUSIC MARKETING LAB · INSTITUTO DE LAS ARTES DE CHILE
          </p>
          <h1 className="text-2xl font-extrabold text-slate-900 mt-1">
            {project.identity.artistName ||
              (lang === 'es'
                ? 'DOSSIER ARTÍSTICO (EPK) & PLAN ESTRATÉGICO ANUAL'
                : 'EXECUTIVE ARTIST EPK & 12-MONTH STRATEGIC PLAN')}
          </h1>
          <p className="text-xs text-slate-600 mt-0.5">
            {project.identity.genreSubgenre} · {project.identity.archetype}
          </p>
        </div>
        <div className="text-right text-xs text-slate-600">
          <p className="font-bold text-slate-900">{student.name || '—'}</p>
          <p>{today}</p>
        </div>
      </div>

      {/* 1. Brand & Bio */}
      <section className="space-y-2 border border-slate-200 p-4">
        <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#F25100]">
          {lang === 'es' ? '1. Identidad Artística & Propuesta de Valor' : '1. Brand Identity & UVP'}
        </h2>
        <p className="text-xs text-slate-800">
          <strong>PUV / UVP:</strong> {project.identity.uniqueValueProp}
        </p>
        <p className="text-xs text-slate-700 leading-relaxed">
          <strong>Bio:</strong> {project.identity.shortBio}
        </p>
      </section>

      {/* 2. Fan Persona & EPK */}
      <div className="grid grid-cols-2 gap-4">
        <section className="space-y-1.5 border border-slate-200 p-4 text-xs">
          <h2 className="font-extrabold uppercase tracking-wider text-[#F25100]">
            {lang === 'es' ? '2. Audiencia Objetivo (Fan Persona)' : '2. Target Fan Persona'}
          </h2>
          <p>
            <strong>{lang === 'es' ? 'Edad:' : 'Age:'}</strong> {project.fanPersona.ageRange}
          </p>
          <p>
            <strong>{lang === 'es' ? 'Mercados:' : 'Markets:'}</strong>{' '}
            {project.fanPersona.focusLocations}
          </p>
          <p>
            <strong>Fans Also Like:</strong>{' '}
            {project.fanPersona.similarArtists.filter(Boolean).join(', ')}
          </p>
          <p>
            <strong>{lang === 'es' ? 'Nodos Culturales:' : 'Cultural Nodes:'}</strong>{' '}
            {project.fanPersona.culturalInterests}
          </p>
        </section>

        <section className="space-y-1.5 border border-slate-200 p-4 text-xs">
          <h2 className="font-extrabold uppercase tracking-wider text-[#F25100]">
            {lang === 'es' ? '3. Prensa, Show en Vivo & Booking' : '3. Press, Live Rider & Booking'}
          </h2>
          <p>
            <strong>{lang === 'es' ? 'Hitos:' : 'Milestones:'}</strong> {project.epk.milestones}
          </p>
          <p className="italic text-slate-700">
            "{project.epk.pressQuote}" — {project.epk.pressSource}
          </p>
          <p>
            <strong>Rider / Live:</strong> {project.epk.liveFormatRider}
          </p>
          <p>
            <strong>Booking:</strong> {project.epk.bookingContactName} ·{' '}
            {project.epk.bookingEmailPhone}
          </p>
        </section>
      </div>

      {/* 4. Countdown & Meta Ads */}
      <div className="grid grid-cols-2 gap-4 text-xs">
        <section className="space-y-1.5 border border-slate-200 p-4">
          <h2 className="font-extrabold uppercase tracking-wider text-[#F25100]">
            {lang === 'es' ? '4. Cronograma de Lanzamiento 360°' : '4. Release Rollout Schedule'}
          </h2>
          <p>
            <strong>
              {project.releasePlan.releaseTitle} ({project.releasePlan.releaseFormat})
            </strong>
          </p>
          <p>
            T-28 ({lang === 'es' ? 'Distribuidora' : 'Upload'}):{' '}
            {addDaysToDateStr(project.releasePlan.releaseDate, -28, lang)}
          </p>
          <p>
            T-21 (Pitch Spotify): {addDaysToDateStr(project.releasePlan.releaseDate, -21, lang)}
          </p>
          <p>
            T-14 (Pre-Save / Teasers):{' '}
            {addDaysToDateStr(project.releasePlan.releaseDate, -14, lang)}
          </p>
          <p className="font-bold">
            Día 0 ({lang === 'es' ? 'Estreno Oficial' : 'Release Day'}):{' '}
            {addDaysToDateStr(project.releasePlan.releaseDate, 0, lang)}
          </p>
        </section>

        <section className="space-y-1.5 border border-slate-200 p-4">
          <h2 className="font-extrabold uppercase tracking-wider text-[#F25100]">
            {lang === 'es' ? '5. Proyección Meta Ads & Split Sheet' : '5. Meta Ads & Split Summary'}
          </h2>
          <p>
            <strong>{lang === 'es' ? 'Presupuesto Ads:' : 'Ad Budget:'}</strong> $
            {ma.budgetClp.toLocaleString('es-CL')} CLP (CPM ${ma.cpmClp.toLocaleString('es-CL')}{' '}
            · CTR {ma.ctrPercent}%)
          </p>
          <p>
            <strong>{lang === 'es' ? 'Proyección:' : 'Projection:'}</strong>{' '}
            {impressions.toLocaleString('es-CL')} impr. → {clicks.toLocaleString('es-CL')} clics →{' '}
            <strong>{conversions.toLocaleString('es-CL')}</strong>{' '}
            {lang === 'es' ? 'oyentes convertidos' : 'converted listeners'}
          </p>
          <p>
            <strong>Split Sheet ({project.contractsAndSplits.songTitle}):</strong>{' '}
            {project.contractsAndSplits.contributors
              .map((c) => `${c.legalName || c.stageName} (${c.publishingShare}% Aut / ${c.masterShare}% Mst)`)
              .join(' · ')}
          </p>
        </section>
      </div>

      {/* 6. 6–12 Month Goals */}
      <section className="space-y-2 border border-slate-200 p-4 text-xs">
        <h2 className="font-extrabold uppercase tracking-wider text-[#F25100]">
          {lang === 'es'
            ? '6. Hoja de Ruta Estratégica a 6 y 12 Meses'
            : '6. 6-Month & 12-Month Career Roadmap'}
        </h2>
        <p>
          <strong>6 {lang === 'es' ? 'Meses:' : 'Months:'}</strong>{' '}
          {project.careerStrategy.goal6Months}
        </p>
        <p>
          <strong>12 {lang === 'es' ? 'Meses:' : 'Months:'}</strong>{' '}
          {project.careerStrategy.goal12Months}
        </p>
        <p>
          <strong>{lang === 'es' ? 'Mix de Ingresos:' : 'Revenue Mix:'}</strong>{' '}
          {project.careerStrategy.revenueMixTarget}
        </p>
      </section>
    </div>
  );
};
