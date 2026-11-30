import React from 'react';
import {
  Scale,
  AlertTriangle,
  CheckCircle2,
  ShieldAlert,
  Plus,
  Trash2,
  Printer,
} from 'lucide-react';
import {
  ArtistProjectData,
  ClauseRisk,
  DealType,
  Language,
  SplitContributor,
} from '../../types';

interface LabCh5Props {
  lang: Language;
  project: ArtistProjectData;
  onUpdate: (updater: (prev: ArtistProjectData) => ArtistProjectData) => void;
  onPrintSplitSheet?: () => void;
  expanded?: boolean;
}

export const LabChapter5Contracts: React.FC<LabCh5Props> = ({
  lang,
  project,
  onUpdate,
  onPrintSplitSheet,
  expanded = false,
}) => {
  const cs = project.contractsAndSplits;

  const inputCls =
    'w-full rounded-lg bg-[#090a0d] border border-[#202637] px-3 py-2 text-xs text-[#f8fafc] placeholder-[#94a3b8]/50 focus:border-[#F25100] focus:outline-none transition-colors';
  const labelCls = 'block text-[11px] font-semibold text-[#94a3b8] mb-1';

  const handleDealTypeChange = (dealType: DealType) => {
    const presets: Record<
      DealType,
      {
        royalty: number;
        clauses: ArtistProjectData['contractsAndSplits']['clauses'];
      }
    > = {
      traditional: {
        royalty: 20,
        clauses: {
          masterOwnership: 'critical',
          termPerpetuity: 'critical',
          exclusivityTerritory: 'caution',
          futureOptions: 'caution',
        },
      },
      '360': {
        royalty: 18,
        clauses: {
          masterOwnership: 'critical',
          termPerpetuity: 'critical',
          exclusivityTerritory: 'critical',
          futureOptions: 'critical',
        },
      },
      license: {
        royalty: 50,
        clauses: {
          masterOwnership: 'safe',
          termPerpetuity: 'safe',
          exclusivityTerritory: 'caution',
          futureOptions: 'safe',
        },
      },
      distribution: {
        royalty: 85,
        clauses: {
          masterOwnership: 'safe',
          termPerpetuity: 'safe',
          exclusivityTerritory: 'safe',
          futureOptions: 'safe',
        },
      },
    };

    onUpdate((prev) => ({
      ...prev,
      contractsAndSplits: {
        ...prev.contractsAndSplits,
        dealType,
        artistRoyaltyPercent: presets[dealType].royalty,
        clauses: presets[dealType].clauses,
      },
    }));
  };

  const toggleCurrency = (currency: 'CLP' | 'USD') => {
    if (currency === cs.currency) return;
    const factor = currency === 'USD' ? 1 / 960 : 960;
    onUpdate((prev) => ({
      ...prev,
      contractsAndSplits: {
        ...prev.contractsAndSplits,
        currency,
        advanceAmount: Math.round(prev.contractsAndSplits.advanceAmount * factor),
        recordingCost: Math.round(prev.contractsAndSplits.recordingCost * factor),
        marketingCost: Math.round(prev.contractsAndSplits.marketingCost * factor),
      },
    }));
  };

  // Recoupment Math
  const totalRecoupableDebt =
    (cs.advanceAmount || 0) + (cs.recordingCost || 0) + (cs.marketingCost || 0);
  const safeRoyalty = Math.max(1, Math.min(100, cs.artistRoyaltyPercent || 1));
  const grossRevenueRequired = totalRecoupableDebt / (safeRoyalty / 100);
  const perStreamRate = cs.currency === 'CLP' ? 3.0 : 0.003125;
  const streamsToRecoup = Math.ceil(grossRevenueRequired / perStreamRate);
  const labelKeepDuringRecoup = grossRevenueRequired - totalRecoupableDebt;

  const formatMoney = (val: number) =>
    cs.currency === 'CLP'
      ? `$${Math.round(val).toLocaleString('es-CL')} CLP`
      : `USD $${val.toLocaleString('en-US', { maximumFractionDigits: 0 })}`;

  // Split Sheet Math
  const totalPublishing = cs.contributors.reduce(
    (acc, c) => acc + (Number(c.publishingShare) || 0),
    0
  );
  const totalMaster = cs.contributors.reduce(
    (acc, c) => acc + (Number(c.masterShare) || 0),
    0
  );
  const isSplitsValid =
    Math.abs(totalPublishing - 100) < 0.01 && Math.abs(totalMaster - 100) < 0.01;

  const addContributor = () => {
    const newItem: SplitContributor = {
      id: `c_${Date.now()}`,
      legalName: '',
      stageName: '',
      rutOrId: '',
      role: lang === 'es' ? 'Co-autor / Músico' : 'Co-writer / Musician',
      societyIpi: 'SCD Chile',
      publishingShare: 0,
      masterShare: 0,
    };
    onUpdate((prev) => ({
      ...prev,
      contractsAndSplits: {
        ...prev.contractsAndSplits,
        contributors: [...prev.contractsAndSplits.contributors, newItem],
      },
    }));
  };

  const updateContributor = (
    id: string,
    field: keyof SplitContributor,
    value: string | number
  ) => {
    onUpdate((prev) => ({
      ...prev,
      contractsAndSplits: {
        ...prev.contractsAndSplits,
        contributors: prev.contractsAndSplits.contributors.map((c) =>
          c.id === id ? { ...c, [field]: value } : c
        ),
      },
    }));
  };

  const removeContributor = (id: string) => {
    if (cs.contributors.length <= 1) return;
    onUpdate((prev) => ({
      ...prev,
      contractsAndSplits: {
        ...prev.contractsAndSplits,
        contributors: prev.contractsAndSplits.contributors.filter((c) => c.id !== id),
      },
    }));
  };

  const clauseItems: {
    key: keyof ArtistProjectData['contractsAndSplits']['clauses'];
    es: string;
    en: string;
  }[] = [
    {
      key: 'masterOwnership',
      es: 'Propiedad del Máster',
      en: 'Master Ownership',
    },
    {
      key: 'termPerpetuity',
      es: 'Perpetuidad / Plazo',
      en: 'Perpetuity / Term',
    },
    {
      key: 'exclusivityTerritory',
      es: 'Exclusividad Territorial',
      en: 'Exclusivity & Territory',
    },
    {
      key: 'futureOptions',
      es: 'Opciones de Discos Futuros',
      en: 'Future Album Options',
    },
  ];

  const cycleRisk = (current: ClauseRisk): ClauseRisk => {
    if (current === 'safe') return 'caution';
    if (current === 'caution') return 'critical';
    return 'safe';
  };

  const renderRiskBadge = (risk: ClauseRisk) => {
    if (risk === 'safe') {
      return (
        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#10b981]">
          <CheckCircle2 className="w-3.5 h-3.5" />
          {lang === 'es' ? 'Favorable' : 'Favorable'}
        </span>
      );
    }
    if (risk === 'caution') {
      return (
        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#F25100]">
          <AlertTriangle className="w-3.5 h-3.5" />
          {lang === 'es' ? 'Negociar' : 'Negotiate'}
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#ef4444]">
        <ShieldAlert className="w-3.5 h-3.5" />
        {lang === 'es' ? 'Alto Riesgo' : 'High Risk'}
      </span>
    );
  };

  return (
    <div className="space-y-5">
      {/* SECTION 1: RECOUPMENT SIMULATOR */}
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-bold text-[#f8fafc] flex items-center gap-1.5">
            <Scale className="w-4 h-4 text-[#F25100] shrink-0" />
            {lang === 'es'
              ? '1. Simulador Recoupment (Sello vs. Indie)'
              : '1. Recoupment Simulator (Label vs. Indie)'}
          </span>
          <div className="flex rounded-lg bg-[#090a0d] border border-[#202637] p-0.5 shrink-0">
            {(['CLP', 'USD'] as const).map((curr) => (
              <button
                key={curr}
                type="button"
                onClick={() => toggleCurrency(curr)}
                className={`px-2 py-1 rounded-md text-[11px] font-bold transition-colors ${
                  cs.currency === curr
                    ? 'bg-[#F25100] text-white'
                    : 'text-[#94a3b8] hover:text-[#f8fafc]'
                }`}
              >
                {curr}
              </button>
            ))}
          </div>
        </div>

        <div className={expanded ? 'grid grid-cols-1 md:grid-cols-2 gap-3' : 'space-y-2.5'}>
          <div>
            <label className={labelCls}>
              {lang === 'es' ? 'Estructura Contractual' : 'Deal Structure'}
            </label>
            <select
              value={cs.dealType}
              onChange={(e) => handleDealTypeChange(e.target.value as DealType)}
              className={inputCls}
            >
              <option value="traditional">
                {lang === 'es' ? 'Sello Tradicional (Royalty)' : 'Traditional Label Deal'}
              </option>
              <option value="360">
                {lang === 'es' ? 'Contrato 360° (Múltiples Derechos)' : '360° Multiple-Rights Deal'}
              </option>
              <option value="license">
                {lang === 'es' ? 'Licencia Temporal (5–10 años)' : 'Fixed-Term License (5–10 yrs)'}
              </option>
              <option value="distribution">
                {lang === 'es' ? 'Distribución / Label Services' : 'Distribution / Label Services'}
              </option>
            </select>
          </div>

          <div>
            <div className="flex justify-between text-[11px] mb-1">
              <span className="font-semibold text-[#94a3b8]">
                {lang === 'es' ? '% Regalía del Artista' : 'Artist Royalty %'}
              </span>
              <span className="font-mono-tabular font-bold text-[#F25100]">
                {cs.artistRoyaltyPercent}%
              </span>
            </div>
            <input
              type="range"
              min={5}
              max={100}
              step={1}
              value={cs.artistRoyaltyPercent}
              onChange={(e) =>
                onUpdate((prev) => ({
                  ...prev,
                  contractsAndSplits: {
                    ...prev.contractsAndSplits,
                    artistRoyaltyPercent: Number(e.target.value),
                  },
                }))
              }
              className="w-full rumie-slider mt-1.5"
            />
          </div>
        </div>

        <div className={expanded ? 'grid grid-cols-1 md:grid-cols-3 gap-3' : 'space-y-2'}>
          <div>
            <label className={labelCls}>
              {lang === 'es' ? `Adelanto Recuperable (${cs.currency})` : `Recoupable Advance (${cs.currency})`}
            </label>
            <input
              type="number"
              min={0}
              value={cs.advanceAmount}
              onChange={(e) =>
                onUpdate((prev) => ({
                  ...prev,
                  contractsAndSplits: {
                    ...prev.contractsAndSplits,
                    advanceAmount: Math.max(0, Number(e.target.value)),
                  },
                }))
              }
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>
              {lang === 'es' ? `Grabación / Videos (${cs.currency})` : `Recording / Video (${cs.currency})`}
            </label>
            <input
              type="number"
              min={0}
              value={cs.recordingCost}
              onChange={(e) =>
                onUpdate((prev) => ({
                  ...prev,
                  contractsAndSplits: {
                    ...prev.contractsAndSplits,
                    recordingCost: Math.max(0, Number(e.target.value)),
                  },
                }))
              }
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>
              {lang === 'es' ? `Marketing Recuperable (${cs.currency})` : `Recoupable Marketing (${cs.currency})`}
            </label>
            <input
              type="number"
              min={0}
              value={cs.marketingCost}
              onChange={(e) =>
                onUpdate((prev) => ({
                  ...prev,
                  contractsAndSplits: {
                    ...prev.contractsAndSplits,
                    marketingCost: Math.max(0, Number(e.target.value)),
                  },
                }))
              }
              className={inputCls}
            />
          </div>
        </div>

        {/* Recoupment Results Card */}
        <div className="rounded-xl bg-[#090a0d] border border-[#202637] p-3.5 space-y-2">
          <div className="flex justify-between text-xs">
            <span className="text-[#94a3b8]">
              {lang === 'es' ? 'Deuda Total Recuperable:' : 'Total Recoupable Balance:'}
            </span>
            <span className="font-mono-tabular font-semibold text-[#f8fafc]">
              {formatMoney(totalRecoupableDebt)}
            </span>
          </div>
          <div className="flex justify-between text-xs">
            <span className="text-[#94a3b8]">
              {lang === 'es' ? 'Facturación Bruta Necesaria:' : 'Required Gross Receipts:'}
            </span>
            <span className="font-mono-tabular font-semibold text-[#f8fafc]">
              {formatMoney(grossRevenueRequired)}
            </span>
          </div>
          <div className="flex justify-between text-xs">
            <span className="text-[#94a3b8]">
              {lang === 'es' ? 'Retenido por el Sello al recuperar:' : 'Label Share at Break-even:'}
            </span>
            <span className="font-mono-tabular font-semibold text-[#94a3b8]">
              {formatMoney(labelKeepDuringRecoup)}
            </span>
          </div>
          <div className="pt-2 border-t border-[#202637]">
            <p className="text-[11px] font-semibold text-[#F25100] mb-0.5">
              {lang === 'es'
                ? 'STREAMS NECESARIOS ANTES DE RECIBIR GANANCIAS:'
                : 'STREAMS REQUIRED TO RECOUP DEBT:'}
            </p>
            <p className="font-mono-tabular text-base font-extrabold text-[#f8fafc]">
              {streamsToRecoup.toLocaleString('es-CL')} streams
            </p>
            <p className="text-[11px] text-[#94a3b8] mt-1">
              {lang === 'es'
                ? `Si fueras 100% Independiente, esa misma cantidad de streams generaría ${formatMoney(
                    grossRevenueRequired
                  )} directos para tu proyecto.`
                : `As a 100% Independent artist, that exact stream count would gross ${formatMoney(
                    grossRevenueRequired
                  )} directly for you.`}
            </p>
          </div>
        </div>
      </div>

      {/* SECTION 2: SEMÁFORO DE CLÁUSULAS CRÍTICAS */}
      <div className="pt-3 border-t border-[#202637] space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-[#f8fafc]">
            {lang === 'es'
              ? '2. Semáforo de Cláusulas Críticas (Clic para cambiar)'
              : '2. Critical Clauses Traffic Light (Click to toggle)'}
          </span>
        </div>
        <div className={expanded ? 'grid grid-cols-1 md:grid-cols-2 gap-2' : 'space-y-1.5'}>
          {clauseItems.map((cl) => {
            const risk = cs.clauses[cl.key];
            return (
              <button
                key={cl.key}
                type="button"
                onClick={() =>
                  onUpdate((prev) => ({
                    ...prev,
                    contractsAndSplits: {
                      ...prev.contractsAndSplits,
                      clauses: {
                        ...prev.contractsAndSplits.clauses,
                        [cl.key]: cycleRisk(risk),
                      },
                    },
                  }))
                }
                className="w-full flex items-center justify-between px-3 py-2 rounded-lg bg-[#090a0d] border border-[#202637] hover:border-[#334155] transition-colors text-left"
              >
                <span className="text-xs font-medium text-[#f8fafc]">
                  {lang === 'es' ? cl.es : cl.en}
                </span>
                {renderRiskBadge(risk)}
              </button>
            );
          })}
        </div>
      </div>

      {/* SECTION 3: SPLIT SHEET GENERATOR */}
      <div className="pt-3 border-t border-[#202637] space-y-3">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-bold text-[#f8fafc]">
            {lang === 'es'
              ? '3. Generador de Split Sheet (100%)'
              : '3. Split Sheet Generator (100%)'}
          </span>
          <button
            type="button"
            onClick={addContributor}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#111520] border border-[#202637] hover:border-[#F25100] text-xs font-semibold text-[#f8fafc] transition-colors shrink-0"
          >
            <Plus className="w-3.5 h-3.5 text-[#F25100]" />
            {lang === 'es' ? 'Coautor' : 'Add Writer'}
          </button>
        </div>

        <div className={expanded ? 'grid grid-cols-1 md:grid-cols-2 gap-2.5' : 'space-y-2'}>
          <div>
            <label className={labelCls}>
              {lang === 'es' ? 'Título de la Obra / Canción' : 'Song / Work Title'}
            </label>
            <input
              type="text"
              value={cs.songTitle}
              onChange={(e) =>
                onUpdate((prev) => ({
                  ...prev,
                  contractsAndSplits: {
                    ...prev.contractsAndSplits,
                    songTitle: e.target.value,
                  },
                }))
              }
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>ISRC</label>
            <input
              type="text"
              value={cs.isrcCode}
              onChange={(e) =>
                onUpdate((prev) => ({
                  ...prev,
                  contractsAndSplits: {
                    ...prev.contractsAndSplits,
                    isrcCode: e.target.value,
                  },
                }))
              }
              className={`${inputCls} font-mono-tabular`}
            />
          </div>
        </div>

        <div className="space-y-2.5">
          {cs.contributors.map((member, index) => (
            <div
              key={member.id}
              className="rounded-xl bg-[#090a0d] border border-[#202637] p-3 space-y-2"
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-[#F25100]">
                  {lang === 'es' ? `Titular #${index + 1}` : `Rightsholder #${index + 1}`}
                </span>
                {cs.contributors.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeContributor(member.id)}
                    className="text-[#94a3b8] hover:text-[#ef4444] transition-colors"
                    title={lang === 'es' ? 'Eliminar' : 'Remove'}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <div className={expanded ? 'grid grid-cols-1 md:grid-cols-3 gap-2' : 'space-y-2'}>
                <input
                  type="text"
                  placeholder={lang === 'es' ? 'Nombre Legal Completo' : 'Full Legal Name'}
                  value={member.legalName}
                  onChange={(e) => updateContributor(member.id, 'legalName', e.target.value)}
                  className={inputCls}
                />
                <input
                  type="text"
                  placeholder={lang === 'es' ? 'RUT / Documento ID' : 'RUT / Tax ID'}
                  value={member.rutOrId}
                  onChange={(e) => updateContributor(member.id, 'rutOrId', e.target.value)}
                  className={inputCls}
                />
                <input
                  type="text"
                  placeholder={lang === 'es' ? 'Sociedad / IPI (ej. SCD)' : 'PRO / IPI Number'}
                  value={member.societyIpi}
                  onChange={(e) => updateContributor(member.id, 'societyIpi', e.target.value)}
                  className={inputCls}
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[10px] text-[#94a3b8] mb-0.5">
                    {lang === 'es' ? '% Composición (Obra)' : '% Publishing (Work)'}
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={100}
                    value={member.publishingShare}
                    onChange={(e) =>
                      updateContributor(member.id, 'publishingShare', Number(e.target.value))
                    }
                    className={`${inputCls} font-mono-tabular`}
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-[#94a3b8] mb-0.5">
                    {lang === 'es' ? '% Máster (Fonograma)' : '% Master Share'}
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={100}
                    value={member.masterShare}
                    onChange={(e) =>
                      updateContributor(member.id, 'masterShare', Number(e.target.value))
                    }
                    className={`${inputCls} font-mono-tabular`}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Totals Validation Box */}
        <div
          className={`rounded-xl border p-3 text-xs space-y-1.5 ${
            isSplitsValid
              ? 'bg-[#10b981]/10 border-[#10b981]/40'
              : 'bg-[#ef4444]/10 border-[#ef4444]/40'
          }`}
        >
          <div className="flex justify-between font-mono-tabular">
            <span className="text-[#94a3b8]">
              {lang === 'es' ? 'Suma Composición:' : 'Publishing Total:'}
            </span>
            <span
              className={`font-bold ${
                Math.abs(totalPublishing - 100) < 0.01 ? 'text-[#10b981]' : 'text-[#ef4444]'
              }`}
            >
              {totalPublishing}% / 100%
            </span>
          </div>
          <div className="flex justify-between font-mono-tabular">
            <span className="text-[#94a3b8]">
              {lang === 'es' ? 'Suma Máster:' : 'Master Total:'}
            </span>
            <span
              className={`font-bold ${
                Math.abs(totalMaster - 100) < 0.01 ? 'text-[#10b981]' : 'text-[#ef4444]'
              }`}
            >
              {totalMaster}% / 100%
            </span>
          </div>
          <p className="text-[11px] font-medium pt-0.5 text-[#f8fafc]">
            {isSplitsValid
              ? lang === 'es'
                ? '✓ Reparto cuadrado al 100%. Listo para firma legal.'
                : '✓ Splits balanced at 100%. Ready for signature.'
              : lang === 'es'
              ? 'Ajusta los porcentajes para que ambas columnas sumen exactamente 100%.'
              : 'Adjust percentages so both columns equal strictly 100%.'}
          </p>
        </div>

        {onPrintSplitSheet && (
          <button
            type="button"
            onClick={onPrintSplitSheet}
            disabled={!isSplitsValid}
            className={`w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs font-bold transition-colors ${
              isSplitsValid
                ? 'bg-[#F25100] hover:bg-[#ff6214] text-white cursor-pointer'
                : 'bg-[#202637] text-[#94a3b8] cursor-not-allowed'
            }`}
          >
            <Printer className="w-4 h-4 shrink-0" />
            <span>
              {lang === 'es'
                ? 'Imprimir / Exportar Split Sheet PDF para Firma'
                : 'Print / Export Ready-to-Sign Split Sheet PDF'}
            </span>
          </button>
        )}
      </div>
    </div>
  );
};
