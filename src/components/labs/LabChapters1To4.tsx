import React from 'react';
import {
  CheckSquare,
  Square,
  Sparkles,
  Users,
  Video,
  Calculator,
  DollarSign,
} from 'lucide-react';
import { ArtistProjectData, Language } from '../../types';

interface LabProps {
  chapterId: number;
  lang: Language;
  project: ArtistProjectData;
  onUpdate: (updater: (prev: ArtistProjectData) => ArtistProjectData) => void;
  expanded?: boolean;
}

const ARCHETYPES = {
  es: [
    'El Explorador Nocturno / Estética Cine Analógico 35mm',
    'El Rebelde Urbano / Contracultura Cruda & Directa',
    'El Amante Íntimo / Confesional & Minimalista',
    'El Mago Visionario / Vanguardia Electrónica & Conceptual',
    'El Raíz Contemporáneo / Neo-Folclore & Orgánico',
  ],
  en: [
    'The Nocturnal Explorer / 35mm Analog Cinema Aesthetic',
    'The Urban Rebel / Raw Countercultural Energy',
    'The Intimate Confessor / Minimalist & Vulnerable',
    'The Visionary Magician / Electronic & Conceptual Avant-Garde',
    'The Modern Root / Neo-Folk & Organic Heritage',
  ],
};

const CONTENT_PILLARS = {
  es: [
    'Performance en Vivo / Estudio',
    'Storytelling de la Canción',
    'Estética Visual & POV',
    'Deconstrucción Musical / Producción',
    'Comunidad & Backstage Real',
  ],
  en: [
    'Live / Studio Performance',
    'Song Meaning & Storytelling',
    'Visual Aesthetic & POV',
    'DAW / Production Breakdown',
    'Community & Authentic Backstage',
  ],
};

const HOOK_TEMPLATES = {
  es: [
    {
      label: 'POV Nocturno / Emocional',
      visual: 'Plano medio caminando de noche bajo luces de sodio mientras entra el coro a cámara.',
      sonic: 'Entrada directa al estribillo principal en 0:00 sin intro instrumental.',
    },
    {
      label: 'Contraste de Referentes',
      visual: 'Toma cenital ejecutando el sintetizador/guitarra principal con texto: "Si mezclas [Artista A] + [Artista B]..."',
      sonic: 'Riff más adictivo aislado durante 2 seg y entrada de toda la banda en el segundo 2.',
    },
    {
      label: 'Confesión Lírica Directa',
      visual: 'Primer plano íntimo a los ojos con la frase más desgarradora de la letra fija arriba.',
      sonic: 'Voz casi a capella con reverb profunda entrando al puente catártico.',
    },
  ],
  en: [
    {
      label: 'Nocturnal / Emotional POV',
      visual: 'Medium tracking shot walking under city streetlights singing the chorus straight to lens.',
      sonic: 'Hard cut directly into the peak vocal chorus at 0:00 with zero instrumental intro.',
    },
    {
      label: 'Sonic Crossover Hook',
      visual: 'Overhead performance shot playing the main riff with text: "When you blend [Artist A] + [Artist B]..."',
      sonic: 'Isolated signature riff for 2 seconds dropping into the full band groove at 0:02.',
    },
    {
      label: 'Raw Lyrical Confession',
      visual: 'Tight intimate close-up displaying the most devastating lyric line pinned on screen.',
      sonic: 'Stripped vocal stem with lush reverb swelling into the emotional bridge.',
    },
  ],
};

