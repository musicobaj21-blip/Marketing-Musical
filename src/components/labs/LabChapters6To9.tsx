import React from 'react';
import {
  Calendar,
  CheckSquare,
  Square,
  TrendingUp,
  AlertCircle,
  CheckCircle2,
  FileText,
  Printer,
  Radio,
} from 'lucide-react';
import { ArtistProjectData, Language } from '../../types';

interface LabCh6To9Props {
  chapterId: number;
  lang: Language;
  project: ArtistProjectData;
  onUpdate: (updater: (prev: ArtistProjectData) => ArtistProjectData) => void;
  onPrintStrategicPlan?: () => void;
  expanded?: boolean;
}

export function addDaysToDateStr(dateStr: string, offsetDays: number, lang: Language): string {
  if (!dateStr) return '—';
  const parts = dateStr.split('-').map(Number);
  if (parts.length !== 3 || parts.some(isNaN)) return '—';
  const date = new Date(parts[0], parts[1] - 1, parts[2]);
  date.setDate(date.getDate() + offsetDays);
  return date.toLocaleDateString(lang === 'es' ? 'es-CL' : 'en-US', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export const LabChapters6To9: React.FC<LabCh6To9Props> = ({
  chapterId,
  lang,
  project,
  onUpdate,
  onPrintStrategicPlan,
  expanded = false,
}) => {
  const inputCls =
    'w-full rounded-lg bg-[#090a0d] border border-[#202637] px-3 py-2 text-xs text-[#f8fafc] placeholder-[#94a3b8]/50 focus:border-[#F25100] focus:outline-none transition-colors';
  const labelCls = 'block text-[11px] font-semibold text-[#94a3b8] mb-1';

  // CHAPTER 6: CRONOGRAMA AUTOMÁTICO DE LANZAMIENTO
  if (chapterId === 6) {
    const rp = project.releasePlan;
    const milestones = [
      {
        id: 't28',
        offset: -28,
        tag: 'T-28',
        es: 'Subida a Distribuidora (WAV 24-bit, Portada, ISRC, Letras)',
        en: 'Upload to Distributor (24-bit WAV, Art, ISRC, Lyrics)',
      },
      {
        id: 't21',
        offset: -21,
        tag: 'T-21',
        es: 'Envío de Pitch Editorial en Spotify for Artists & Amazon',
        en: 'Submit Editorial Pitch in Spotify for Artists & Amazon',
      },
      {
        id: 't14',
        offset: -14,
        tag: 'T-14',
        es: 'Activación Campaña Pre-Save (Superfans) + Teasers Gancho',
        en: 'Launch Pre-Save (Superfans) + Short-Form Hook Teasers',
      },
      {
        id: 't7',
        offset: -7,
        tag: 'T-07',
        es: 'Envío de EPK y Comunicado Bajo Embargo a Prensa',
        en: 'Send Embargoed EPK & Press Pitch to Music Media',
      },
      {
        id: 'd0',
        offset: 0,
        tag: 'DÍA 0',
        es: 'Semana de Estreno: Lanzamiento, Canvas, Artist Pick y Meta Ads',
        en: 'Release Day: Track Live, Canvas, Artist Pick & Meta Ads On',
      },
      {
        id: 't14post',
        offset: 14,
        tag: 'T+14',
        es: 'Acciones Post-Lanzamiento: Live Session / Acústico & Empuje Discover Weekly',
        en: 'Post-Release Push: Live Session Video & Discover Weekly Sustain',
      },
    ];

    const toggleMilestone = (id: string) => {
      onUpdate((prev) => {
        const exists = prev.releasePlan.completedMilestones.includes(id);
        const next = exists
          ? prev.releasePlan.completedMilestones.filter((m) => m !== id)
          : [...prev.releasePlan.completedMilestones, id];
        return {
          ...prev,
          releasePlan: { ...prev.releasePlan, completedMilestones: next },
        };
      });
    };

    return (
      <div className="space-y-4">
        <div className={expanded ? 'grid grid-cols-1 md:grid-cols-3 gap-3' : 'space-y-2.5'}>
          <div>
            <label className={labelCls}>
              {lang === 'es' ? 'Nombre del Lanzamiento' : 'Release Title'}
            </label>
            <input
              type="text"
              value={rp.releaseTitle}
              onChange={(e) =>
                onUpdate((prev) => ({
                  ...prev,
                  releasePlan: { ...prev.releasePlan, releaseTitle: e.target.value },
                }))
              }
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>{lang === 'es' ? 'Formato' : 'Format'}</label>
            <select
              value={rp.releaseFormat}
              onChange={(e) =>
                onUpdate((prev) => ({
                  ...prev,
                  releasePlan: {
                    ...prev.releasePlan,
                    releaseFormat: e.target.value as 'Single' | 'EP' | 'Album',
                  },
                }))
              }
              className={inputCls}
            >
              <option value="Single">Single</option>
              <option value="EP">EP (3–6 tracks)</option>
              <option value="Album">{lang === 'es' ? 'Álbum Completo' : 'Full Album'}</option>
            </select>
          </div>
          <div>
            <label className={labelCls}>
              {lang === 'es' ? 'Fecha Oficial de Estreno' : 'Official Release Date'}
            </label>
            <input
              type="date"
              value={rp.releaseDate}
              onChange={(e) =>
                onUpdate((prev) => ({
                  ...prev,
                  releasePlan: { ...prev.releasePlan, releaseDate: e.target.value },
                }))
              }
              className={`${inputCls} font-mono-tabular`}
            />
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#f8fafc] flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-[#F25100]" />
              {lang === 'es'
                ? 'Fechas Exactas Calculadas Automáticamente'
                : 'Auto-Calculated Countdown Dates'}
            </span>
            <span className="font-mono-tabular text-[11px] text-[#F25100] font-bold">
              {rp.completedMilestones.length}/{milestones.length}
            </span>
          </div>

          <div className={expanded ? 'grid grid-cols-1 md:grid-cols-2 gap-2.5' : 'space-y-2'}>
            {milestones.map((m) => {
              const done = rp.completedMilestones.includes(m.id);
              const dateFormatted = addDaysToDateStr(rp.releaseDate, m.offset, lang);
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => toggleMilestone(m.id)}
                  className={`w-full flex items-start gap-2.5 p-2.5 rounded-xl border text-left transition-colors ${
                    done
                      ? 'bg-[#10b981]/10 border-[#10b981]/40'
                      : m.offset === 0
                      ? 'bg-[#111520] border-[#F25100]/60'
                      : 'bg-[#090a0d] border-[#202637] hover:border-[#334155]'
                  }`}
                >
                  {done ? (
                    <CheckSquare className="w-4 h-4 text-[#10b981] shrink-0 mt-0.5" />
                  ) : (
                    <Square className="w-4 h-4 text-[#94a3b8] shrink-0 mt-0.5" />
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2 mb-0.5">
                      <span className="font-mono-tabular text-[11px] font-bold text-[#F25100]">
                        {m.tag}
                      </span>
                      <span className="font-mono-tabular text-[11px] font-semibold text-[#f8fafc]">
                        {dateFormatted}
                      </span>
                    </div>
                    <p className="text-xs text-[#94a3b8] leading-snug">
                      {lang === 'es' ? m.es : m.en}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <label className={labelCls}>
            {lang === 'es' ? 'Notas de Pitch Editorial / Estrategia' : 'Editorial Pitch & Rollout Notes'}
          </label>
          <textarea
            rows={2}
            value={rp.customNotes}
            onChange={(e) =>
              onUpdate((prev) => ({
                ...prev,
                releasePlan: { ...prev.releasePlan, customNotes: e.target.value },
              }))
            }
            className={inputCls}
          />
        </div>
      </div>
    );
  }

  // CHAPTER 7: SIMULADOR DE CAMPAÑAS META ADS
  if (chapterId === 7) {
    const ma = project.metaAds;
    const safeCpm = Math.max(100, ma.cpmClp || 100);
    const impressions = Math.round((ma.budgetClp / safeCpm) * 1000);
    const clicks = Math.round(impressions * (ma.ctrPercent / 100));
    const cpcClp = clicks > 0 ? Math.round(ma.budgetClp / clicks) : 0;
    const conversions = Math.round(clicks * (ma.landingConversionPercent / 100));
    const cpaClp = conversions > 0 ? Math.round(ma.budgetClp / conversions) : 0;

    // Performance rating without any yellow/amber
    const rating: 'excellent' | 'good' | 'critical' =
      conversions > 0 && cpaClp <= 195 && ma.ctrPercent >= 1.8
        ? 'excellent'
        : conversions > 0 && cpaClp <= 340
        ? 'good'
        : 'critical';

    return (
      <div className="space-y-4">
        <div>
          <label className={labelCls}>
            {lang === 'es' ? 'Nombre de Campaña' : 'Campaign Name'}
          </label>
          <input
            type="text"
            value={ma.campaignName}
            onChange={(e) =>
              onUpdate((prev) => ({
                ...prev,
                metaAds: { ...prev.metaAds, campaignName: e.target.value },
              }))
            }
            className={inputCls}
          />
        </div>

        <div className={expanded ? 'grid grid-cols-1 md:grid-cols-2 gap-4' : 'space-y-3.5'}>
          {/* Presupuesto CLP */}
          <div className="rounded-xl bg-[#090a0d] border border-[#202637] p-3 space-y-2">
            <div className="flex justify-between text-xs">
              <span className="text-[#94a3b8] font-medium">
                {lang === 'es' ? 'Presupuesto Total (CLP)' : 'Total Budget (CLP)'}
              </span>
              <span className="font-mono-tabular font-bold text-[#f8fafc]">
                ${ma.budgetClp.toLocaleString('es-CL')}
              </span>
            </div>
            <input
              type="range"
              min={30000}
              max={2000000}
              step={10000}
              value={ma.budgetClp}
              onChange={(e) =>
                onUpdate((prev) => ({
                  ...prev,
                  metaAds: { ...prev.metaAds, budgetClp: Number(e.target.value) },
                }))
              }
              className="w-full rumie-slider"
            />
          </div>

          {/* CPM CLP */}
          <div className="rounded-xl bg-[#090a0d] border border-[#202637] p-3 space-y-2">
            <div className="flex justify-between text-xs">
              <span className="text-[#94a3b8] font-medium">
                {lang === 'es' ? 'CPM — Costo 1.000 Impr. (CLP)' : 'CPM — Cost per 1k Impr. (CLP)'}
              </span>
              <span className="font-mono-tabular font-bold text-[#f8fafc]">
                ${ma.cpmClp.toLocaleString('es-CL')}
              </span>
            </div>
            <input
              type="range"
              min={900}
              max={9000}
              step={100}
              value={ma.cpmClp}
              onChange={(e) =>
                onUpdate((prev) => ({
                  ...prev,
                  metaAds: { ...prev.metaAds, cpmClp: Number(e.target.value) },
                }))
              }
              className="w-full rumie-slider"
            />
          </div>

          {/* CTR % */}
          <div className="rounded-xl bg-[#090a0d] border border-[#202637] p-3 space-y-2">
            <div className="flex justify-between text-xs">
              <span className="text-[#94a3b8] font-medium">
                {lang === 'es' ? 'CTR — Tasa de Clics (%)' : 'CTR — Click-Through Rate (%)'}
              </span>
              <span className="font-mono-tabular font-bold text-[#F25100]">
                {ma.ctrPercent.toFixed(1)}%
              </span>
            </div>
            <input
              type="range"
              min={0.3}
              max={6.0}
              step={0.1}
              value={ma.ctrPercent}
              onChange={(e) =>
                onUpdate((prev) => ({
                  ...prev,
                  metaAds: { ...prev.metaAds, ctrPercent: Number(e.target.value) },
                }))
              }
              className="w-full rumie-slider"
            />
          </div>

          {/* Tasa Conversión Smart Link % */}
          <div className="rounded-xl bg-[#090a0d] border border-[#202637] p-3 space-y-2">
            <div className="flex justify-between text-xs">
              <span className="text-[#94a3b8] font-medium">
                {lang === 'es' ? 'Conversión Smart Link (%)' : 'Smart Link Conversion (%)'}
              </span>
              <span className="font-mono-tabular font-bold text-[#F25100]">
                {ma.landingConversionPercent}%
              </span>
            </div>
            <input
              type="range"
              min={10}
              max={85}
              step={1}
              value={ma.landingConversionPercent}
              onChange={(e) =>
                onUpdate((prev) => ({
                  ...prev,
                  metaAds: {
                    ...prev.metaAds,
                    landingConversionPercent: Number(e.target.value),
                  },
                }))
              }
              className="w-full rumie-slider"
            />
          </div>
        </div>

        {/* Live Calculated Metrics Grid */}
        <div className="grid grid-cols-2 gap-2.5">
          <div className="rounded-xl bg-[#090a0d] border border-[#202637] p-3">
            <p className="text-[11px] text-[#94a3b8]">
              {lang === 'es' ? 'Impresiones' : 'Impressions'}
            </p>
            <p className="font-mono-tabular text-sm font-bold text-[#f8fafc] mt-0.5">
              {impressions.toLocaleString('es-CL')}
            </p>
          </div>
          <div className="rounded-xl bg-[#090a0d] border border-[#202637] p-3">
            <p className="text-[11px] text-[#94a3b8]">
              {lang === 'es' ? 'Clics Salientes' : 'Outbound Clicks'}
            </p>
            <p className="font-mono-tabular text-sm font-bold text-[#f8fafc] mt-0.5">
              {clicks.toLocaleString('es-CL')}
            </p>
          </div>
          <div className="rounded-xl bg-[#090a0d] border border-[#202637] p-3">
            <p className="text-[11px] text-[#94a3b8]">
              {lang === 'es' ? 'CPC (Costo / Clic)' : 'CPC (Cost / Click)'}
            </p>
            <p className="font-mono-tabular text-sm font-bold text-[#f8fafc] mt-0.5">
              ${cpcClp.toLocaleString('es-CL')} CLP
            </p>
          </div>
          <div className="rounded-xl bg-[#090a0d] border border-[#F25100]/50 p-3">
            <p className="text-[11px] text-[#F25100] font-semibold">
              {lang === 'es' ? 'Oyentes / Conversiones' : 'Converted Listeners'}
            </p>
            <p className="font-mono-tabular text-sm font-extrabold text-[#f8fafc] mt-0.5">
              {conversions.toLocaleString('es-CL')}
            </p>
          </div>
        </div>

        {/* Automatic Performance Evaluation */}
        <div
          className={`rounded-xl border p-3.5 space-y-1.5 ${
            rating === 'excellent'
              ? 'bg-[#10b981]/10 border-[#10b981]/40'
              : rating === 'good'
              ? 'bg-[#111520] border-[#F25100]/50'
              : 'bg-[#ef4444]/10 border-[#ef4444]/40'
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <span
              className={`inline-flex items-center gap-1.5 text-xs font-bold ${
                rating === 'excellent'
                  ? 'text-[#10b981]'
                  : rating === 'good'
                  ? 'text-[#F25100]'
                  : 'text-[#ef4444]'
              }`}
            >
              {rating === 'excellent' ? (
                <CheckCircle2 className="w-4 h-4 shrink-0" />
              ) : rating === 'good' ? (
                <TrendingUp className="w-4 h-4 shrink-0" />
              ) : (
                <AlertCircle className="w-4 h-4 shrink-0" />
              )}
              {rating === 'excellent'
                ? lang === 'es'
                  ? 'Rendimiento Excelente (Escalable)'
                  : 'Excellent Efficiency (Ready to Scale)'
                : rating === 'good'
                ? lang === 'es'
                  ? 'Rendimiento Aceptable (Optimizable)'
                  : 'Acceptable Efficiency (Optimizable)'
                : lang === 'es'
                ? 'CPA Elevado — Optimizar Gancho / Landing'
                : 'High CPA — Optimize Hook / Smart Link'}
            </span>
            <span className="font-mono-tabular text-xs font-bold text-[#f8fafc]">
              CPA: ${cpaClp.toLocaleString('es-CL')} CLP
            </span>
          </div>
          <p className="text-[11px] text-[#94a3b8] leading-relaxed">
            {rating === 'excellent'
              ? lang === 'es'
                ? 'Costo por oyente bajo $195 CLP con fuerte CTR. Puedes escalar presupuesto +20% cada 48 hrs.'
                : 'Sub-$195 CLP listener acquisition with strong CTR. Safe to scale budget +20% every 48 hrs.'
              : rating === 'good'
              ? lang === 'es'
                ? 'Dentro de rango medio de mercado. Prueba 2 nuevos ganchos visuales en los primeros 3 seg para bajar el CPA.'
                : 'Within mid-range benchmark. Split-test 2 new 3-second video hooks to drive CPA lower.'
              : lang === 'es'
              ? 'Estás pagando demasiado por cada oyente. Revisa el gancho inicial del video (si CTR < 1,8%) o la velocidad del Smart Link.'
              : 'Acquisition cost is high. Refresh your opening 3-second video hook (if CTR < 1.8%) or simplify your Smart Link.'}
          </p>
        </div>
      </div>
    );
  }

  // CHAPTER 8: CONSTRUCTOR DE EPK
  if (chapterId === 8) {
    const epk = project.epk;
    return (
      <div className="space-y-3.5">
        <div>
          <label className={labelCls}>
            {lang === 'es'
              ? 'Hitos y Logros Cuantificables'
              : 'Verifiable Milestones & Achievements'}
          </label>
          <textarea
            rows={2}
            value={epk.milestones}
            onChange={(e) =>
              onUpdate((prev) => ({
                ...prev,
                epk: { ...prev.epk, milestones: e.target.value },
              }))
            }
            className={inputCls}
          />
        </div>

        <div className={expanded ? 'grid grid-cols-1 md:grid-cols-3 gap-2.5' : 'space-y-2'}>
          <div>
            <label className={labelCls}>Spotify URL</label>
            <input
              type="text"
              value={epk.spotifyUrl}
              onChange={(e) =>
                onUpdate((prev) => ({
                  ...prev,
                  epk: { ...prev.epk, spotifyUrl: e.target.value },
                }))
              }
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>YouTube Live / Video URL</label>
            <input
              type="text"
              value={epk.youtubeUrl}
              onChange={(e) =>
                onUpdate((prev) => ({
                  ...prev,
                  epk: { ...prev.epk, youtubeUrl: e.target.value },
                }))
              }
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Instagram / TikTok</label>
            <input
              type="text"
              value={epk.instagramTikTokUrl}
              onChange={(e) =>
                onUpdate((prev) => ({
                  ...prev,
                  epk: { ...prev.epk, instagramTikTokUrl: e.target.value },
                }))
              }
              className={inputCls}
            />
          </div>
        </div>

        <div className={expanded ? 'grid grid-cols-1 md:grid-cols-2 gap-2.5' : 'space-y-2'}>
          <div>
            <label className={labelCls}>
              {lang === 'es' ? 'Cita Destacada de Prensa' : 'Featured Press Quote'}
            </label>
            <textarea
              rows={2}
              value={epk.pressQuote}
              onChange={(e) =>
                onUpdate((prev) => ({
                  ...prev,
                  epk: { ...prev.epk, pressQuote: e.target.value },
                }))
              }
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>
              {lang === 'es' ? 'Medio / Autor de la Cita' : 'Publication / Outlet'}
            </label>
            <input
              type="text"
              value={epk.pressSource}
              onChange={(e) =>
                onUpdate((prev) => ({
                  ...prev,
                  epk: { ...prev.epk, pressSource: e.target.value },
                }))
              }
              className={inputCls}
            />
          </div>
        </div>

        <div>
          <label className={labelCls}>
            {lang === 'es'
              ? 'Formato Show en Vivo / Rider Técnico Resumido'
              : 'Live Show Lineup / Technical Rider Summary'}
          </label>
          <textarea
            rows={2}
            value={epk.liveFormatRider}
            onChange={(e) =>
              onUpdate((prev) => ({
                ...prev,
                epk: { ...prev.epk, liveFormatRider: e.target.value },
              }))
            }
            className={inputCls}
          />
        </div>

        <div className={expanded ? 'grid grid-cols-1 md:grid-cols-2 gap-2.5' : 'space-y-2'}>
          <div>
            <label className={labelCls}>
              {lang === 'es' ? 'Responsable de Booking / Mgmt' : 'Booking / Management Contact'}
            </label>
            <input
              type="text"
              value={epk.bookingContactName}
              onChange={(e) =>
                onUpdate((prev) => ({
                  ...prev,
                  epk: { ...prev.epk, bookingContactName: e.target.value },
                }))
              }
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>
              {lang === 'es' ? 'Correo y Teléfono Directo' : 'Direct Email & Phone'}
            </label>
            <input
              type="text"
              value={epk.bookingEmailPhone}
              onChange={(e) =>
                onUpdate((prev) => ({
                  ...prev,
                  epk: { ...prev.epk, bookingEmailPhone: e.target.value },
                }))
              }
              className={inputCls}
            />
          </div>
        </div>
      </div>
    );
  }

  // CHAPTER 9: EXPORTADOR DE PROYECTO FINAL EN PDF (VISTA PREVIA CONSOLIDADA CAP 1–8 + METAS)
  const cs = project.careerStrategy;
  const ma = project.metaAds;
  const estConversions = Math.round(
    Math.round(((ma.budgetClp / Math.max(100, ma.cpmClp)) * 1000) * (ma.ctrPercent / 100)) *
      (ma.landingConversionPercent / 100)
  );

  return (
    <div className="space-y-4">
      <div className={expanded ? 'grid grid-cols-1 md:grid-cols-2 gap-3' : 'space-y-2.5'}>
        <div>
          <label className={labelCls}>
            {lang === 'es' ? 'Metas Estratégicas a 6 Meses' : '6-Month Strategic Goals'}
          </label>
          <textarea
            rows={2}
            value={cs.goal6Months}
            onChange={(e) =>
              onUpdate((prev) => ({
                ...prev,
                careerStrategy: { ...prev.careerStrategy, goal6Months: e.target.value },
              }))
            }
            className={inputCls}
          />
        </div>
        <div>
          <label className={labelCls}>
            {lang === 'es' ? 'Metas Estratégicas a 12 Meses' : '12-Month Strategic Goals'}
          </label>
          <textarea
            rows={2}
            value={cs.goal12Months}
            onChange={(e) =>
              onUpdate((prev) => ({
                ...prev,
                careerStrategy: { ...prev.careerStrategy, goal12Months: e.target.value },
              }))
            }
            className={inputCls}
          />
        </div>
      </div>

      <div>
        <label className={labelCls}>
          {lang === 'es'
            ? 'Mix Objetivo de Ingresos (Shows, Streaming, Merch, Sync)'
            : 'Target Revenue Mix (Live, Streaming, Merch, Sync)'}
        </label>
        <input
          type="text"
          value={cs.revenueMixTarget}
          onChange={(e) =>
            onUpdate((prev) => ({
              ...prev,
              careerStrategy: { ...prev.careerStrategy, revenueMixTarget: e.target.value },
            }))
          }
          className={inputCls}
        />
      </div>

      {/* Consolidated Executive Summary Preview (Cap 1–8) */}
      <div className="rounded-xl bg-[#090a0d] border border-[#202637] p-3.5 space-y-2.5">
        <div className="flex items-center gap-1.5 text-xs font-bold text-[#F25100]">
          <FileText className="w-4 h-4 shrink-0" />
          <span>
            {lang === 'es'
              ? 'VISTA PREVIA CONSOLIDADA (CAP. 1 AL 9)'
              : 'CONSOLIDATED DOSSIER PREVIEW (CH. 1–9)'}
          </span>
        </div>

        <div className="space-y-1.5 text-xs border-t border-[#202637] pt-2">
          <p className="text-[#f8fafc]">
            <span className="text-[#94a3b8] font-medium">
              {lang === 'es' ? 'Marca: ' : 'Brand: '}
            </span>
            <strong>
              {project.identity.artistName ||
                (lang === 'es' ? 'Proyecto sin nombre' : 'Unnamed Project')}
            </strong>{' '}
            · {project.identity.genreSubgenre}
          </p>
          <p className="text-[#f8fafc]">
            <span className="text-[#94a3b8] font-medium">
              {lang === 'es' ? 'Audiencia Foco: ' : 'Target Audience: '}
            </span>
            {project.fanPersona.ageRange} · {project.fanPersona.focusLocations}
          </p>
          <p className="text-[#f8fafc]">
            <span className="text-[#94a3b8] font-medium">
              {lang === 'es' ? 'Obra & Split Sheet: ' : 'Song & Splits: '}
            </span>
            {project.contractsAndSplits.songTitle} ({project.contractsAndSplits.contributors.length}{' '}
            {lang === 'es' ? 'titulares' : 'writers'})
          </p>
          <p className="text-[#f8fafc]">
            <span className="text-[#94a3b8] font-medium">
              {lang === 'es' ? 'Fecha Estreno (D0): ' : 'Release Date (D0): '}
            </span>
            <span className="font-mono-tabular">
              {addDaysToDateStr(project.releasePlan.releaseDate, 0, lang)}
            </span>{' '}
            (Pitch T-21:{' '}
            <span className="font-mono-tabular">
              {addDaysToDateStr(project.releasePlan.releaseDate, -21, lang)}
            </span>
            )
          </p>
          <p className="text-[#f8fafc]">
            <span className="text-[#94a3b8] font-medium">
              {lang === 'es' ? 'Campaña Meta Ads: ' : 'Meta Ads Budget: '}
            </span>
            <span className="font-mono-tabular">
              ${ma.budgetClp.toLocaleString('es-CL')} CLP
            </span>{' '}
            → <span className="font-mono-tabular">{estConversions.toLocaleString('es-CL')}</span>{' '}
            {lang === 'es' ? 'oyentes est.' : 'est. listeners'}
          </p>
          <p className="text-[#f8fafc]">
            <span className="text-[#94a3b8] font-medium">Booking: </span>
            {project.epk.bookingEmailPhone}
          </p>
        </div>
      </div>

      {onPrintStrategicPlan && (
        <button
          type="button"
          onClick={onPrintStrategicPlan}
          className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#F25100] hover:bg-[#ff6214] text-white text-xs font-bold transition-colors cursor-pointer"
        >
          <Printer className="w-4 h-4 shrink-0" />
          <span>
            {lang === 'es'
              ? 'Imprimir / Guardar Plan Estratégico & EPK en PDF'
              : 'Print / Save Master Strategic Plan & EPK PDF'}
          </span>
        </button>
      )}
    </div>
  );
};
