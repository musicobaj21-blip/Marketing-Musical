export type Language = 'es' | 'en';

export type BilingualText = {
  es: string;
  en: string;
};

export interface StudentProfile {
  name: string;
  email: string;
  rut: string;
  isTrial: boolean;
}

export interface ComparisonTable {
  caption: BilingualText;
  headers: { es: string[]; en: string[] };
  rows: { es: string[][]; en: string[][] };
}

export interface LessonSection {
  id: string;
  heading: BilingualText;
  paragraphs: { es: string[]; en: string[] };
  bullets?: {
    title: BilingualText;
    items: { es: string[]; en: string[] };
  };
  table?: ComparisonTable;
  financialBox?: {
    title: BilingualText;
    content: BilingualText;
  };
}

export interface QuizQuestion {
  id: number;
  question: BilingualText;
  options: {
    es: [string, string, string, string];
    en: [string, string, string, string];
  };
  correctIndex: 0 | 1 | 2 | 3;
  explanation: BilingualText;
}

export interface ChapterData {
  id: number;
  level: 1 | 2 | 3;
  levelLabel: BilingualText;
  shortTitle: BilingualText;
  title: BilingualText;
  subtitle: BilingualText;
  labTitle: BilingualText;
  labDescription: BilingualText;
  sections: LessonSection[];
  commonMistakes: { es: string[]; en: string[] };
  actionableSteps: { es: string[]; en: string[] };
  quiz: QuizQuestion[];
}

export interface SplitContributor {
  id: string;
  legalName: string;
  stageName: string;
  rutOrId: string;
  role: string;
  societyIpi: string;
  publishingShare: number;
  masterShare: number;
}

export type DealType = 'traditional' | '360' | 'license' | 'distribution';
export type ClauseRisk = 'safe' | 'caution' | 'critical';

export interface ArtistProjectData {
  // Cap 01: Identidad Artística
  identity: {
    artistName: string;
    genreSubgenre: string;
    uniqueValueProp: string;
    archetype: string;
    shortBio: string;
  };
  // Cap 02: Fan Persona
  fanPersona: {
    ageRange: string;
    focusLocations: string;
    similarArtists: [string, string, string];
    culturalInterests: string;
    primaryPlatform: string;
  };
  // Cap 03: Ganchos Virales & Grilla Semanal
  viralPlan: {
    selectedPillars: string[];
    visualHook: string;
    sonicHook: string;
    hookTemplateIndex: number;
    weeklyGrid: {
      mon: string;
      tue: string;
      wed: string;
      thu: string;
      fri: string;
      sat: string;
      sun: string;
    };
  };
  // Cap 04: Checklist Legal & Calculadora de Regalías
  rightsAndRoyalties: {
    checklist: {
      wav24bit: boolean;
      isrcAssigned: boolean;
      upcAssigned: boolean;
      scdRegistered: boolean;
      creditsVerified: boolean;
      lyricsSynced: boolean;
      coverArt3000px: boolean;
    };
    spotifyStreams: number;
    appleStreams: number;
    youtubeStreams: number;
    distributorFeePercent: number;
    usdToClpRate: number;
  };
  // Cap 05: Contratos & Split Sheet
  contractsAndSplits: {
    songTitle: string;
    isrcCode: string;
    dealType: DealType;
    currency: 'CLP' | 'USD';
    advanceAmount: number;
    recordingCost: number;
    marketingCost: number;
    artistRoyaltyPercent: number;
    clauses: {
      masterOwnership: ClauseRisk;
      termPerpetuity: ClauseRisk;
      exclusivityTerritory: ClauseRisk;
      futureOptions: ClauseRisk;
    };
    contributors: SplitContributor[];
  };
  // Cap 06: Cronograma Automático de Lanzamiento
  releasePlan: {
    releaseTitle: string;
    releaseFormat: 'Single' | 'EP' | 'Album';
    releaseDate: string; // YYYY-MM-DD
    completedMilestones: string[];
    customNotes: string;
  };
  // Cap 07: Simulador Meta Ads
  metaAds: {
    campaignName: string;
    budgetClp: number;
    cpmClp: number;
    ctrPercent: number;
    landingConversionPercent: number;
  };
  // Cap 08: Constructor EPK
  epk: {
    milestones: string;
    spotifyUrl: string;
    youtubeUrl: string;
    instagramTikTokUrl: string;
    pressQuote: string;
    pressSource: string;
    liveFormatRider: string;
    bookingContactName: string;
    bookingEmailPhone: string;
  };
  // Cap 09: Plan Estratégico Integral 6-12 Meses
  careerStrategy: {
    goal6Months: string;
    goal12Months: string;
    releaseCadence: string;
    revenueMixTarget: string;
    executiveSummary: string;
  };
}

export interface CourseProgress {
  approvedChapters: number[]; // e.g., [1, 2, 3]
  bestScores: Record<number, number>; // chapterId -> highest score (0..10)
}

export type PrintDocumentMode = 'none' | 'certificate' | 'split-sheet' | 'strategic-plan';