export const LabChapters1To4: React.FC<LabProps> = ({
  chapterId,
  lang,
  project,
  onUpdate,
  expanded = false,
}) => {
  const inputCls =
    'w-full rounded-lg bg-[#090a0d] border border-[#202637] px-3 py-2 text-sm text-[#f8fafc] placeholder-[#94a3b8]/50 focus:border-[#F25100] focus:outline-none transition-colors';
  const labelCls = 'block text-xs font-semibold text-[#94a3b8] mb-1.5';

  // CHAPTER 1: CONSTRUCTOR DE IDENTIDAD ARTÍSTICA
  if (chapterId === 1) {
    const bioLen = project.identity.shortBio.length;
    const isBioOptimal = bioLen >= 90 && bioLen <= 160;

    return (
      <div className="space-y-4">
        <div className={expanded ? 'grid grid-cols-1 md:grid-cols-2 gap-4' : 'space-y-3.5'}>
          <div>
            <label className={labelCls}>
              {lang === 'es' ? 'Nombre Artístico Oficial' : 'Official Artist / Band Name'}
            </label>
            <input
              type="text"
              value={project.identity.artistName}
              placeholder={lang === 'es' ? 'Ej. Solar Nocturno' : 'e.g. Midnight Echo'}
              onChange={(e) =>
                onUpdate((prev) => ({
                  ...prev,
                  identity: { ...prev.identity, artistName: e.target.value },
                }))
              }
              className={inputCls}
            />
          </div>

          <div>
            <label className={labelCls}>
              {lang === 'es' ? 'Género Base + Subgénero' : 'Core Genre + Subgenre'}
            </label>
            <input
              type="text"
              value={project.identity.genreSubgenre}
              onChange={(e) =>
                onUpdate((prev) => ({
                  ...prev,
                  identity: { ...prev.identity, genreSubgenre: e.target.value },
                }))
              }
              className={inputCls}
            />
          </div>
        </div>

        <div>
          <label className={labelCls}>
            {lang === 'es' ? 'Arquetipo y Estética Dominante' : 'Dominant Archetype & Aesthetic'}
          </label>
          <select
            value={project.identity.archetype}
            onChange={(e) =>
              onUpdate((prev) => ({
                ...prev,
                identity: { ...prev.identity, archetype: e.target.value },
              }))
            }
            className={inputCls}
          >
            {ARCHETYPES[lang].map((arc) => (
              <option key={arc} value={arc}>
                {arc}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className={labelCls}>
            {lang === 'es'
              ? 'Propuesta Única de Valor (PUV Diferencial)'
              : 'Unique Value Proposition (Differential UVP)'}
          </label>
          <textarea
            rows={expanded ? 3 : 2}
            value={project.identity.uniqueValueProp}
            onChange={(e) =>
              onUpdate((prev) => ({
                ...prev,
                identity: { ...prev.identity, uniqueValueProp: e.target.value },
              }))
            }
            className={inputCls}
          />
        </div>

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="text-xs font-semibold text-[#94a3b8]">
              {lang === 'es'
                ? 'Bio Corta de Impacto (Spotify / IG)'
                : 'High-Impact Short Bio (Spotify / IG)'}
            </label>
            <span
              className={`font-mono-tabular text-xs font-semibold ${
                bioLen > 160
                  ? 'text-[#ef4444]'
                  : isBioOptimal
                  ? 'text-[#10b981]'
                  : 'text-[#94a3b8]'
              }`}
            >
              {bioLen} / 150 {lang === 'es' ? 'caract.' : 'chars'}
            </span>
          </div>
          <textarea
            rows={3}
            value={project.identity.shortBio}
            onChange={(e) =>
              onUpdate((prev) => ({
                ...prev,
                identity: { ...prev.identity, shortBio: e.target.value },
              }))
            }
            className={inputCls}
          />
        </div>

        {/* Live Brand Card Preview */}
        <div className="rounded-xl bg-[#090a0d] border border-[#202637] p-3.5 space-y-2">
          <div className="flex items-center justify-between text-[11px] text-[#94a3b8]">
            <span className="font-semibold text-[#F25100]">
              {lang === 'es' ? 'FICHA EJECUTIVA EN VIVO' : 'LIVE BRAND SNAPSHOT'}
            </span>
            <span>{project.identity.genreSubgenre || '—'}</span>
          </div>
          <p className="text-sm font-bold text-[#f8fafc]">
            {project.identity.artistName ||
              (lang === 'es' ? '[Tu Nombre Artístico]' : '[Your Artist Name]')}
          </p>
          <p className="text-xs text-[#94a3b8] leading-relaxed">{project.identity.shortBio}</p>
        </div>
      </div>
    );
  }

  // CHAPTER 2: PERFILADOR DE OYENTE IDEAL (FAN PERSONA)
  if (chapterId === 2) {
    return (
      <div className="space-y-4">
        <div className={expanded ? 'grid grid-cols-1 md:grid-cols-2 gap-4' : 'space-y-3.5'}>
          <div>
            <label className={labelCls}>
              {lang === 'es' ? 'Rango de Edad Núcleo' : 'Core Age Bracket'}
            </label>
            <input
              type="text"
              value={project.fanPersona.ageRange}
              onChange={(e) =>
                onUpdate((prev) => ({
                  ...prev,
                  fanPersona: { ...prev.fanPersona, ageRange: e.target.value },
                }))
              }
              className={inputCls}
            />
          </div>

          <div>
            <label className={labelCls}>
              {lang === 'es' ? 'Plataforma Principal de Descubrimiento' : 'Primary Discovery Platform'}
            </label>
            <select
              value={project.fanPersona.primaryPlatform}
              onChange={(e) =>
                onUpdate((prev) => ({
                  ...prev,
                  fanPersona: { ...prev.fanPersona, primaryPlatform: e.target.value },
                }))
              }
              className={inputCls}
            >
              <option value="Instagram Reels + TikTok -> Spotify">
                Instagram Reels + TikTok → Spotify
              </option>
              <option value="TikTok -> Spotify / Apple Music">
                TikTok → Spotify / Apple Music
              </option>
              <option value="YouTube Shorts + Long-form -> Spotify">
                YouTube Shorts + Sessions → Spotify
              </option>
              <option value="Shows en Vivo + Bandcamp / Vinilos">
                Live Scene + Bandcamp / Vinyl
              </option>
            </select>
          </div>
        </div>

        <div>
          <label className={labelCls}>
            {lang === 'es'
              ? 'Países y Ciudades Foco ("Trigger Cities" + Tier 1)'
              : 'Focus Countries & Trigger Cities'}
          </label>
          <input
            type="text"
            value={project.fanPersona.focusLocations}
            onChange={(e) =>
              onUpdate((prev) => ({
                ...prev,
                fanPersona: { ...prev.fanPersona, focusLocations: e.target.value },
              }))
            }
            className={inputCls}
          />
        </div>

        <div>
          <label className={labelCls}>
            {lang === 'es'
              ? '3 Artistas Referentes Similares ("Fans Also Like")'
              : '3 Reference Similar Artists ("Fans Also Like")'}
          </label>
          <div className={expanded ? 'grid grid-cols-3 gap-2.5' : 'space-y-2'}>
            {[0, 1, 2].map((idx) => (
              <input
                key={idx}
                type="text"
                placeholder={`${lang === 'es' ? 'Referente' : 'Reference'} #${idx + 1}`}
                value={project.fanPersona.similarArtists[idx]}
                onChange={(e) => {
                  const updated: [string, string, string] = [
                    ...project.fanPersona.similarArtists,
                  ] as [string, string, string];
                  updated[idx] = e.target.value;
                  onUpdate((prev) => ({
                    ...prev,
                    fanPersona: { ...prev.fanPersona, similarArtists: updated },
                  }));
                }}
                className={inputCls}
              />
            ))}
          </div>
        </div>

        <div>
          <label className={labelCls}>
            {lang === 'es'
              ? 'Intereses Culturales y Nodos Adyacentes'
              : 'Cultural Interests & Adjacent Scene Nodes'}
          </label>
          <textarea
            rows={3}
            value={project.fanPersona.culturalInterests}
            onChange={(e) =>
              onUpdate((prev) => ({
                ...prev,
                fanPersona: { ...prev.fanPersona, culturalInterests: e.target.value },
              }))
            }
            className={inputCls}
          />
        </div>

        <div className="rounded-xl bg-[#090a0d] border border-[#202637] p-3.5 space-y-1.5">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#F25100]">
            <Users className="w-3.5 h-3.5 shrink-0" />
            <span>
              {lang === 'es' ? 'CLÚSTER ALGORÍTMICO OBJETIVO' : 'TARGET ALGORITHMIC CLUSTER'}
            </span>
          </div>
          <p className="text-xs text-[#f8fafc]">
            {project.fanPersona.similarArtists.filter(Boolean).join(' · ') || '—'}
          </p>
          <p className="text-[11px] text-[#94a3b8]">
            {project.fanPersona.ageRange} · {project.fanPersona.focusLocations}
          </p>
        </div>
      </div>
    );
  }

  // CHAPTER 3: PLANIFICADOR DE GANCHOS (3 SEG) Y GRILLA SEMANAL
  if (chapterId === 3) {
    const togglePillar = (pillar: string) => {
      onUpdate((prev) => {
        const exists = prev.viralPlan.selectedPillars.includes(pillar);
        const next = exists
          ? prev.viralPlan.selectedPillars.filter((p) => p !== pillar)
          : [...prev.viralPlan.selectedPillars, pillar];
        return {
          ...prev,
          viralPlan: { ...prev.viralPlan, selectedPillars: next },
        };
      });
    };

    const applyTemplate = (idx: number) => {
      const tpl = HOOK_TEMPLATES[lang][idx];
      onUpdate((prev) => ({
        ...prev,
        viralPlan: {
          ...prev.viralPlan,
          hookTemplateIndex: idx,
          visualHook: tpl.visual,
          sonicHook: tpl.sonic,
        },
      }));
    };

    const days: { key: keyof ArtistProjectData['viralPlan']['weeklyGrid']; es: string; en: string }[] = [
      { key: 'mon', es: 'Lun', en: 'Mon' },
      { key: 'tue', es: 'Mar', en: 'Tue' },
      { key: 'wed', es: 'Mié', en: 'Wed' },
      { key: 'thu', es: 'Jue', en: 'Thu' },
      { key: 'fri', es: 'Vie', en: 'Fri' },
      { key: 'sat', es: 'Sáb', en: 'Sat' },
      { key: 'sun', es: 'Dom', en: 'Sun' },
    ];

    return (
      <div className="space-y-4">
        <div>
          <label className={labelCls}>
            {lang === 'es'
              ? '1. Pilares para TikTok / Reels / Shorts'
              : '1. TikTok / Reels / Shorts Pillars'}
          </label>
          <div className="flex flex-wrap gap-1.5">
            {CONTENT_PILLARS[lang].map((pillar) => {
              const active = project.viralPlan.selectedPillars.includes(pillar);
              return (
                <button
                  key={pillar}
                  type="button"
                  onClick={() => togglePillar(pillar)}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors text-left ${
                    active
                      ? 'bg-[#F25100] border-[#F25100] text-white'
                      : 'bg-[#090a0d] border-[#202637] text-[#94a3b8] hover:text-[#f8fafc]'
                  }`}
                >
                  {pillar}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <label className={labelCls}>
            {lang === 'es'
              ? '2. Plantillas Rápidas de Gancho (Primeros 3 Seg)'
              : '2. Rapid 3-Second Hook Templates'}
          </label>
          <div className="grid grid-cols-1 gap-1.5 mb-2.5">
            {HOOK_TEMPLATES[lang].map((tpl, idx) => (
              <button
                key={tpl.label}
                type="button"
                onClick={() => applyTemplate(idx)}
                className={`flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium border transition-colors ${
                  project.viralPlan.hookTemplateIndex === idx
                    ? 'bg-[#111520] border-[#F25100] text-[#f8fafc]'
                    : 'bg-[#090a0d] border-[#202637] text-[#94a3b8] hover:text-[#f8fafc]'
                }`}
              >
                <span className="truncate">{tpl.label}</span>
                <Sparkles className="w-3.5 h-3.5 text-[#F25100] shrink-0 ml-2" />
              </button>
            ))}
          </div>

          <div className={expanded ? 'grid grid-cols-1 md:grid-cols-2 gap-3' : 'space-y-2.5'}>
            <div>
              <label className="block text-[11px] text-[#94a3b8] mb-1">
                {lang === 'es' ? 'Gancho Visual + Texto (0–3s)' : 'Visual + Text Hook (0–3s)'}
              </label>
              <textarea
                rows={2}
                value={project.viralPlan.visualHook}
                onChange={(e) =>
                  onUpdate((prev) => ({
                    ...prev,
                    viralPlan: { ...prev.viralPlan, visualHook: e.target.value },
                  }))
                }
                className={inputCls}
              />
            </div>
            <div>
              <label className="block text-[11px] text-[#94a3b8] mb-1">
                {lang === 'es' ? 'Gancho Sonoro (Sección canción)' : 'Sonic Hook (Track section)'}
              </label>
              <textarea
                rows={2}
                value={project.viralPlan.sonicHook}
                onChange={(e) =>
                  onUpdate((prev) => ({
                    ...prev,
                    viralPlan: { ...prev.viralPlan, sonicHook: e.target.value },
                  }))
                }
                className={inputCls}
              />
            </div>
          </div>
        </div>

        <div>
          <label className={labelCls}>
            {lang === 'es' ? '3. Grilla Semanal Ejecutiva' : '3. Weekly Publishing Grid'}
          </label>
          <div className={expanded ? 'grid grid-cols-1 md:grid-cols-2 gap-2.5' : 'space-y-2'}>
            {days.map((d) => (
              <div key={d.key} className="flex items-center gap-2">
                <span className="w-10 shrink-0 font-mono-tabular text-xs font-bold text-[#F25100]">
                  {lang === 'es' ? d.es : d.en}
                </span>
                <input
                  type="text"
                  value={project.viralPlan.weeklyGrid[d.key]}
                  onChange={(e) =>
                    onUpdate((prev) => ({
                      ...prev,
                      viralPlan: {
                        ...prev.viralPlan,
                        weeklyGrid: {
                          ...prev.viralPlan.weeklyGrid,
                          [d.key]: e.target.value,
                        },
                      },
                    }))
                  }
                  className={inputCls}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // CHAPTER 4: CHECKLIST LEGAL + CALCULADORA DE REGALÍAS
  const checklistItems: {
    key: keyof ArtistProjectData['rightsAndRoyalties']['checklist'];
    es: string;
    en: string;
  }[] = [
    {
      key: 'wav24bit',
      es: 'Máster WAV 24-bit (44.1/48 kHz) con techo -1.0 dBTP',
      en: '24-bit WAV Master (44.1/48 kHz) at -1.0 dBTP True Peak',
    },
    {
      key: 'coverArt3000px',
      es: 'Portada 3000x3000 px RGB limpia (sin logos ni redes)',
      en: 'Clean 3000x3000 px RGB Cover Art (no logos/handles)',
    },
    {
      key: 'isrcAssigned',
      es: 'Código ISRC único asignado y respaldado en planilla',
      en: 'Unique ISRC code assigned and logged in catalog ledger',
    },
    {
      key: 'upcAssigned',
      es: 'Código UPC/EAN del producto verificado en distribuidora',
      en: 'Release UPC/EAN product barcode verified',
    },
    {
      key: 'scdRegistered',
      es: 'Obra (Ley 17.336 / DDI) + Boletín Autoral y Fonograma en SCD',
      en: 'Copyright registered + Work & Master declared at SCD/PRO',
    },
    {
      key: 'creditsVerified',
      es: 'Créditos completos de compositores, intérpretes y productor',
      en: 'Full songwriter, performer, and producer credits entered',
    },
    {
      key: 'lyricsSynced',
      es: 'Letras revisadas y sincronizadas (Musixmatch / Apple)',
      en: 'Time-synced lyrics verified (Musixmatch / Apple)',
    },
  ];

  const rr = project.rightsAndRoyalties;
  const checkedCount = Object.values(rr.checklist).filter(Boolean).length;

  // Realistic blended royalty calculation (USD & CLP)
  const spotifyMasterGrossUsd = rr.spotifyStreams * 0.0031;
  const appleMasterGrossUsd = rr.appleStreams * 0.0068;
  const youtubeMasterGrossUsd = rr.youtubeStreams * 0.0018;
  const totalMasterGrossUsd =
    spotifyMasterGrossUsd + appleMasterGrossUsd + youtubeMasterGrossUsd;
  const netMasterUsd = totalMasterGrossUsd * (1 - rr.distributorFeePercent / 100);
  // Estimated Publishing + Neighboring stream royalties (~18% additional over master pool)
  const estPublishingScdUsd = totalMasterGrossUsd * 0.18;
  const grandTotalUsd = netMasterUsd + estPublishingScdUsd;
  const grandTotalClp = Math.round(grandTotalUsd * rr.usdToClpRate);

  return (
    <div className="space-y-4">
      <div>
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-semibold text-[#94a3b8]">
            {lang === 'es' ? '1. Checklist Técnico & Legal (SCD)' : '1. Technical & Legal Checklist'}
          </span>
          <span className="font-mono-tabular text-xs font-bold text-[#F25100]">
            {checkedCount} / {checklistItems.length}
          </span>
        </div>
        <div className="space-y-1.5">
          {checklistItems.map((item) => {
            const checked = rr.checklist[item.key];
            return (
              <button
                key={item.key}
                type="button"
                onClick={() =>
                  onUpdate((prev) => ({
                    ...prev,
                    rightsAndRoyalties: {
                      ...prev.rightsAndRoyalties,
                      checklist: {
                        ...prev.rightsAndRoyalties.checklist,
                        [item.key]: !checked,
                      },
                    },
                  }))
                }
                className={`w-full flex items-start gap-2.5 p-2 rounded-lg border text-left text-xs transition-colors ${
                  checked
                    ? 'bg-[#10b981]/10 border-[#10b981]/40 text-[#f8fafc]'
                    : 'bg-[#090a0d] border-[#202637] text-[#94a3b8] hover:text-[#f8fafc]'
                }`}
              >
                {checked ? (
                  <CheckSquare className="w-4 h-4 text-[#10b981] shrink-0 mt-0.5" />
                ) : (
                  <Square className="w-4 h-4 text-[#94a3b8] shrink-0 mt-0.5" />
                )}
                <span className="leading-snug">{lang === 'es' ? item.es : item.en}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="pt-2 border-t border-[#202637] space-y-3">
        <div className="flex items-center gap-2 text-xs font-semibold text-[#f8fafc]">
          <Calculator className="w-3.5 h-3.5 text-[#F25100]" />
          <span>
            {lang === 'es'
              ? '2. Calculadora de Regalías (Máster + SCD)'
              : '2. Master + Publishing Royalty Calculator'}
          </span>
        </div>

        <div className={expanded ? 'grid grid-cols-1 md:grid-cols-3 gap-3' : 'space-y-2.5'}>
          <div>
            <div className="flex justify-between text-[11px] text-[#94a3b8] mb-1">
              <span>Spotify Streams</span>
              <span className="font-mono-tabular text-[#f8fafc]">
                {rr.spotifyStreams.toLocaleString('es-CL')}
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={1000000}
              step={5000}
              value={rr.spotifyStreams}
              onChange={(e) =>
                onUpdate((prev) => ({
                  ...prev,
                  rightsAndRoyalties: {
                    ...prev.rightsAndRoyalties,
                    spotifyStreams: Number(e.target.value),
                  },
                }))
              }
              className="w-full rumie-slider"
            />
          </div>

          <div>
            <div className="flex justify-between text-[11px] text-[#94a3b8] mb-1">
              <span>Apple Music Streams</span>
              <span className="font-mono-tabular text-[#f8fafc]">
                {rr.appleStreams.toLocaleString('es-CL')}
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={500000}
              step={5000}
              value={rr.appleStreams}
              onChange={(e) =>
                onUpdate((prev) => ({
                  ...prev,
                  rightsAndRoyalties: {
                    ...prev.rightsAndRoyalties,
                    appleStreams: Number(e.target.value),
                  },
                }))
              }
              className="w-full rumie-slider"
            />
          </div>

          <div>
            <div className="flex justify-between text-[11px] text-[#94a3b8] mb-1">
              <span>YouTube Music Streams</span>
              <span className="font-mono-tabular text-[#f8fafc]">
                {rr.youtubeStreams.toLocaleString('es-CL')}
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={1000000}
              step={5000}
              value={rr.youtubeStreams}
              onChange={(e) =>
                onUpdate((prev) => ({
                  ...prev,
                  rightsAndRoyalties: {
                    ...prev.rightsAndRoyalties,
                    youtubeStreams: Number(e.target.value),
                  },
                }))
              }
              className="w-full rumie-slider"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="block text-[11px] text-[#94a3b8] mb-1">
              {lang === 'es' ? '% Comisión Distrib.' : 'Distributor Fee %'}
            </label>
            <input
              type="number"
              min={0}
              max={50}
              value={rr.distributorFeePercent}
              onChange={(e) =>
                onUpdate((prev) => ({
                  ...prev,
                  rightsAndRoyalties: {
                    ...prev.rightsAndRoyalties,
                    distributorFeePercent: Math.min(50, Math.max(0, Number(e.target.value))),
                  },
                }))
              }
              className={inputCls}
            />
          </div>
          <div>
            <label className="block text-[11px] text-[#94a3b8] mb-1">
              {lang === 'es' ? 'Tasa USD → CLP' : 'USD → CLP Rate'}
            </label>
            <input
              type="number"
              min={500}
              max={1500}
              value={rr.usdToClpRate}
              onChange={(e) =>
                onUpdate((prev) => ({
                  ...prev,
                  rightsAndRoyalties: {
                    ...prev.rightsAndRoyalties,
                    usdToClpRate: Math.max(1, Number(e.target.value)),
                  },
                }))
              }
              className={inputCls}
            />
          </div>
        </div>

        <div className="rounded-xl bg-[#090a0d] border border-[#202637] p-3.5 space-y-2">
          <div className="flex justify-between text-xs">
            <span className="text-[#94a3b8]">
              {lang === 'es' ? 'Regalía Neta Máster (DSP):' : 'Net Master Royalties:'}
            </span>
            <span className="font-mono-tabular font-semibold text-[#f8fafc]">
              USD ${netMasterUsd.toFixed(2)}
            </span>
          </div>
          <div className="flex justify-between text-xs">
            <span className="text-[#94a3b8]">
              {lang === 'es' ? 'Derechos Autor/Conexos est. (SCD):' : 'Est. Publishing/PRO:'}
            </span>
            <span className="font-mono-tabular font-semibold text-[#10b981]">
              + USD ${estPublishingScdUsd.toFixed(2)}
            </span>
          </div>
          <div className="pt-2 border-t border-[#202637] flex items-baseline justify-between">
            <span className="text-xs font-bold text-[#F25100]">
              {lang === 'es' ? 'TOTAL ESTIMADO:' : 'ESTIMATED TOTAL:'}
            </span>
            <div className="text-right">
              <p className="font-mono-tabular text-sm font-bold text-[#f8fafc]">
                ${grandTotalClp.toLocaleString('es-CL')} CLP
              </p>
              <p className="font-mono-tabular text-[11px] text-[#94a3b8]">
                USD ${grandTotalUsd.toFixed(2)}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
