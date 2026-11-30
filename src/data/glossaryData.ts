import { BilingualText } from '../types';

export type GlossaryCategory =
  | 'marketing'
  | 'streaming'
  | 'contracts'
  | 'rights'
  | 'live';

export interface GlossaryTerm {
  id: string;
  shortLabel: BilingualText;
  term: BilingualText;
  category: GlossaryCategory;
  chapters: number[];
  definition: BilingualText;
  example: BilingualText;
}

export const GLOSSARY_CATEGORIES: {
  id: 'all' | GlossaryCategory;
  es: string;
  en: string;
}[] = [
  { id: 'all', es: 'Todos', en: 'All Terms' },
  { id: 'marketing', es: 'Marketing & Ads', en: 'Marketing & Ads' },
  { id: 'streaming', es: 'Streaming & Distribución', en: 'Streaming & Distribution' },
  { id: 'contracts', es: 'Contratos & Sellos', en: 'Contracts & Labels' },
  { id: 'rights', es: 'Derechos & Regalías', en: 'Rights & Royalties' },
  { id: 'live', es: 'Prensa & En Vivo', en: 'Press & Live' },
];

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  // =========================================================================
  // MARKETING & ADS
  // =========================================================================
  {
    id: 'crm',
    shortLabel: { es: 'CRM', en: 'CRM' },
    term: {
      es: 'CRM (Customer Relationship Management / Base de Datos de Fans)',
      en: 'CRM (Customer Relationship Management / Fan Database)',
    },
    category: 'marketing',
    chapters: [1, 2, 9],
    definition: {
      es: 'Sistema o base de datos propia donde el artista guarda y gestiona el contacto directo de sus oyentes y superfans (nombre, correo electrónico, WhatsApp/SMS, ciudad y compras previas), sin depender de los algoritmos de redes sociales.',
      en: 'A first-party database system where an artist stores and manages direct fan contacts (name, email, SMS/WhatsApp, city, and purchase history) independently of social media algorithms.',
    },
    example: {
      es: 'Tienes 450 correos de fans de Santiago en tu CRM (ej. Mailchimp o Laylo). Antes de anunciar tu concierto en redes, les envías un enlace privado de preventa y agotas las primeras 100 entradas en 24 horas con $0 gasto en anuncios.',
      en: 'You hold 450 fan emails from Santiago inside your CRM. Before announcing a club show publicly, you email a private presale link and sell out the first 100 tickets in 24 hours with zero ad spend.',
    },
  },
  {
    id: 'cpm',
    shortLabel: { es: 'CPM', en: 'CPM' },
    term: {
      es: 'CPM (Costo por Mil Impresiones)',
      en: 'CPM (Cost Per Mille / 1,000 Impressions)',
    },
    category: 'marketing',
    chapters: [7],
    definition: {
      es: 'Precio que te cobra una plataforma publicitaria (como Meta Ads o TikTok Ads) por mostrar tu video o anuncio 1.000 veces en las pantallas de los usuarios.',
      en: 'The price an advertising platform (such as Meta Ads or TikTok Ads) charges to display your video ad 1,000 times across user feeds.',
    },
    example: {
      es: 'Si inviertes $28.000 CLP en Instagram Reels y tu CPM promedio en Chile/México es de $2.800 CLP, tu anuncio se mostrará exactamente 10.000 veces (`28.000 ÷ 2.800 × 1.000`).',
      en: 'If you spend $30 USD on Instagram Reels at a $3.00 USD CPM, your video ad will be displayed 10,000 times.',
    },
  },
  {
    id: 'ctr',
    shortLabel: { es: 'CTR', en: 'CTR' },
    term: {
      es: 'CTR (Click-Through Rate / Porcentaje de Clics)',
      en: 'CTR (Click-Through Rate)',
    },
    category: 'marketing',
    chapters: [3, 7],
    definition: {
      es: 'Porcentaje de personas que hacen clic en tu enlace después de ver tu anuncio o publicación. Mide directamente qué tan atractivo y magnético es tu video y su gancho inicial.',
      en: 'The percentage of impressions that result in a click (`Clicks ÷ Impressions × 100`). It directly measures how compelling your video hook is.',
    },
    example: {
      es: 'De 10.000 personas que vieron tu Reel en Meta Ads, 250 hicieron clic para ir a escuchar tu canción: tu CTR es de 2,5% (un excelente indicador para campañas musicales, donde se busca superar el 1,8%).',
      en: 'Out of 10,000 people shown your Reel ad, 250 clicked through to hear your song—giving you a strong 2.5% CTR (beating the 1.8% music benchmark).',
    },
  },
  {
    id: 'cpc',
    shortLabel: { es: 'CPC', en: 'CPC' },
    term: {
      es: 'CPC (Costo por Clic)',
      en: 'CPC (Cost Per Click)',
    },
    category: 'marketing',
    chapters: [2, 7],
    definition: {
      es: 'Monto promedio de dinero que pagas por cada clic saliente hacia tu enlace (`Presupuesto Gastado ÷ Número de Clics`).',
      en: 'The average amount spent for each outbound click to your link (`Total Spend ÷ Outbound Clicks`).',
    },
    example: {
      es: 'Gastaste $50.000 CLP y conseguiste 625 clics hacia tu Smart Link: tu CPC fue de $80 CLP por clic.',
      en: 'Spending $50 USD and generating 500 clicks to your Smart Link results in a $0.10 USD CPC.',
    },
  },
  {
    id: 'cpa',
    shortLabel: { es: 'CPA', en: 'CPA' },
    term: {
      es: 'CPA (Costo por Adquisición / Conversión)',
      en: 'CPA (Cost Per Acquisition / Conversion)',
    },
    category: 'marketing',
    chapters: [7, 9],
    definition: {
      es: 'Costo real de lograr una acción valiosa confirmada (por ejemplo, que el usuario no solo abra tu Smart Link, sino que presione el botón "Escuchar en Spotify" o compre un ticket).',
      en: 'The true cost of generating one verified target action (e.g., a listener clicking the Spotify button on your Smart Link or buying a show ticket).',
    },
    example: {
      es: 'Invertiste $100.000 CLP: 1.000 personas abrieron el link, pero 550 presionaron "Spotify". Tu CPA real es de $181 CLP por oyente efectivo (`100.000 ÷ 550`).',
      en: 'Spending $100 USD yields 1,000 landing visits and 550 verified Spotify click-throughs, producing an effective CPA of $0.18 USD per listener.',
    },
  },
  {
    id: 'roas',
    shortLabel: { es: 'ROAS', en: 'ROAS' },
    term: {
      es: 'ROAS (Return on Ad Spend / Retorno de Inversión Publicitaria)',
      en: 'ROAS (Return on Ad Spend)',
    },
    category: 'marketing',
    chapters: [7, 9],
    definition: {
      es: 'Métrica financiera que calcula cuántos pesos o dólares de ingreso directo generaste por cada $1 invertido en publicidad (`Ingresos Generados ÷ Gasto en Ads`).',
      en: 'Financial ratio measuring gross revenue generated for every $1 spent on advertising (`Ad-Driven Revenue ÷ Ad Spend`).',
    },
    example: {
      es: 'Inviertes $150.000 CLP en anuncios para tu concierto de lanzamiento y gracias a esa campaña vendes $600.000 CLP en entradas: lograste un ROAS de 4.0x (multiplicaste por 4 la inversión).',
      en: 'Spending $150 USD on concert ads that directly generate $600 USD in ticket sales delivers a 4.0x ROAS.',
    },
  },
  {
    id: 'cta',
    shortLabel: { es: 'CTA', en: 'CTA' },
    term: {
      es: 'CTA (Call to Action / Llamado a la Acción)',
      en: 'CTA (Call to Action)',
    },
    category: 'marketing',
    chapters: [1, 3, 7],
    definition: {
      es: 'Instrucción breve, clara y específica que le indica al espectador cuál es el único paso siguiente que debe realizar tras conectar con tu contenido.',
      en: 'A concise, unmistakable instruction telling the viewer the exact next action to take after engaging with your content.',
    },
    example: {
      es: 'En vez de poner 5 pedidos confusos, cierras tu Reel con un solo CTA concreto: "Busca \'Luces en la Costanera\' en Spotify y guárdala en tu playlist nocturna".',
      en: 'Instead of five competing requests, end a Reel with one focused CTA: "Tap the link in bio to add \'Midnight Coast\' to your Spotify library."',
    },
  },
  {
    id: 'kpi',
    shortLabel: { es: 'KPI', en: 'KPI' },
    term: {
      es: 'KPI (Key Performance Indicator / Indicador Clave de Rendimiento)',
      en: 'KPI (Key Performance Indicator)',
    },
    category: 'marketing',
    chapters: [1, 7, 9],
    definition: {
      es: 'Número concreto y medible que eliges monitorear para evaluar objetivamente si tu estrategia musical está cumpliendo sus metas o necesita ajustes.',
      en: 'A quantifiable metric tracked to evaluate objectively whether a release or career strategy is hitting its targets.',
    },
    example: {
      es: 'En lugar de una meta difusa como "quiero que al single le vaya bien", fijas 3 KPIs claros para el mes 1: Save Rate > 10%, CPA < $190 CLP y 150 nuevos suscriptores en tu CRM.',
      en: 'Replacing vague hopes with 3 concrete Month-1 KPIs: >10% Spotify Save Rate, <$0.20 USD CPA, and +150 fan emails collected.',
    },
  },
  {
    id: 'meta-pixel',
    shortLabel: { es: 'Pixel de Meta', en: 'Meta Pixel' },
    term: {
      es: 'Pixel de Meta & API de Conversiones (CAPI)',
      en: 'Meta Pixel & Conversions API (CAPI)',
    },
    category: 'marketing',
    chapters: [1, 7],
    definition: {
      es: 'Código de seguimiento que instalas en tu página web o Smart Link para registrar quién hizo clic hacia Spotify o compró merch, entrenando a la inteligencia artificial de Meta para buscar más personas idénticas.',
      en: 'Tracking code placed on your Smart Link or website that records real DSP clicks or merch purchases, training Meta’s AI to find high-intent listeners.',
    },
    example: {
      es: 'Conectas tu Pixel de Meta en Feature.fm o Hypeddit; así Meta descarta a los curiosos que cierran la página y enfoca tu presupuesto en usuarios que sí abren Spotify.',
      en: 'Installing your Meta Pixel + CAPI on Feature.fm ensures Meta optimizes ad delivery strictly toward people who click through to stream.',
    },
  },
  {
    id: 'lookalike',
    shortLabel: { es: 'Público Personalizado / Lookalike', en: 'Custom & Lookalike Audience' },
    term: {
      es: 'Público Personalizado y Público Similar (Lookalike)',
      en: 'Custom Audience & Lookalike Audience',
    },
    category: 'marketing',
    chapters: [2, 7],
    definition: {
      es: 'Un Público Personalizado reúne a quienes ya interactuaron contigo (vieron 75% de tus Reels, visitaron tu Smart Link o están en tu CRM). Un Público Similar (Lookalike) le pide a Meta encontrar millones de personas nuevas con el mismo perfil psicológico y musical que tus mejores fans.',
      en: 'A Custom Audience groups users who already engaged with you (watched 75% of your videos, clicked your Smart Link, or joined your email list). A Lookalike Audience finds new listeners sharing those exact behavioral traits.',
    },
    example: {
      es: 'Subes la lista de 600 compradores de entradas de tus últimos shows para hacer retargeting del nuevo disco, y creas un Lookalike al 1% en Chile y México para descubrir nuevos fans muy parecidos.',
      en: 'You retarget 600 past ticket buyers via a Custom Audience for new merch, while launching a 1% Lookalike Audience to discover matching new listeners.',
    },
  },
  {
    id: 'organic-vs-paid',
    shortLabel: { es: 'Orgánico vs. Paid Media', en: 'Organic vs. Paid Media' },
    term: {
      es: 'Tráfico Orgánico vs. Paid Media (Pauta Pagada)',
      en: 'Organic Traffic vs. Paid Media',
    },
    category: 'marketing',
    chapters: [3, 7],
    definition: {
      es: 'El Tráfico Orgánico es el alcance gratuito ganado por la calidad de retención de tus videos y búsquedas espontáneas. Paid Media es la compra planificada de anuncios (ej. Meta Ads) para garantizar flujo constante y segmentado hacia tu catálogo.',
      en: 'Organic traffic is unpaid reach earned via content retention and word-of-mouth; Paid Media is strategic ad investment guaranteeing predictable, targeted listener acquisition.',
    },
    example: {
      es: 'Pruebas 6 Reels de forma orgánica gratis durante una semana; tomas el video que logró mejor retención en 3 segundos y le inyectas $150.000 CLP de Paid Media para multiplicar sus oyentes.',
      en: 'Test 6 Reels organically for free, identify the clip with the highest 3-second retention, and put $150 USD of Paid Media behind that proven winner.',
    },
  },
  {
    id: 'fan-funnel',
    shortLabel: { es: 'Embudo de Fans (Funnel)', en: 'Fan Funnel' },
    term: {
      es: 'Embudo de Conversión de Fans (Fan Funnel)',
      en: 'Music Fan Conversion Funnel',
    },
    category: 'marketing',
    chapters: [1, 2, 3, 7],
    definition: {
      es: 'Recorrido gradual por el que pasa un desconocido desde que te escucha 10 segundos por primera vez (Descubrimiento), guarda tus canciones y te sigue (Consideración), hasta comprar tickets, vinilos y recomendarte (Superfan).',
      en: 'The staged journey transforming a stranger from first 10-second exposure (Discovery), to saving songs and following (Consideration), to buying tickets and vinyl (Superfan).',
    },
    example: {
      es: 'Un oyente te descubre en un Reel (tope del embudo), guarda tu single en Spotify (medio del embudo), deja su correo por un acústico inédito y termina pagando $15.000 CLP por tu concierto (fondo del embudo).',
      en: 'A stranger sees your Reel (top of funnel), saves the track on Spotify (mid-funnel), joins your email list, and buys a $20 club ticket (bottom of funnel).',
    },
  },
  {
    id: 'smart-link',
    shortLabel: { es: 'Smart Link', en: 'Smart Link' },
    term: {
      es: 'Smart Link (Enlace Inteligente / Página Puente)',
      en: 'Smart Link (Bridge Landing Page)',
    },
    category: 'marketing',
    chapters: [1, 3, 6, 7],
    definition: {
      es: 'Micro-página rápida con la portada de tu canción y botones hacia Spotify, Apple Music y YouTube Music, que permite medir clics con tu Pixel de Meta y dirigir a cada usuario a su app favorita.',
      en: 'A fast micro-landing page displaying your cover art and buttons to Spotify, Apple Music, and YouTube, hosting your Meta Pixel to track real listener conversions.',
    },
    example: {
      es: 'En tu anuncio y biografía colocas un enlace limpio de Feature.fm o Hypeddit; quien usa iPhone elige Apple Music y quien usa Spotify entra directo a tu track.',
      en: 'Using a Feature.fm or Hypeddit Smart Link lets Apple Music and Spotify users choose their preferred app while firing clean Pixel events.',
    },
  },

  // =========================================================================
  // STREAMING & DISTRIBUCIÓN
  // =========================================================================
  {
    id: 'ifpi',
    shortLabel: { es: 'IFPI', en: 'IFPI' },
    term: {
      es: 'IFPI (Federación Internacional de la Industria Fonográfica)',
      en: 'IFPI (International Federation of the Phonographic Industry)',
    },
    category: 'streaming',
    chapters: [1, 4],
    definition: {
      es: 'Organización mundial que representa a la industria de la música grabada, publica el "Global Music Report" anual con las cifras oficiales del mercado y actúa como autoridad internacional del sistema de códigos ISRC.',
      en: 'The global trade body representing the recorded music industry worldwide, publishing the annual Global Music Report and serving as the international authority for the ISRC system.',
    },
    example: {
      es: 'Cuando armas la justificación de mercado para postular al Fondo de la Música o presentar tu proyecto a inversionistas, citas datos oficiales de IFPI sobre el crecimiento del streaming en Latinoamérica.',
      en: 'Citing IFPI Global Music Report statistics validates Latin American streaming growth inside cultural grant proposals or investor decks.',
    },
  },
  {
    id: 'dsp',
    shortLabel: { es: 'DSP', en: 'DSP' },
    term: {
      es: 'DSP (Digital Service Provider / Plataforma de Streaming)',
      en: 'DSP (Digital Service Provider)',
    },
    category: 'streaming',
    chapters: [1, 2, 4, 6],
    definition: {
      es: 'Tienda o plataforma digital de música donde el público escucha o descarga tu catálogo: Spotify, Apple Music, YouTube Music, Amazon Music, Deezer, Tidal, además de bibliotecas sociales como TikTok y Meta.',
      en: 'Consumer streaming platforms and digital music stores such as Spotify, Apple Music, YouTube Music, Amazon Music, Deezer, and Tidal.',
    },
    example: {
      es: 'Como artista independiente no subes tu WAV directamente a cada DSP uno por uno; lo entregas una sola vez a tu distribuidora digital y ella lo reparte a más de 150 DSPs.',
      en: 'Instead of uploading audio manually to dozens of platforms, your distributor delivers your release simultaneously across all major DSPs.',
    },
  },
  {
    id: 'aggregator',
    shortLabel: { es: 'Agregadora / Distribuidora', en: 'Digital Distributor / Aggregator' },
    term: {
      es: 'Agregadora / Distribuidora Digital',
      en: 'Digital Distributor / Aggregator',
    },
    category: 'streaming',
    chapters: [4, 5, 6],
    definition: {
      es: 'Empresa tecnológica o de servicios discográficos encargada de enviar tus audios WAV, portadas y metadatos (ISRC/UPC) a los DSPs, recaudar las regalías digitales del Máster y depositártelas.',
      en: 'Company that delivers your master audio, artwork, and metadata (ISRC/UPC) to DSPs, collects digital master royalties, and pays them out to your account.',
    },
    example: {
      es: 'Ejemplos de autoservicio: DistroKid, CD Baby, TuneCore. Ejemplos selectivos / Label Services con equipo humano: Symphonic Partner, The Orchard, Altafonte, ONErpm.',
      en: 'Self-serve examples: DistroKid, CD Baby, TuneCore. Selective Label Services examples: Symphonic Partner, The Orchard, Altafonte.',
    },
  },
  {
    id: 'isrc',
    shortLabel: { es: 'ISRC', en: 'ISRC' },
    term: {
      es: 'ISRC (International Standard Recording Code)',
      en: 'ISRC (International Standard Recording Code)',
    },
    category: 'streaming',
    chapters: [4, 5, 6],
    definition: {
      es: 'Código único e irrepetible de 12 caracteres (ej. CL-A1B-26-00001) que identifica a una grabación sonora específica (Máster) durante toda su vida comercial para rastrear sus streams y pagar regalías.',
      en: 'Unique 12-character alphanumeric fingerprint assigned permanently to a specific sound recording (Master) to track plays and route royalties globally.',
    },
    example: {
      es: 'Lanzas un single en mayo con su ISRC; cuando en octubre incluyes esa misma grabación dentro de tu álbum o cambias de distribuidora, pegas EXACTAMENTE el mismo ISRC para no perder sus 80.000 reproducciones.',
      en: 'When bundling a previously released single onto your album, reusing its exact original ISRC preserves all accumulated stream counts and playlist saves.',
    },
  },
  {
    id: 'upc',
    shortLabel: { es: 'UPC / EAN', en: 'UPC / EAN' },
    term: {
      es: 'UPC / EAN (Código de Barras del Producto Musical)',
      en: 'UPC / EAN (Release Product Barcode)',
    },
    category: 'streaming',
    chapters: [4, 6],
    definition: {
      es: 'Código numérico único de 12 o 13 dígitos que identifica al "empaque" o lanzamiento completo (ya sea un Single de 1 canción, un EP de 4 temas o un Álbum de 12 pistas), a diferencia del ISRC que va por cada canción individual.',
      en: '12- or 13-digit product barcode identifying the complete release package (Single, EP, or Album), whereas ISRCs identify individual tracks inside it.',
    },
    example: {
      es: 'Un álbum de 10 canciones tiene 1 solo código UPC para el disco entero y 10 códigos ISRC distintos (uno para cada track).',
      en: 'A 10-track album carries 1 release-level UPC barcode containing 10 individual track-level ISRCs.',
    },
  },
  {
    id: 'pre-save',
    shortLabel: { es: 'Pre-Save', en: 'Pre-Save' },
    term: {
      es: 'Pre-Save (Guardado Anticipado)',
      en: 'Pre-Save Campaign',
    },
    category: 'streaming',
    chapters: [6],
    definition: {
      es: 'Herramienta que permite a tus seguidores autorizar que tu próximo lanzamiento se agregue automáticamente a su biblioteca de Spotify o Apple Music en el minuto exacto en que se estrene.',
      en: 'Pre-release link allowing fans to auto-add an upcoming track to their Spotify or Apple Music library the moment it drops.',
    },
    example: {
      es: 'Ofreces a tus seguidores de Instagram escuchar un demo acústico secreto a cambio de hacer Pre-Save gratis en T-14, pero guardas tu presupuesto pagado de anuncios para cuando la canción ya haya salido.',
      en: 'Reward existing followers with an exclusive acoustic snippet for pre-saving organically at T-14, while holding paid ad spend until release Friday.',
    },
  },
  {
    id: 'editorial-pitch',
    shortLabel: { es: 'Pitch Editorial', en: 'Editorial Pitch' },
    term: {
      es: 'Pitch Editorial en Spotify for Artists',
      en: 'Spotify for Artists Editorial Pitch',
    },
    category: 'streaming',
    chapters: [6],
    definition: {
      es: 'Postulación oficial gratuita de una canción inédita dentro de Spotify for Artists (enviada con mínimo >7 días e idealmente 21 días de anticipación) para ser evaluada por curadores humanos e ingresar al Release Radar.',
      en: 'Official pre-release submission inside Spotify for Artists (submitted at least 7+ days and ideally 21 days early) for human editorial consideration and guaranteed Release Radar delivery.',
    },
    example: {
      es: 'Subes tu single en T-28; en T-21 entras a Spotify for Artists, etiquetas género/instrumentos y redactas 480 caracteres precisos sobre el sonido, productor y tu campaña de marketing.',
      en: 'Upload at T-28 and submit a concise 480-character pitch at T-21 detailing sonic lane, producer credits, and concrete marketing support.',
    },
  },
  {
    id: 'release-radar',
    shortLabel: { es: 'Release Radar', en: 'Release Radar' },
    term: {
      es: 'Release Radar (Radar de Novedades)',
      en: 'Release Radar',
    },
    category: 'streaming',
    chapters: [2, 6],
    definition: {
      es: 'Playlist personalizada algorítmica que Spotify actualiza cada viernes para cada usuario con los estrenos recientes de los artistas que sigue o escucha activamente.',
      en: 'Personalized algorithmic Spotify playlist refreshed every Friday delivering new releases from artists a user follows or actively streams.',
    },
    example: {
      es: 'Si tienes 3.000 seguidores reales en Spotify y envías tu Pitch al menos 7 días antes del viernes, tu nuevo single aparecerá automáticamente en el Release Radar de esos 3.000 fans desde el día 1.',
      en: 'With 3,000 real Spotify followers and a timely >7-day pitch, your track lands automatically in all 3,000 followers’ Release Radars on Day 1.',
    },
  },
  {
    id: 'discover-weekly',
    shortLabel: { es: 'Discover Weekly', en: 'Discover Weekly' },
    term: {
      es: 'Discover Weekly (Descubrimiento Semanal)',
      en: 'Discover Weekly',
    },
    category: 'streaming',
    chapters: [2, 6, 7],
    definition: {
      es: 'Playlist algorítmica personalizada que se actualiza todos los lunes presentando 30 canciones de artistas que el usuario aún no conoce pero que guardan alta similitud con su gusto musical.',
      en: 'Flagship Monday algorithmic playlist introducing listeners to 30 personalized tracks by artists they have not yet discovered based on collaborative filtering.',
    },
    example: {
      es: 'Tras lograr un Save Rate del 14% durante tus primeras 3 semanas con anuncios bien segmentados, el lunes de la semana 4 Spotify impulsa tu canción en el Discover Weekly de miles de oyentes nuevos.',
      en: 'Sustaining a 14% Save Rate across weeks 1–3 prompts Spotify’s engine to push your song into thousands of Discover Weekly playlists on Monday.',
    },
  },
  {
    id: 'save-rate',
    shortLabel: { es: 'Save Rate', en: 'Save Rate' },
    term: {
      es: 'Save Rate (Tasa de Guardado / Intención)',
      en: 'Save Rate (Saves-to-Listeners Ratio)',
    },
    category: 'streaming',
    chapters: [2, 6, 7, 9],
    definition: {
      es: 'Porcentaje de oyentes únicos que presionan el botón "+" (Guardar en biblioteca) o agregan tu canción a una playlist personal (`Guardados ÷ Oyentes × 100`). Es una de las señales favoritas del algoritmo.',
      en: 'Percentage of unique listeners who save your track to their library or add it to a personal playlist (`Saves ÷ Listeners × 100`).',
    },
    example: {
      es: 'Tu canción tuvo 2.000 oyentes esta semana y 240 la guardaron: tienes un Save Rate del 12% (excelente nivel por encima del 8%–10% recomendado).',
      en: '240 saves across 2,000 unique listeners yields a strong 12% Save Rate, signaling high listener affinity to recommendation engines.',
    },
  },
  {
    id: 'skip-rate',
    shortLabel: { es: 'Skip Rate', en: 'Skip Rate' },
    term: {
      es: 'Skip Rate (Tasa de Salto antes de 30 seg)',
      en: 'Skip Rate (Sub-30-Second Abandonment)',
    },
    category: 'streaming',
    chapters: [6],
    definition: {
      es: 'Porcentaje de usuarios que cambian o saltan tu canción antes de cumplir 30 segundos de reproducción. Un Skip Rate alto le indica al algoritmo que el tema no retiene y además no suma stream monetizable.',
      en: 'Percentage of plays skipped prior to the 30-second monetization mark; high skip rates throttle algorithmic reach and generate zero royalties.',
    },
    example: {
      es: 'Evitas poner 28 segundos de ruido de lluvia vacío al inicio del single y entras con la voz y el groove al segundo 4, reduciendo drásticamente tu Skip Rate.',
      en: 'Cutting a slow 28-second ambient intro so vocals enter at 0:04 sharply lowers Skip Rate and preserves stream counts.',
    },
  },
  {
    id: 'waterfall',
    shortLabel: { es: 'Waterfall Strategy', en: 'Waterfall Strategy' },
    term: {
      es: 'Estrategia Waterfall (Lanzamiento en Cascada)',
      en: 'Waterfall Release Strategy',
    },
    category: 'streaming',
    chapters: [4, 6, 9],
    definition: {
      es: 'Método de publicación continua donde cada nuevo single incluye como pistas siguientes los singles anteriores del mismo ciclo reutilizando exactamente sus mismos códigos ISRC, acumulando reproducciones en cadena.',
      en: 'Progressive release method bundling each new single alongside prior singles from the same era (reusing identical ISRCs) so Track 1 auto-plays into Tracks 2 and 3.',
    },
    example: {
      es: 'Al estrenar tu Single 3, configuras en la distribuidora un lanzamiento de 3 tracks (Track 1: Single 3 nuevo; Track 2: Single 2 con su ISRC; Track 3: Single 1 con su ISRC).',
      en: 'Dropping Single 3 as a 3-track bundle containing Singles 3, 2, and 1 multiplies Streams-per-Listener across your entire EP rollout.',
    },
  },

  // =========================================================================
  // DERECHOS & REGALÍAS
  // =========================================================================
  {
    id: 'master-rights',
    shortLabel: { es: 'Master / Fonográfico', en: 'Master Recording Right' },
    term: {
      es: 'Master / Derecho Fonográfico (Grabación Sonora)',
      en: 'Master Right / Sound Recording Copyright',
    },
    category: 'rights',
    chapters: [1, 4, 5, 9],
    definition: {
      es: 'Propiedad jurídica sobre el archivo de audio específico grabado (el fonograma). Pertenece originariamente al Productor Fonográfico (el artista independiente que financió su grabación, o el sello discográfico si lo financió bajo cesión).',
      en: 'Legal ownership of the specific recorded audio file (sound recording), held by the Phonographic Producer (the self-funded indie artist or record label).',
    },
    example: {
      es: 'Si pagaste de tu bolsillo el estudio, mezcla y masterización sin firmar con un sello, tú eres dueño del 100% del Máster y cobras sus regalías a través de tu distribuidora y derechos conexos.',
      en: 'Self-funding your studio production means you own 100% of the Master copyright and keep its distributor and sync master fees.',
    },
  },
  {
    id: 'publishing',
    shortLabel: { es: 'Publishing / Editorial', en: 'Publishing / Composition' },
    term: {
      es: 'Publishing / Derecho Editorial o Autoral (Obra Musical)',
      en: 'Music Publishing / Composition Copyright',
    },
    category: 'rights',
    chapters: [4, 5, 8, 9],
    definition: {
      es: 'Propiedad intelectual sobre la composición subyacente (la letra, melodía y armonía), independiente de quién la grabe. Pertenece a los autores/compositores y su eventual Editora Musical (Publisher).',
      en: 'Copyright covering the underlying song (lyrics, melody, chords) regardless of recording version, owned by the songwriters and any Music Publisher.',
    },
    example: {
      es: 'Si otro cantante hace un cover de tu canción, él es dueño de su nuevo Máster grabado, pero el 100% del Publishing (regalías autorales) sigue siendo tuyo como compositor.',
      en: 'When another band records a cover of your song, they own their new Master audio, while 100% of Publishing royalties flow to you as the songwriter.',
    },
  },
  {
    id: 'scd-pro',
    shortLabel: { es: 'SCD / Sociedad Gestión', en: 'SCD / PRO & CMO' },
    term: {
      es: 'SCD Chile / Sociedades de Gestión Colectiva (PRO / CMO)',
      en: 'SCD Chile / Collective Management Organizations (PRO / CMO)',
    },
    category: 'rights',
    chapters: [4, 5, 8, 9],
    definition: {
      es: 'Entidades sin fines de lucro autorizadas por ley (como SCD en Chile, bajo Ley 17.336, o ASCAP/BMI/SGAE en el mundo) para otorgar licencias, monitorear, recaudar y repartir regalías cuando la música suena en radio, TV, streaming, locales y conciertos.',
      en: 'Statutory collective societies (such as SCD in Chile, ASCAP/BMI in the US, PRS in the UK, SGAE in Spain) that license, collect, and distribute public performance and neighboring royalties.',
    },
    example: {
      es: 'Al afiliarte gratis a SCD y declarar tus boletines de obra y fonogramas, comienzas a cobrar cada vez que tu música suena en radios chilenas, TV, plataformas digitales y tus propios shows en vivo.',
      en: 'Registering your works and recordings with SCD unlocks domestic radio, TV, streaming composition, and live concert setlist payouts.',
    },
  },
  {
    id: 'iswc',
    shortLabel: { es: 'ISWC', en: 'ISWC' },
    term: {
      es: 'ISWC (International Standard Musical Work Code)',
      en: 'ISWC (International Standard Musical Work Code)',
    },
    category: 'rights',
    chapters: [4],
    definition: {
      es: 'Código único mundial (ej. T-123.456.789-0) asignado por sociedades de autores (como SCD / CISAC) que identifica a la Obra Musical (letra y música), mientras que el ISRC identifica a la grabación (Máster).',
      en: 'Unique global identifier (starting with "T-") assigned by CISAC/PROs to a Musical Composition, whereas an ISRC identifies a specific Master recording.',
    },
    example: {
      es: 'Una canción famosa que tiene versión de estudio, versión acústica y versión en vivo tendrá 3 códigos ISRC distintos (3 grabaciones), pero 1 solo código ISWC porque es la misma composición.',
      en: 'Studio, acoustic, and live recordings of the same song carry 3 separate ISRCs linked back to 1 single composition ISWC.',
    },
  },
  {
    id: 'ipi',
    shortLabel: { es: 'IPI / CAE', en: 'IPI Number' },
    term: {
      es: 'Número IPI (Identificador Internacional de Autor / Editora)',
      en: 'IPI Number (Interested Parties Information)',
    },
    category: 'rights',
    chapters: [4, 5, 9],
    definition: {
      es: 'Número único mundial de 9 a 11 dígitos asignado a cada compositor o editora al afiliarse a una sociedad como SCD, garantizando que tus regalías internacionales nunca se confundan con otro autor de igual nombre.',
      en: 'Unique 9-to-11 digit global identifier assigned to every PRO-affiliated songwriter or publisher to route royalties accurately worldwide.',
    },
    example: {
      es: 'Siempre anotas tu número IPI de SCD junto a tu RUT en cada Split Sheet y Cue Sheet audiovisual.',
      en: 'Always include your 9–11 digit IPI number alongside your legal name on every Split Sheet and TV Cue Sheet.',
    },
  },
  {
    id: 'mechanical-royalties',
    shortLabel: { es: 'Regalías Mecánicas', en: 'Mechanical Royalties' },
    term: {
      es: 'Regalías Mecánicas (Derecho de Reproducción Editorial)',
      en: 'Mechanical Royalties',
    },
    category: 'rights',
    chapters: [4, 9],
    definition: {
      es: 'Regalía del derecho de autor (Publishing) que se genera cada vez que una composición musical es reproducida física o digitalmente (por cada stream interactivo bajo demanda en Spotify/Apple, descarga digital o fabricación de vinilos/CDs).',
      en: 'Publishing royalty generated every time a composition is reproduced physically (vinyl/CD pressing) or digitally via interactive on-demand streaming and downloads.',
    },
    example: {
      es: 'Cada vez que alguien reproduce tu canción en Spotify en EE.UU. o Chile, además del pago al Máster se devenga una regalía mecánica para los compositores recaudada vía SCD / The MLC / Administradora Editorial.',
      en: 'Interactive Spotify streams generate mechanical publishing royalties collected for songwriters by CMOs, The MLC, or publishing administrators.',
    },
  },
  {
    id: 'performance-royalties',
    shortLabel: { es: 'Ejecución Pública', en: 'Public Performance Royalties' },
    term: {
      es: 'Regalías de Ejecución / Comunicación Pública',
      en: 'Public Performance Royalties',
    },
    category: 'rights',
    chapters: [4, 8, 9],
    definition: {
      es: 'Regalía pagada a los autores y compositores cuando su obra se difunde al público en radios, televisión, streaming, bares, centros comerciales, cines o conciertos en vivo.',
      en: 'Publishing royalties paid to songwriters and publishers whenever a song is broadcast on radio/TV, streamed publicly, played in venues, or performed live on stage.',
    },
    example: {
      es: 'Tocas 12 canciones propias en un teatro o festival y subes tu Planilla de Ejecución (Setlist) al portal de SCD: meses después recibes el pago de ejecución pública en vivo.',
      en: 'Filing your 12-song live concert setlist with SCD/ASCAP earns you songwriter public performance royalties from the promoter’s venue license.',
    },
  },
  {
    id: 'neighboring-rights',
    shortLabel: { es: 'Derechos Conexos', en: 'Neighboring Rights' },
    term: {
      es: 'Derechos Conexos (Intérpretes y Productor Fonográfico)',
      en: 'Neighboring Rights (Performers & Master Owners)',
    },
    category: 'rights',
    chapters: [4, 9],
    definition: {
      es: 'Derechos regulados en la Ley 17.336 que remuneran a los cantantes/músicos ejecutantes y al dueño del Máster cuando la grabación suena públicamente en radio, televisión, locales comerciales o radios digitales no interactivas.',
      en: 'Statutory rights compensating recording performers (vocalists/session players) and master owners when sound recordings are broadcast on radio, TV, or public spaces.',
    },
    example: {
      es: 'Incluso si tú no escribiste la letra de la canción pero grabaste la voz principal o el bajo en el máster, tienes derecho a cobrar Derechos Conexos de intérprete en SCD.',
      en: 'Even if you did not write the lyrics, singing lead vocals or playing bass on the master entitles you to performer Neighboring Rights.',
    },
  },
  {
    id: 'sync-licensing',
    shortLabel: { es: 'Sync Licensing', en: 'Sync Licensing' },
    term: {
      es: 'Sync Licensing (Licencia de Sincronización Audiovisual)',
      en: 'Sync Licensing (Audiovisual Synchronization)',
    },
    category: 'rights',
    chapters: [1, 5, 9],
    definition: {
      es: 'Contrato mediante el cual autorizas sincronizar tu canción con imágenes en movimiento (series de Netflix/Amazon, películas, anuncios publicitarios, tráilers o videojuegos) a cambio de un pago inicial ("Sync Fee") más regalías de emisión.',
      en: 'License granting permission to pair a musical work and master recording with visual media (TV series, films, commercials, video games) for an upfront Sync Fee plus backend royalties.',
    },
    example: {
      es: 'Una marca chilena licencia 30 segundos de tu canción indie para un comercial por $3.500.000 CLP (Sync Fee) dividiendo 50% al dueño del Máster y 50% a los compositores.',
      en: 'Clearing 30 seconds of your indie track for a regional commercial pays a $4,000 USD upfront Sync Fee split 50/50 between Master and Publishing.',
    },
  },
  {
    id: 'one-stop',
    shortLabel: { es: 'One-Stop', en: 'One-Stop Clearance' },
    term: {
      es: 'One-Stop (Ventanilla Única para Sincronización)',
      en: 'One-Stop Sync Clearance',
    },
    category: 'rights',
    chapters: [9],
    definition: {
      es: 'Condición ideal donde una sola persona o representante tiene autorización legal firmada para aprobar de inmediato el 100% del Máster y el 100% del Publishing de una canción sin depender de terceros.',
      en: 'Gold-standard sync status where a single contact holds legal authority to clear 100% of BOTH the Master and Publishing copyrights in one signature.',
    },
    example: {
      es: 'Un editor de serie necesita cerrar música un viernes a las 17:00 hrs; como eres artista independiente One-Stop con tu WAV Instrumental listo, firmas en 1 hora y ganas el contrato.',
      en: 'When a TV music supervisor needs an emergency Friday clearance, being 100% One-Stop with ready Instrumental WAVs wins the placement.',
    },
  },

  // =========================================================================
  // CONTRATOS & SELLOS
  // =========================================================================
  {
    id: 'split-sheet',
    shortLabel: { es: 'Split Sheet', en: 'Split Sheet' },
    term: {
      es: 'Split Sheet (Acuerdo de Reparto de Porcentajes)',
      en: 'Split Sheet Agreement',
    },
    category: 'contracts',
    chapters: [4, 5, 9],
    definition: {
      es: 'Documento legal firmado por todos los coautores, compositores y productores de una canción antes de lanzarla, dejando estipulado el porcentaje exacto de cada uno en Composición (100%) y en Máster (100%).',
      en: 'Written agreement signed prior to release by all songwriters and producers establishing exact ownership percentages adding up to 100% Publishing and 100% Master.',
    },
    example: {
      es: 'Al terminar la sesión en el home studio, tú y tu productor firman el Split Sheet PDF de Rumie Lab acordando 70%/30% en autoría y 80%/20% en máster, evitando pleitos futuros.',
      en: 'Signing a Split Sheet immediately after finishing a track locks in a 70/30 songwriting split and prevents future royalty freezes.',
    },
  },
  {
    id: 'recoupment',
    shortLabel: { es: 'Recoupment', en: 'Recoupment' },
    term: {
      es: 'Recoupment / Adelanto Recuperable',
      en: 'Recoupment / Recoupable Advance',
    },
    category: 'contracts',
    chapters: [5],
    definition: {
      es: 'Mecanismo financiero de los contratos con sellos donde el dinero entregado como Adelanto (más gastos recuperables de estudio/videos/marketing) funciona como deuda que el sello se cobra reteniendo el porcentaje de regalías del artista hasta saldarla.',
      en: 'Contract mechanism whereby label advances and recoupable costs are paid back exclusively out of the artist’s minority royalty share before any net cash royalties are paid.',
    },
    example: {
      es: 'Recibes $4.000.000 CLP de adelanto con 20% de regalía: el máster debe facturar $20.000.000 CLP brutos (~6,6 millones de streams) para que tu 20% alcance $4.000.000 y salgas de deuda ("Recouped").',
      en: 'A $4,000 USD advance at a 20% royalty rate requires $20,000 USD in gross master receipts (~6.5M streams) before your account recoups and pays new checks.',
    },
  },
  {
    id: 'traditional-deal',
    shortLabel: { es: 'Contrato Tradicional', en: 'Traditional Royalty Deal' },
    term: {
      es: 'Contrato Discográfico Tradicional (Royalty Deal)',
      en: 'Traditional Record Label Deal',
    },
    category: 'contracts',
    chapters: [1, 5],
    definition: {
      es: 'Acuerdo clásico donde el sello financia grabación y promoción pero exige quedarse con la propiedad del Máster (usualmente a perpetuidad) pagando al artista entre un 15% y un 22% de regalías tras recuperar costos.',
      en: 'Classic recording agreement where the label funds production/marketing in exchange for Master copyright ownership, paying the artist a 15%–22% royalty after recoupment.',
    },
    example: {
      es: 'El sello invierte en tu álbum pero conserva el 80% del fonograma para siempre, sin tocar tus ingresos de conciertos en vivo ni poleras.',
      en: 'The label owns the album masters long-term and keeps 80% of streaming receipts, without taking a cut of live touring.',
    },
  },
  {
    id: 'deal-360',
    shortLabel: { es: 'Contrato 360°', en: '360° Multiple-Rights Deal' },
    term: {
      es: 'Contrato 360° (Acuerdo de Múltiples Derechos)',
      en: '360° Deal (Multiple-Rights Contract)',
    },
    category: 'contracts',
    chapters: [5],
    definition: {
      es: 'Contrato donde la compañía no solo toma el porcentaje mayoritario del Máster grabado, sino además una comisión (10% al 25%) de todas las demás fuentes de ingreso del artista: shows en vivo, merchandising, marcas y/o editorial.',
      en: 'Broad deal where the label takes both master ownership AND a 10%–25% cut of ancillary artist income streams including live touring, merchandise, brand deals, and publishing.',
    },
    example: {
      es: 'Si tocas en un festival por $3.000.000 CLP bajo un contrato 360° con 20% en vivo, debes transferir $600.000 CLP al sello aunque ellos no hayan cerrado esa fecha.',
      en: 'Under a 360° deal with a 20% live cut, earning $3,000 USD at a festival obligates paying $600 USD to the label.',
    },
  },
  {
    id: 'licensing-deal',
    shortLabel: { es: 'Licencia Temporal', en: 'Fixed-Term License Deal' },
    term: {
      es: 'Acuerdo de Licencia Temporal (Licensing Deal)',
      en: 'Fixed-Term Master License Agreement',
    },
    category: 'contracts',
    chapters: [1, 5],
    definition: {
      es: 'Contrato equilibrado donde el artista sigue siendo dueño del Máster y solo se lo "arrienda" exclusivamente a un sello por un plazo fijo (ej. 5 a 10 años, a menudo 50/50 de utilidad neta), recuperando el 100% al vencer el plazo.',
      en: 'Artist-friendly deal leasing exclusive exploitation of the Master to a label for a limited period (e.g., 5–10 years, often 50/50 net profit) before 100% rights revert to the artist.',
    },
    example: {
      es: 'Licencias tu disco por 7 años a un sello indie para aprovechar su prensa y distribución; en el año 8 el catálogo vuelve íntegro a tus manos para toda tu vida.',
      en: 'Licensing an album for 7 years leverages a label’s marketing muscle while guaranteeing full master ownership returns to you in Year 8.',
    },
  },
  {
    id: 'distribution-deal',
    shortLabel: { es: 'Acuerdo Distribución', en: 'Distribution / Label Services' },
    term: {
      es: 'Acuerdo de Distribución / Label Services',
      en: 'Distribution / Label Services Agreement',
    },
    category: 'contracts',
    chapters: [4, 5],
    definition: {
      es: 'Contrato donde el artista conserva el 100% de la propiedad de sus másters y control creativo, cediendo únicamente un porcentaje menor (ej. 15% a 20%) o tarifa anual por subir el catálogo y apoyar el pitching.',
      en: 'Agreement where the artist keeps 100% master ownership and creative control, paying only a modest 15%–20% commission (or flat fee) for distribution and DSP pitching.',
    },
    example: {
      es: 'Firmas distribución al 85% artista / 15% distribuidora por 2 años sin ceder propiedad alguna de tus grabaciones.',
      en: 'Signing an 85/15 distribution deal retains 100% copyright ownership with short termination flexibility.',
    },
  },
  {
    id: 'option-periods',
    shortLabel: { es: 'Option Periods', en: 'Option Periods' },
    term: {
      es: 'Option Periods (Opciones Unilaterales de Discos Futuros)',
      en: 'Option Periods (Unilateral Album Options)',
    },
    category: 'contracts',
    chapters: [5],
    definition: {
      es: 'Cláusula que otorga al sello el derecho unilateral de decidir si te exige grabar un 2°, 3° o 4° álbum bajo el mismo contrato, mientras el artista no puede irse libremente aunque reciba una oferta mejor.',
      en: 'Contract clause granting the label the one-sided right to lock the artist in for subsequent albums (Options 2, 3, 4), while allowing the label to drop the artist at any cycle.',
    },
    example: {
      es: 'Tu abogado limita el contrato a "1 EP firme + máximo 1 Opción" exigiendo que si el sello ejerce la opción deba duplicar el adelanto garantizado.',
      en: 'Cap contracts at 1 firm project plus at most 1–2 Options tied to mandatory minimum advance increases.',
    },
  },
  {
    id: 'sunset-clause',
    shortLabel: { es: 'Sunset Clause', en: 'Sunset Clause' },
    term: {
      es: 'Sunset Clause (Cláusula de Ocaso en Management)',
      en: 'Sunset Clause (Post-Term Commission Phase-Out)',
    },
    category: 'contracts',
    chapters: [5, 8],
    definition: {
      es: 'Cláusula indispensable en contratos de Management que reduce gradualmente a cero la comisión del mánager durante un período limitado después de terminar la relación laboral (ej. 10% año 1, 5% año 2, 0% año 3) sobre los negocios cerrados durante su gestión.',
      en: 'Essential management contract clause gradually phasing out a former manager’s post-termination commission down to 0% over a set timeline (e.g., 10% Yr 1, 5% Yr 2, 0% Yr 3).',
    },
    example: {
      es: 'Sin una Sunset Clause, un ex mánager podría exigirte el 20% de las regalías de tu primer disco durante los próximos 40 años aunque ya no trabaje contigo.',
      en: 'Inserting a 2-year Sunset Clause prevents an ex-manager from collecting 20% on albums created during their tenure forever.',
    },
  },
  {
    id: 'cross-collateralization',
    shortLabel: { es: 'Cross-Collateralization', en: 'Cross-Collateralization' },
    term: {
      es: 'Cross-Collateralization (Colateralización Cruzada)',
      en: 'Cross-Collateralization',
    },
    category: 'contracts',
    chapters: [5],
    definition: {
      es: 'Cláusula peligrosa que permite a una compañía cubrir la deuda no recuperada de un disco o contrato usando las ganancias de otro disco exitoso o incluso tus regalías de compositor (Publishing).',
      en: 'High-risk clause allowing a label/publisher group to use profits from a hit album—or songwriting royalties—to pay off unrecouped debt from a separate project.',
    },
    example: {
      es: 'Exiges por escrito prohibir cualquier colateralización cruzada entre tu contrato fonográfico y tus derechos editoriales de autor.',
      en: 'Never permit master recording deficits to cross-collateralize against music publishing royalties.',
    },
  },

  // =========================================================================
  // PRENSA & EN VIVO
  // =========================================================================
  {
    id: 'epk',
    shortLabel: { es: 'EPK', en: 'EPK' },
    term: {
      es: 'EPK (Electronic Press Kit / Carpeta de Prensa Digital)',
      en: 'EPK (Electronic Press Kit)',
    },
    category: 'live',
    chapters: [1, 6, 8, 9],
    definition: {
      es: 'Portafolio ejecutivo digital liviano (página web o PDF interactivo) que reúne biografía oficial, fotos de prensa en alta calidad, enlaces directos de escucha, videos reales en vivo, logros, citas de medios, rider y contacto de booking.',
      en: 'Professional digital press & booking dossier combining artist bios, hi-res press photos, 1-click streaming links, live performance videos, traction stats, press quotes, and booking contact.',
    },
    example: {
      es: 'Cuando postulas a tocar en Festival REC, Fauna o feria Fluvial, envías tu enlace limpio de EPK en vez de adjuntar 12 archivos pesados sueltos.',
      en: 'Sending a sleek 1-click EPK link to festival talent buyers replaces clunky, spam-flagged file attachments.',
    },
  },
  {
    id: 'one-sheet',
    shortLabel: { es: 'One-Sheet', en: 'One-Sheet' },
    term: {
      es: 'One-Sheet (Ficha Ejecutiva de 1 Página)',
      en: 'One-Sheet (Single-Page Release Summary)',
    },
    category: 'live',
    chapters: [6, 8],
    definition: {
      es: 'Resumen ultra-ejecutivo de una sola carilla enfocado en un lanzamiento específico (portada, fecha, ISRC, puntos clave de marketing, referentes sonoros, bio de 60 palabras y links) pensado para distribuidores, radios y supervisores.',
      en: 'Ultra-concise single-page overview of a specific release highlighting artwork, release date, sonic comps, key bullet points, marketing spend, and direct links.',
    },
    example: {
      es: 'Adjuntas un One-Sheet de 1 página a los programadores radiales el martes previo al estreno para que capten todo el lanzamiento en 20 segundos.',
      en: 'A crisp One-Sheet lets busy radio directors and sync supervisors digest your new release in under 20 seconds.',
    },
  },
  {
    id: 'press-release',
    shortLabel: { es: 'Press Release', en: 'Press Release' },
    term: {
      es: 'Press Release (Comunicado de Prensa & Embargo)',
      en: 'Press Release & Media Embargo',
    },
    category: 'live',
    chapters: [6, 8],
    definition: {
      es: 'Nota periodística redactada en tercera persona con titular atractivo, contexto cultural, cita textual del artista y créditos, que se envía a medios (a menudo 10–14 días antes "bajo embargo") para facilitar artículos y reseñas.',
      en: 'Third-person journalistic announcement featuring a compelling story angle, artist quote, and streaming link—often sent 10–14 days early under embargo so press hits on release day.',
    },
    example: {
      es: 'Envías el comunicado en texto editable junto con link privado de escucha en T-10 a editores indie, logrando 4 notas publicadas el mismo viernes de estreno.',
      en: 'Pitching a well-angled embargoed Press Release at T-10 secures coordinated release-day reviews.',
    },
  },
  {
    id: 'booking',
    shortLabel: { es: 'Booking & Borderaux', en: 'Booking & Door Split' },
    term: {
      es: 'Booking Musical (Borderaux vs. Cachet Garantizado)',
      en: 'Live Booking (Door Split / Borderaux vs. Flat Guarantee)',
    },
    category: 'live',
    chapters: [8, 9],
    definition: {
      es: 'Gestión comercial de venta y negociación de conciertos y giras. Opera principalmente por Borderaux (reparto porcentual 70/30 u 80/20 de entradas vendidas) o por Cachet Garantizado (monto fijo asegurado por contrato).',
      en: 'Commercial negotiation and routing of live concerts, structured via Door Splits (Borderaux: 70/30 or 80/20 of net box office) or Flat Guarantees (fixed contracted fee).',
    },
    example: {
      es: 'Tu agente de booking cierra un festival municipal por Cachet Garantizado de $1.800.000 CLP (50% al firmar + 50% antes de tocar) y una sala en Santiago a Borderaux 80/20.',
      en: 'Combining guaranteed festival fees with high-upside 80/20 headline club splits balances tour risk and profit.',
    },
  },
  {
    id: 'management',
    shortLabel: { es: 'Management', en: 'Artist Management' },
    term: {
      es: 'Management Artístico (Representación Ejecutiva)',
      en: 'Artist Management',
    },
    category: 'live',
    chapters: [5, 8, 9],
    definition: {
      es: 'Socio estratégico ("CEO operativo" junto al artista) que coordina el plan anual, supervisa lanzamientos, negocia contratos con sellos/marcas/agencias y alinea prensa, booking y finanzas, cobrando habitualmente entre 15% y 20% de comisión neta.',
      en: 'Strategic career partner coordinating long-term planning, label/brand negotiations, release teams, and financial oversight—typically earning a 15%–20% commission on net income.',
    },
    example: {
      es: 'En la etapa inicial el artista se autogestiona con herramientas profesionales; al escalar facturación incorpora un mánager con metas claras y Sunset Clause.',
      en: 'Self-manage efficiently early on, bringing aboard a dedicated manager once active revenue and deal flow justify a 15%–20% partnership.',
    },
  },
  {
    id: 'technical-rider',
    shortLabel: { es: 'Rider Técnico', en: 'Technical Rider' },
    term: {
      es: 'Rider Técnico (Input List + Stage Plot)',
      en: 'Technical Rider (Input List + Stage Plot)',
    },
    category: 'live',
    chapters: [8],
    definition: {
      es: 'Documento técnico que detalla exactamente qué equipos de sonido, micrófonos, cajas directas (Input List), monitoreo y ubicación física en el escenario (Stage Plot) requiere tu proyecto para sonar impecable en vivo.',
      en: 'Production specification document detailing channel-by-channel mics/DIs (Input List), monitor mixes, power drops, and visual stage layout (Stage Plot).',
    },
    example: {
      es: 'Envías tu Rider Técnico actualizado 2 semanas antes del festival; al llegar a prueba de sonido todos tus canales ya están conectados y pruebas en 20 minutos.',
      en: 'Advancing an accurate Technical Rider two weeks ahead cuts soundcheck stress in half.',
    },
  },

  // =========================================================================
  // ADDITIONAL ESSENTIAL MUSIC BUSINESS TERMS (COMPLETING 43+ TERMS)
  // =========================================================================
  {
    id: 'pro-rata',
    shortLabel: { es: 'Modelo Pro-Rata', en: 'Pro-Rata Streamshare' },
    term: {
      es: 'Modelo Pro-Rata (Streamshare en Plataformas)',
      en: 'Pro-Rata Royalty Pool (Streamshare)',
    },
    category: 'streaming',
    chapters: [2, 4],
    definition: {
      es: 'Sistema mediante el cual Spotify y Apple Music reparten el dinero recaudado en cada país dividiendo la bolsa neta mensual según el porcentaje de streams que logró cada catálogo sobre el total nacional.',
      en: 'Revenue distribution model pooling all subscription/ad money in a territory and dividing it proportionally by share of total streams.',
    },
    example: {
      es: 'Por el modelo Pro-Rata, 1.000 streams de suscriptores Premium en España o EE.UU. pagan hasta 3 veces más que 1.000 streams gratuitos con anuncios.',
      en: 'Under Pro-Rata accounting, Premium streams in Tier 1 markets yield higher payouts than ad-supported plays.',
    },
  },
  {
    id: 'canvas',
    shortLabel: { es: 'Spotify Canvas', en: 'Spotify Canvas' },
    term: {
      es: 'Spotify Canvas (Loop Vertical de 3–8 Segundos)',
      en: 'Spotify Canvas',
    },
    category: 'streaming',
    chapters: [1, 6],
    definition: {
      es: 'Video vertical silencioso en bucle (formato 9:16, de 3 a 8 segundos) que reemplaza la portada estática mientras el oyente reproduce tu canción en la app móvil de Spotify.',
      en: 'Looping 3-to-8-second vertical 9:16 visual playing full-screen behind a track inside Spotify’s mobile player.',
    },
    example: {
      es: 'Subes un Canvas cinematográfico 35mm en Spotify for Artists; cuando tus fans comparten la canción en Instagram Stories, ese video aparece de fondo con link clicable.',
      en: 'Adding a cohesive Canvas lifts listener retention and automatically populates animated backgrounds on Instagram Story shares.',
    },
  },
  {
    id: 'cue-sheet',
    shortLabel: { es: 'Cue Sheet', en: 'Cue Sheet' },
    term: {
      es: 'Cue Sheet (Planilla Musical Audiovisual)',
      en: 'Cue Sheet (Audiovisual Music Log)',
    },
    category: 'rights',
    chapters: [9],
    definition: {
      es: 'Documento oficial que toda productora de cine o TV entrega a las sociedades de gestión (SCD/PROs) detallando cada canción usada en un capítulo o película, cuántos segundos duró y quiénes son sus compositores (IPI).',
      en: 'Official log filed by film/TV producers with PROs listing exact songs, durations, usage type, and songwriter IPI splits for broadcast royalty payouts.',
    },
    example: {
      es: 'Al licenciar tu tema para una serie, pides copia del Cue Sheet para confirmar que tu nombre e IPI de SCD estén bien escritos y cobrar regalías cada vez que se emita.',
      en: 'Always request a copy of the production’s filed Cue Sheet so backend broadcast royalties route properly to your PRO.',
    },
  },
  {
    id: 'd2f',
    shortLabel: { es: 'D2F (Direct-to-Fan)', en: 'D2F (Direct-to-Fan)' },
    term: {
      es: 'D2F (Direct-to-Fan / Venta Directa al Fan)',
      en: 'D2F (Direct-to-Fan Commerce)',
    },
    category: 'marketing',
    chapters: [1, 2, 9],
    definition: {
      es: 'Modelo comercial donde el artista vende productos físicos, digitales o experiencias (vinilos firmados, poleras, preventas, membresías) directamente a su comunidad sin intermediarios que retengan la mayoría del margen.',
      en: 'Business model selling vinyl, apparel, tickets, and digital bundles directly to fans, retaining 60%–85% profit margins and customer data.',
    },
    example: {
      es: 'Vender 30 vinilos edición numerada directo a tus superfans a $28.000 CLP genera $840.000 CLP inmediatos: lo mismo que requeriría ~280.000 streams en Spotify.',
      en: 'Selling 30 limited-edition vinyls direct-to-fan generates immediate cash equivalent to roughly 280,000 streams.',
    },
  },
  {
    id: 'arpu',
    shortLabel: { es: 'ARPU', en: 'ARPU' },
    term: {
      es: 'ARPU (Ingreso Promedio Anual por Oyente / Fan)',
      en: 'ARPU (Average Revenue Per User / Fan)',
    },
    category: 'marketing',
    chapters: [2, 9],
    definition: {
      es: 'Dinero promedio que aporta cada integrante de tu audiencia al año sumando streaming, entradas y merchandising (`Ingresos Totales Anuales ÷ Fans Activos`).',
      en: 'Average annual revenue generated per fan across streaming, live tickets, and merch (`Annual Artist Revenue ÷ Active Fanbase`).',
    },
    example: {
      es: 'Elevar el ARPU de tus 1.000 seguidores más fieles ofreciendo un show anual imperdible + polera edición limitada transforma la estabilidad financiera de tu banda.',
      en: 'Offering quality merch bundles alongside club shows lifts Superfan ARPU from cents to $65+ USD per year.',
    },
  },
  {
    id: 'content-id',
    shortLabel: { es: 'Content ID', en: 'Content ID' },
    term: {
      es: 'Content ID (Huella Digital de Monetización en YouTube)',
      en: 'YouTube Content ID & Social Audio Fingerprinting',
    },
    category: 'rights',
    chapters: [4, 5],
    definition: {
      es: 'Sistema automatizado de huella acústica de YouTube (y Meta/TikTok) que detecta cualquier video subido por terceros que utilice tu grabación original y recauda para ti los ingresos publicitarios de esos videos.',
      en: 'Automated audio-fingerprinting system on YouTube (and Meta/TikTok) that detects third-party videos using your owned master and claims ad revenue on your behalf.',
    },
    example: {
      es: 'Solo debes activar Content ID si tu canción es 100% original o tienes licencia exclusiva; jamás lo actives si compraste un "Beat Lease" no exclusivo en internet.',
      en: 'Enable Content ID strictly on 100% original or exclusively owned masters—never on non-exclusive leased beats.',
    },
  },
];

export function getTermsForChapter(chapterId: number): GlossaryTerm[] {
  return GLOSSARY_TERMS.filter((t) => t.chapters.includes(chapterId));
}