export const DEFAULT_PROJECT_DATA: ArtistProjectData = {
  identity: {
    artistName: '',
    genreSubgenre: 'Indie Pop / Synthwave Latino',
    uniqueValueProp: 'Nostalgia analógica ochentera fusionada con lírica urbana contemporánea del Cono Sur.',
    archetype: 'El Explorador Nocturno / Estética Cine Analógico 35mm',
    shortBio: 'Proyecto chileno de Indie Synthpop que combina sintetizadores analógicos, bajos profundos y crónicas urbanas de medianoche.',
  },
  fanPersona: {
    ageRange: '19 – 32 años',
    focusLocations: 'Santiago, Valparaíso, Concepción, Ciudad de México, Bogotá, Buenos Aires',
    similarArtists: ['Bandalos Chinos', 'Javiera Mena', 'Clubz'],
    culturalInterests: 'Cine independiente A24, fotografía análoga, vinilos, festivales boutique, diseño gráfico editorial',
    primaryPlatform: 'Instagram Reels + TikTok -> Spotify',
  },
  viralPlan: {
    selectedPillars: ['Storytelling de la Canción', 'Performance en Vivo / Estudio', 'Estética Visual & POV'],
    visualHook: 'Plano cerrado en contrapicado tocando el riff principal con subtítulo directo al dolor emocional del coro.',
    sonicHook: 'Entrada directa en el segundo 0:00 con el drop vocal y filtro de sintetizador abierto.',
    hookTemplateIndex: 0,
    weeklyGrid: {
      mon: 'Reels POV: "Si te gustan los viajes nocturnos en carretera, escucha estos 12 segundos"',
      tue: 'TikTok Estudio: Desglose de capas (bajo + sinte + voz principal)',
      wed: 'Historias interactivas + Encuesta sobre la letra del puente',
      thu: 'YouTube Shorts / Reels: Sesión acústica íntima en vivo',
      fri: 'Post Carrusel editorial + CTA directo al Smart Link en bio',
      sat: 'TikTok Trend adaptado al audio oficial del lanzamiento',
      sun: 'Recap semanal de oyentes y agradecimiento a nuevos seguidores',
    },
  },
  rightsAndRoyalties: {
    checklist: {
      wav24bit: true,
      isrcAssigned: true,
      upcAssigned: false,
      scdRegistered: false,
      creditsVerified: true,
      lyricsSynced: false,
      coverArt3000px: true,
    },
    spotifyStreams: 100000,
    appleStreams: 25000,
    youtubeStreams: 50000,
    distributorFeePercent: 0,
    usdToClpRate: 960,
  },
  contractsAndSplits: {
    songTitle: 'Luces en la Costanera',
    isrcCode: 'CL-A1B-26-00001',
    dealType: 'traditional',
    currency: 'CLP',
    advanceAmount: 4500000,
    recordingCost: 2000000,
    marketingCost: 1500000,
    artistRoyaltyPercent: 20,
    clauses: {
      masterOwnership: 'critical',
      termPerpetuity: 'critical',
      exclusivityTerritory: 'caution',
      futureOptions: 'caution',
    },
    contributors: [
      {
        id: 'c1',
        legalName: 'Camila Valdés Rojas',
        stageName: 'Camila V',
        rutOrId: '19.452.810-4',
        role: 'Autora / Intérprete Principal',
        societyIpi: 'SCD Chile · IPI 008419201',
        publishingShare: 70,
        masterShare: 75,
      },
      {
        id: 'c2',
        legalName: 'Tomás Herrera Soto',
        stageName: 'TH Beats',
        rutOrId: '18.920.114-K',
        role: 'Co-autor / Productor Musical',
        societyIpi: 'SCD Chile · IPI 007910442',
        publishingShare: 30,
        masterShare: 25,
      },
    ],
  },
  releasePlan: {
    releaseTitle: 'Luces en la Costanera',
    releaseFormat: 'Single',
    releaseDate: '2026-12-18',
    completedMilestones: ['t28'],
    customNotes: 'Priorizar pitch a playlists editoriales Indie Chile, Novedades Viernes Sudamérica y Dreampop.',
  },
  metaAds: {
    campaignName: 'Lanzamiento Single — Conversión Smart Link Tier 1/2 LatAm',
    budgetClp: 250000,
    cpmClp: 2800,
    ctrPercent: 2.4,
    landingConversionPercent: 52,
  },
  epk: {
    milestones: '+180.000 streams orgánicos en catálogo previo · Seleccionado en Novedades Viernes Chile · Sold out Sala Metrónomo (350 tickets).',
    spotifyUrl: 'https://open.spotify.com/artist/ejemplo',
    youtubeUrl: 'https://youtube.com/@artistaejemplo',
    instagramTikTokUrl: '@artistaejemplo (IG / TikTok)',
    pressQuote: 'Una de las propuestas de sintetizadores más sólidas y cinematográficas de la nueva camada independiente chilena.',
    pressSource: 'Revista IndieHoy / Solo Artistas Chilenos',
    liveFormatRider: 'Banda completa (4 músicos en escenario: Voz/Synth, Guitarra, Bajo/Secuencias, Batería híbrida SPD-SX). In-ears propios, 12 canales consola digital.',
    bookingContactName: 'Agencia / Management Directo',
    bookingEmailPhone: 'booking@artistaejemplo.cl · +56 9 8765 4321',
  },
  careerStrategy: {
    goal6Months: 'Lanzar 3 singles en estrategia Waterfall, alcanzar 35.000 oyentes mensuales sostenidos en Spotify y cerrar gira nacional en 4 ciudades.',
    goal12Months: 'Publicar EP conceptual de 6 tracks, superar 100.000 oyentes mensuales, sincronizar 1 track audiovisual y abrir show internacional en Santiago/CDMX.',
    releaseCadence: 'Un lanzamiento cada 6 semanas (estrategia Waterfall) acompañado de campañas de conversión continua en Meta Ads.',
    revenueMixTarget: '40% Shows en vivo & Ticketing · 30% Streaming & Derechos Conexos/SCD · 20% Merchandising Direct-to-Fan · 10% Sync Licensing.',
    executiveSummary: 'Proyecto independiente con propiedad 100% de másters y editorial registrada en SCD, enfocado en crecimiento rentable de comunidad directa y exportación al mercado hispanohablante (Chile, México y Colombia).',
  },
};
