import { ChapterData } from '../types';

export const CHAPTERS_LEVEL_3: ChapterData[] = [
  {
    id: 7,
    level: 3,
    levelLabel: {
      es: 'NIVEL III • ADS, PRENSA Y CARRERA',
      en: 'LEVEL III • ADS, PRESS & CAREER',
    },
    shortTitle: {
      es: 'Publicidad Digital Meta Ads y Métricas',
      en: 'Meta Ads Digital Advertising & Metrics',
    },
    title: {
      es: 'Arquitectura de Campañas Meta Ads para Música y Matemática de Conversión',
      en: 'Meta Ads Campaign Architecture for Music & Conversion Economics',
    },
    subtitle: {
      es: 'Por qué el botón "Promocionar" quema tu dinero y cómo configurar embudos con Píxel, API de Conversiones y Smart Links.',
      en: 'Why the "Boost Post" button burns budget and how to build Pixel + CAPI Smart Link conversion funnels.',
    },
    labTitle: {
      es: 'Simulador de Campañas Meta Ads',
      en: 'Meta Ads Campaign Simulator',
    },
    labDescription: {
      es: 'Proyecta en vivo Impresiones, Clics, CPC y Oyentes Reales en CLP según tu CPM, CTR y tasa de conversión.',
      en: 'Simulate live Impressions, Clicks, CPC, and Converted Listeners in CLP based on CPM, CTR, and landing conversion.',
    },
    sections: [
      {
        id: '7-1',
        heading: {
          es: '1. Botón "Promocionar" / Tráfico vs. Campañas de Conversión con Píxel en Meta Ads Manager',
          en: '1. "Boost Post" / Link Clicks vs. Pixel-Tracked Conversion Campaigns in Ads Manager',
        },
        paragraphs: {
          es: [
            'El error más caro que cometen los músicos independientes al invertir en publicidad es presionar el botón azul "Promocionar publicación" ("Boost Post") desde el celular o elegir el objetivo "Tráfico / Clics en el enlace" enviando gente directo a una URL abierta de Spotify. Cuando optimizas por "Clics", el algoritmo de Meta busca a los usuarios más baratos que hacen clic por accidente (incluyendo granjas de bots), quienes rebotan al segundo sin reproducir jamás tu canción.',
            'La metodología profesional estándar de la industria exige crear campañas desde **Meta Ads Manager** con objetivo **Ventas o Interacción (Optimizado por Conversiones Web)** hacia una página puente ultrarrápida (**Smart Link** como Feature.fm, Hypeddit, ToneDen o Submithub Links) que tenga instalado tu **Meta Pixel + API de Conversiones (CAPI)**. De ese modo, el evento de conversión ("ViewContent" personalizado o "Lead/ClickDSP") solo se dispara cuando una persona real entra a la página y presiona deliberadamente el botón "Escuchar en Spotify", entrenando a Meta para encontrar oyentes verdaderos.',
          ],
          en: [
            'The single most expensive mistake independent musicians make with paid media is tapping Instagram’s mobile "Boost Post" button or selecting a "Traffic / Link Clicks" objective pointing directly to a raw Spotify URL. Optimizing for raw clicks instructs Meta’s algorithm to find cheap accidental clickers and bots who bounce immediately without ever streaming a note.',
            'Industry-standard music growth requires building campaigns inside **Meta Ads Manager** using a **Sales or Engagement (Website Conversion)** objective routed through a fast bridge landing page (**Smart Link** such as Feature.fm, Hypeddit, or ToneDen) instrumented with your **Meta Pixel + Conversions API (CAPI)**. The conversion event fires ONLY when a human lands on the bridge page and intentionally taps "Listen on Spotify"—training Meta’s machine learning to hunt genuine active listeners.',
          ],
        },
        table: {
          caption: {
            es: 'Comparativa Técnica: Campaña Amateur de Tráfico vs. Embudo Profesional de Conversión',
            en: 'Technical Comparison: Amateur Traffic Ad vs. Professional Conversion Funnel',
          },
          headers: {
            es: ['Parámetro', 'Botón Promocionar / Objetivo Tráfico', 'Ads Manager + Conversión Smart Link'],
            en: ['Parameter', 'Boost Post / Traffic Objective', 'Ads Manager + Smart Link Conversion'],
          },
          rows: {
            es: [
              ['Señal que optimiza Meta', 'Cualquier toque accidental en pantalla', 'Usuarios que hacen clic real hacia Spotify/Apple'],
              ['Tasa de pérdida / rebote', '80% – 95% se pierde antes de abrir la app', '45% – 65% convierte efectivamente hacia el DSP'],
              ['Filtrado de bots', 'Nulo (alto desperdicio presupuestario)', 'Alto (doble clic intencional filtra tráfico basura)'],
              ['impacto en Save Rate Spotify', 'Bajo o nulo', 'Muy alto (genera 2,2+ streams/oyente y guardados)'],
            ],
            en: [
              ['Optimization Signal', 'Any accidental screen tap', 'Verified secondary button click to DSP'],
              ['Drop-off / Bounce Rate', '80% – 95% lost before app opens', '45% – 65% successfully land in DSP'],
              ['Bot Protection', 'Zero (heavy budget waste)', 'High (two-step human intent filters bots)'],
              ['Spotify Save Rate Impact', 'Negligible', 'Strong (drives 2.2+ streams/listener & saves)'],
            ],
          },
        },
      },
      {
        id: '7-2',
        heading: {
          es: '2. Las Cuatro Fórmulas Matemáticas que Gobiernan Tu Presupuesto (CPM, CTR, CPC y CPA)',
          en: '2. The Four Core Formulas Governing Your Ad Spend (CPM, CTR, CPC & CPA)',
        },
        paragraphs: {
          es: [
            'No necesitas adivinar si una campaña va bien o mal; toda inversión en Meta Ads obedece a cuatro relaciones exactas que debes dominar en pesos chilenos (CLP) y dólares (USD):',
            '1) **Impresiones** = `(Presupuesto ÷ CPM) × 1.000`, donde el **CPM** (Costo por Mil Impresiones) mide cuánto te cobra Meta por mostrar tu anuncio 1.000 veces (en mercados Tier 1/2 para música suele oscilar entre $1.800 y $4.800 CLP / USD $1.90 – $5.00). 2) **Clics Salientes** = `Impresiones × (CTR ÷ 100)`, donde el **CTR** (Click-Through Rate) mide qué porcentaje de quienes ven tu video hacen clic (meta saludable: > 1,8% – 3,0%). 3) **CPC (Costo por Clic)** = `Presupuesto ÷ Clics`. Y 4) **Conversiones / CPA (Costo por Conversión en Smart Link)** = `Clics × (% Conversión Landing)` y `Presupuesto ÷ Conversiones`.',
          ],
          en: [
            'You never need to guess whether an ad campaign is healthy; paid music acquisition follows four deterministic formulas across CLP and USD:',
            '1) **Impressions** = `(Budget ÷ CPM) × 1,000`, where **CPM** (Cost Per Mille) is the price to show your ad 1,000 times (typically $1.90–$5.00 USD / $1,800–$4,800 CLP across blended Tier 1/2 music audiences). 2) **Outbound Clicks** = `Impressions × (CTR ÷ 100)`, where **CTR** measures the percentage of viewers who click (healthy target: > 1.8%–3.0%). 3) **CPC (Cost Per Click)** = `Budget ÷ Clicks`. And 4) **Conversions / CPA (Cost Per Smart Link Conversion)** = `Clicks × (Landing Conversion %)` and `Budget ÷ Conversions`.',
          ],
        },
        financialBox: {
          title: {
            es: 'Benchmarks Reales de Costo por Conversión (CPA) en Chile y Latinoamérica (2026)',
            en: 'Real Cost-Per-Conversion (CPA) Benchmarks Across LatAm & Tier 1/2 (2026)',
          },
          content: {
            es: 'En campañas bien segmentadas combinando países Tier 1/2 (Chile, México, Colombia, Argentina, España, EE.UU. Hispano), un Costo por Conversión excelente en Smart Link se ubica entre $90 y $190 CLP (USD $0.09 – $0.20), aceptable entre $191 y $320 CLP (USD $0.20 – $0.33), y crítico/caro sobre $380 CLP (USD $0.40+), lo que indica que debes reemplazar el video creativo antes de meter más dinero.',
            en: 'In well-targeted campaigns blending Tier 1/2 territories (Chile, Mexico, Colombia, Spain, US Latin), an excellent Smart Link Cost Per Conversion sits between $0.09 and $0.20 USD ($90–$190 CLP), acceptable between $0.20 and $0.33 USD ($191–$320 CLP), and inefficient above $0.40+ USD ($380+ CLP)—signaling that creative hooks must be refreshed before scaling spend.',
          },
        },
      },
      {
        id: '7-3',
        heading: {
          es: '3. Segmentación Inteligente de Países, Ubicaciones ("Placements") e Intereses',
          en: '3. Smart Territory Grouping, Placements, and Interest Stacking',
        },
        paragraphs: {
          es: [
            'En cuanto a ubicaciones ("Placements"), desactiva Audience Network (apps externas de juegos llenas de clics accidentales) y concentra el presupuesto donde la gente escucha con el sonido encendido: **Instagram Reels, Instagram Stories, Instagram Feed y Facebook Reels**. En países, evita mezclar en el mismo conjunto de anuncios EE.UU. con países de CPM ultra-bajo sin filtro, porque el algoritmo gastará el 98% del dinero en el país más barato; separa conjuntos por niveles económicos o agrupa mercados hispanos compatibles con alto uso de Spotify (Chile, México, España, Colombia, Perú, Argentina).',
            'En intereses, apila el filtro obligatorio de **Interés: Spotify** acotado ("Narrow Further / Y también debe coincidir con") por intereses de tu género o artistas referentes similares disponibles en Meta (ej. Indie pop, Synth-pop, Tame Impala, Gustavo Cerati, etc.).',
          ],
          en: [
            'Regarding ad placements, always uncheck Audience Network (third-party mobile game banners notorious for accidental taps) and concentrate spend on sound-on vertical surfaces: **Instagram Reels, Instagram Stories, Instagram Feed, and Facebook Reels**. When grouping countries, avoid mixing ultra-cheap CPM territories with high-CPM Tier 1 countries inside a single ad set without controls, or Meta will dump 98% of spend into the cheapest country; cluster compatible high-Spotify-adoption markets (e.g., Chile, Mexico, Colombia, Argentina, Spain).',
            'Structure audience targeting by intersecting ("Narrow Further / Must Also Match") **Spotify** as a platform interest with your sonic lane’s genre and comparable artist interests.',
          ],
        },
      },
      {
        id: '7-4',
        heading: {
          es: '4. El Creativo Es el 80% del Éxito: Test A/B de Anuncios y Regla de Escalamiento',
          en: '4. Creative Drives 80% of ROI: Split-Testing Video Hooks & Budget Scaling',
        },
        paragraphs: {
          es: [
            'Ninguna configuración técnica en Ads Manager salva una mala canción o un video aburrido. Carga siempre entre **3 y 4 anuncios distintos** dentro de tu conjunto de anuncios: por ejemplo, Video A cantando frente a cámara la parte más potente del coro con letra subtitulada, Video B caminando de noche con estética cinematográfica en el estribillo, y Video C tocando el riff principal en estudio.',
            'Inicia con un presupuesto controlado de prueba (ej. $5.000 a $8.000 CLP diarios / USD $5–$8 durante 4 a 5 días) sin tocar la campaña durante las primeras 72 horas de aprendizaje. Meta asignará naturalmente el presupuesto al video ganador con mejor CTR y menor CPA. Recién cuando identifiques un ganador con CPA bajo $200 CLP y veas subir la tasa de guardado en Spotify for Artists, escala el presupuesto gradualmente (+20% a +30% cada 48 horas) para no reiniciar la fase de aprendizaje.',
          ],
          en: [
            'No technical media-buying trick can rescue an unengaging video creative. Always launch **3 to 4 distinct video creatives** inside your ad set: e.g., Creative A performing the peak chorus directly to camera with bold lyrics, Creative B atmospheric nocturnal visuals over the hook, and Creative C playing the signature riff live.',
            'Start with a disciplined testing budget ($5–$8 USD / $5,000–$8,000 CLP per day for 4–5 days) and leave the campaign untouched for the initial 72-hour learning window. Meta naturally routes spend to the winning creative delivering high CTR and sub-$0.20 CPA. Once Spotify for Artists confirms strong Save Rates, scale budget gradually (+20%–30% every 48 hours) without resetting algorithmic learning.',
          ],
        },
      },
    ],
    commonMistakes: {
      es: [
        'Usar el botón "Promocionar publicación" desde la app móvil de Instagram buscando likes o clics baratos sin Píxel de conversión.',
        'Dejar marcada la ubicación "Audience Network", desperdiciando presupuesto en clics accidentales dentro de juegos móviles infantiles.',
        'Invertir $300.000 CLP en un solo día de golpe con un único video no probado, en vez de testear 3–4 creativos durante varias semanas sosteniendo el algoritmo.',
      ],
      en: [
        'Using Instagram’s in-app "Boost Post" button optimizing for cheap vanity likes or untracked link clicks without a Conversion Pixel.',
        'Leaving "Audience Network" checked in placements, burning budget on accidental taps inside mobile games.',
        'Dumping the entire $300 USD budget into one untested video on a single day rather than testing 3–4 creatives across 3–4 weeks.',
      ],
    },
    actionableSteps: {
      es: [
        'Abre el Simulador de Campañas Meta Ads en el Laboratorio Práctico y modela cómo un aumento del CTR de 1,0% a 2,5% duplica con creces tus oyentes con el mismo presupuesto en CLP.',
        'Crea tu cuenta comercial en Meta Business Suite, configura tu Píxel + Token de API de Conversiones y conéctalo a tu herramienta de Smart Link.',
        'Exporta 3 recortes verticales 9:16 de 15 segundos de las mejores secciones de tu canción para tu próximo test creativo.',
      ],
      en: [
        'Open the Meta Ads Simulator in the right-hand Practical Lab and model how lifting CTR from 1.0% to 2.5% more than doubles listener acquisition on the exact same budget.',
        'Set up Meta Business Suite, generate your Pixel + Conversions API token, and integrate it into your Smart Link platform.',
        'Export three distinct 15-second 9:16 vertical cuts featuring the strongest vocal/melodic hooks of your release for A/B creative testing.',
      ],
    },
    quiz: [
      {
        id: 1,
        question: {
          es: '¿Por qué es un grave error enviar campañas de "Tráfico / Clics en el enlace" directamente a un link abierto de Spotify en vez de usar Conversión con Smart Link y Píxel?',
          en: 'Why is running "Traffic / Link Clicks" ads straight to a raw Spotify URL inferior to running Pixel-tracked Smart Link Conversion campaigns?',
        },
        options: {
          es: [
            'Porque Spotify bloquea todos los enlaces provenientes de Instagram.',
            'Porque no puedes instalar tu Píxel dentro de Spotify, de modo que Meta optimiza por clics accidentales y bots con hasta 90% de rebote sin saber quién realmente quiso escuchar la canción.',
            'Porque los anuncios con Smart Link son gratuitos en Meta.',
            'Porque el objetivo Tráfico solo muestra anuncios en blanco y negro.',
          ],
          en: [
            'Because Spotify blocks every link coming from Instagram.',
            'Because you cannot install your Meta Pixel inside Spotify’s domain, causing Traffic campaigns to optimize for cheap bots and accidental taps with up to 90% bounce rates.',
            'Because Smart Link ads are completely free of charge on Meta.',
            'Because Traffic campaigns only render grayscale images.',
          ],
        },
        correctIndex: 1,
        explanation: {
          es: 'La página puente (Smart Link) actúa como filtro de intención humana y aloja tu Píxel/CAPI, enviando a Meta una señal limpia únicamente cuando el usuario presiona "Escuchar en Spotify".',
          en: 'A Smart Link bridge page acts as a human-intent filter hosting your Pixel/CAPI, firing a conversion signal strictly when a real listener clicks through to their DSP.',
        },
      },
      {
        id: 2,
        question: {
          es: 'Cálculo exacto: Si inviertes un Presupuesto de $280.000 CLP con un CPM de $2.800 CLP, ¿cuántas Impresiones obtendrá tu campaña?',
          en: 'Exact calculation: If you invest a Budget of $280,000 CLP at a CPM of $2,800 CLP, how many Impressions will your campaign generate?',
        },
        options: {
          es: [
            '10.000 impresiones.',
            '100.000 impresiones (`(280.000 ÷ 2.800) × 1.000`).',
            '1.000.000 de impresiones.',
            '784.000 impresiones.',
          ],
          en: [
            '10,000 impressions.',
            '100,000 impressions (`(280,000 ÷ 2,800) × 1,000`).',
            '1,000,000 impressions.',
            '784,000 impressions.',
          ],
        },
        correctIndex: 1,
        explanation: {
          es: 'Dividir el presupuesto ($280.000) por el costo de cada mil impresiones ($2.800) da 100 bloques de mil, equivalentes a 100.000 impresiones exactas.',
          en: 'Dividing budget ($280,000) by Cost Per Thousand ($2,800) yields 100 blocks of 1,000—equaling 100,000 impressions.',
        },
      },
      {
        id: 3,
        question: {
          es: 'Siguiendo el caso anterior: Con 100.000 impresiones y un CTR del 2,5%, obtienes 2.500 clics. Si tu Smart Link convierte al 50%, ¿cuántas conversiones logras y cuál es tu Costo por Conversión (CPA) sobre $280.000 CLP?',
          en: 'Continuing the math: With 100,000 impressions and a 2.5% CTR, you get 2,500 clicks. If your Smart Link converts 50% of clicks, how many conversions do you get and what is your CPA on $280,000 CLP?',
        },
        options: {
          es: [
            '500 conversiones y CPA de $560 CLP.',
            '1.250 conversiones y CPA de $224 CLP (`280.000 ÷ 1.250`).',
            '2.500 conversiones y CPA de $112 CLP.',
            '5.000 conversiones y CPA de $56 CLP.',
          ],
          en: [
            '500 conversions at $560 CLP CPA.',
            '1,250 conversions at $224 CLP CPA (`280,000 ÷ 1,250`).',
            '2,500 conversions at $112 CLP CPA.',
            '5,000 conversions at $56 CLP CPA.',
          ],
        },
        correctIndex: 1,
        explanation: {
          es: '2.500 clics × 50% = 1.250 conversiones hacia el DSP. Al dividir los $280.000 CLP entre 1.250 conversiones obtienes un CPA exacto de $224 CLP.',
          en: '2,500 clicks × 50% = 1,250 DSP conversions. Dividing $280,000 CLP by 1,250 conversions yields an exact CPA of $224 CLP.',
        },
      },
      {
        id: 4,
        question: {
          es: '¿Qué ubicación publicitaria ("Placement") de Meta conviene DESACTIVAR en campañas musicales porque suele llenarse de clics accidentales en videojuegos móviles?',
          en: 'Which Meta ad placement should ALWAYS be unchecked in music conversion campaigns due to accidental taps inside third-party mobile games?',
        },
        options: {
          es: [
            'Instagram Reels.',
            'Audience Network.',
            'Instagram Stories.',
            'Instagram Feed.',
          ],
          en: [
            'Instagram Reels.',
            'Audience Network.',
            'Instagram Stories.',
            'Instagram Feed.',
          ],
        },
        correctIndex: 1,
        explanation: {
          es: 'Audience Network inserta anuncios recompensados o banners en apps externas donde usuarios tocan la pantalla para cerrar avisos sin ninguna intención de escuchar música nueva.',
          en: 'Audience Network serves banner/interstitial ads inside external apps where users tap accidentally to dismiss popups without genuine music discovery intent.',
        },
      },
      {
        id: 5,
        question: {
          es: 'Al segmentar intereses en Meta Ads para llevar tráfico a Spotify, ¿por qué se recomienda acotar ("Narrow Further / Y también debe coincidir con") el interés "Spotify"?',
          en: 'When building interest targeting in Meta Ads for a Spotify push, why should you intersect ("Narrow Further") your genre interests with "Spotify"?',
        },
        options: {
          es: [
            'Porque obliga a Meta a cobrar la mitad de impuestos.',
            'Para asegurar que tus anuncios se muestren a amantes de tu género musical que efectivamente son usuarios activos de Spotify, reduciendo el rebote en el Smart Link.',
            'Porque desbloquea canciones ocultas en la plataforma.',
            'Porque sin ese filtro no se permite usar formato vertical 9:16.',
          ],
          en: [
            'Because it cuts Meta’s ad tax in half.',
            'To ensure your ads reach fans of your genre who are also active Spotify users, significantly raising Smart Link conversion rates.',
            'Because it unlocks hidden bonus tracks on the platform.',
            'Because 9:16 vertical video requires that filter to upload.',
          ],
        },
        correctIndex: 1,
        explanation: {
          es: 'Si muestras un anuncio centrado en Spotify a alguien que solo escucha radio AM o no tiene cuenta en la app, perderás la visita al llegar a la página de destino.',
          en: 'Serving a Spotify-focused ad to someone who does not use Spotify causes immediate drop-off on the landing page; intersecting with Spotify filters for platform-ready listeners.',
        },
      },
      {
        id: 6,
        question: {
          es: 'Si tu campaña muestra un CTR muy bajo (ej. 0,4%) y un CPC muy alto, ¿cuál es casi siempre la causa raíz que debes corregir primero?',
          en: 'If your campaign suffers from a very low CTR (e.g., 0.4%) and expensive CPC, what is almost always the root bottleneck to fix first?',
        },
        options: {
          es: [
            'El código UPC de la distribuidora.',
            'El video creativo y su gancho de los primeros 3 segundos (visual/sonoro) no están logrando detener el scroll ni despertar curiosidad en la audiencia.',
            'El nombre legal escrito en el contrato de SCD.',
            'La frecuencia de muestreo 44.1 kHz vs 48 kHz.',
          ],
          en: [
            'The distributor’s UPC barcode.',
            'The ad video creative and its 3-second visual/sonic hook are failing to stop the scroll or spark listener curiosity.',
            'The songwriter’s legal middle name at the PRO.',
            'Whether the master was bounced at 44.1 kHz vs 48 kHz.',
          ],
        },
        correctIndex: 1,
        explanation: {
          es: 'Un CTR bajo indica que la gente ve pasar tu anuncio pero no siente impulso de hacer clic; probar otra sección de la canción (ej. entrar directo al coro) o mejor encuadre visual multiplica el CTR.',
          en: 'Low CTR indicates viewers scroll right past the ad; testing a stronger song section (dropping straight into the chorus) or more engaging visual hook fixes CTR.',
        },
      },
      {
        id: 7,
        question: {
          es: 'Por el contrario, si tienes un excelente CTR (3,2%) con muchos clics baratos, pero tu Tasa de Conversión en el Smart Link es pésima (12%), ¿dónde está el problema?',
          en: 'Conversely, if you achieve a great CTR (3.2%) with plenty of cheap clicks, yet your Smart Link Conversion Rate is terrible (12%), where does the bottleneck lie?',
        },
        options: {
          es: [
            'En la página de destino (carga lenta, demasiados botones distractores, Píxel mal configurado o desconexión engañosa entre el anuncio y lo que encuentran al aterrizar).',
            'En la masterización de graves de la batería.',
            'En el horario del concierto del próximo año.',
            'En el registro de marca ante INAPI.',
          ],
          en: [
            'On the landing page (slow load times, cluttered links, broken Pixel event firing, or bait-and-switch mismatch between ad and destination).',
            'In the kick-drum mastering EQ.',
            'In next year’s tour routing.',
            'In the trademark filing class.',
          ],
        },
        correctIndex: 0,
        explanation: {
          es: 'Diagnosticar por etapas el embudo permite saber con exactitud quirúrgica: CTR bajo = problema del anuncio/segmento; Conversión Landing baja = problema técnico o de diseño del Smart Link.',
          en: 'Stage-by-stage funnel diagnostics pinpoint the exact issue: low CTR = creative/audience mismatch; low landing conversion = slow, cluttered, or misconfigured Smart Link.',
        },
      },
      {
        id: 8,
        question: {
          es: '¿Para qué sirve combinar la "API de Conversiones (CAPI)" junto con el Píxel del navegador en tu plataforma de Smart Link?',
          en: 'Why should you enable Meta’s "Conversions API (CAPI)" alongside the browser Pixel on your Smart Link?',
        },
        options: {
          es: [
            'Para cambiar automáticamente el color de fondo de Instagram.',
            'Para enviar eventos servidor-a-servidor recuperando señales de conversión que los bloqueadores de cookies y restricciones de privacidad (como iOS) impiden medir solo por navegador.',
            'Para subir canciones directamente a Apple Music sin distribuidora.',
            'Para eliminar el cobro de IVA publicitario.',
          ],
          en: [
            'To customize Instagram’s dark-mode background.',
            'To transmit server-to-server events, recovering conversion signals lost to iOS privacy restrictions and browser ad-blockers.',
            'To upload audio directly to Apple Music without a distributor.',
            'To waive digital advertising taxes.',
          ],
        },
        correctIndex: 1,
        explanation: {
          es: 'Desde iOS 14.5+, depender exclusivamente de cookies del navegador pierde entre 25% y 40% de los eventos; CAPI restaura precisión para que el algoritmo optimice mejor tu dinero.',
          en: 'Post-iOS 14.5, browser-only pixels miss 25%–40% of events; pairing CAPI restores signal fidelity so Meta’s optimizer lowers your CPA.',
        },
      },
      {
        id: 9,
        question: {
          es: '¿Cuál es la regla recomendada para escalar el presupuesto diario de una campaña que ya demostró excelente rendimiento sin romper su optimización?',
          en: 'What is the recommended rule for scaling daily budget on a winning ad set without shocking Meta’s learning phase?',
        },
        options: {
          es: [
            'Multiplicar el presupuesto por 20 de un minuto a otro cada dos horas.',
            'Aumentar el presupuesto de forma gradual (+20% a +30% cada 48–72 horas) o duplicar en prueba controlada manteniendo estable el aprendizaje algorítmico.',
            'Apagar la campaña todos los días al mediodía y prenderla en la noche.',
            'Borrar el video ganador y dejar solo los videos perdedores.',
          ],
          en: [
            'Multiplying daily spend by 20x every two hours.',
            'Increasing budget gradually (+20% to +30% every 48–72 hours) to preserve algorithmic stability without resetting the learning phase.',
            'Turning the campaign off every afternoon and back on at midnight.',
            'Deleting the winning video creative and keeping only underperformers.',
          ],
        },
        correctIndex: 1,
        explanation: {
          es: 'Cambios bruscos o apagados diarios reinician la fase de aprendizaje de Meta y disparan temporalmente el CPM y el CPA; la constancia gradual protege la eficiencia.',
          en: 'Erratic budget jumps or daily on/off toggling reset Meta’s learning phase and spike CPA; gradual increments preserve optimization.',
        },
      },
      {
        id: 10,
        question: {
          es: 'Aunque el pago inmediato de 1 stream ($3 CLP) es menor que el CPA de adquirir un oyente nuevo ($150 CLP), ¿cuándo se vuelve financieramente rentable una campaña de Meta Ads musical?',
          en: 'Even though a single stream pays ~$0.003 USD while acquiring an active listener may cost $0.15 USD, how does a Meta Ads music campaign achieve positive long-term ROI?',
        },
        options: {
          es: [
            'Nunca es rentable invertir en marketing musical bajo ningún escenario.',
            'A través del Valor de Vida del Oyente (LTV) y el multiplicador algorítmico: ese oyente escucha múltiples veces tu catálogo, guarda temas detonando streams gratuitos en Radio/Discover Weekly y entra a tu embudo de entradas y merch.',
            'Únicamente si una canción dura más de 18 minutos.',
            'Solo cuando se invierten más de USD $500.000 por canción.',
          ],
          en: [
            'Paid music marketing can never achieve positive ROI under any scenario.',
            'Through Listener Lifetime Value (LTV) and algorithmic multipliers: an acquired fan streams multiple catalog tracks over months, triggers free algorithmic streams (Radio/Discover Weekly), and converts on tickets and merch.',
            'Only if the song exceeds 18 minutes in length.',
            'Only when spending over $500,000 USD per single.',
          ],
        },
        correctIndex: 1,
        explanation: {
          es: 'No compras "1 reproducción aislada": inviertes en adquirir seguidores activos que repiten tu catálogo completo, disparan alcance orgánico gratuito en el algoritmo y compran tickets en tu ciudad.',
          en: 'You are never buying "one isolated stream"—you are acquiring recurring catalog listeners who unlock compounding free algorithmic streams and buy live tickets.',
        },
      },
    ],
  },
  {
    id: 8,
    level: 3,
    levelLabel: {
      es: 'NIVEL III • ADS, PRENSA Y CARRERA',
      en: 'LEVEL III • ADS, PRESS & CAREER',
    },
    shortTitle: {
      es: 'Prensa Musical, Booking y EPK',
      en: 'Music Press, Live Booking & EPK',
    },
    title: {
      es: 'Relaciones Públicas Musicales, Dossier Ejecutivo (EPK) y Economía del Booking en Vivo',
      en: 'Music Public Relations, Executive EPK Architecture & Live Booking Economics',
    },
    subtitle: {
      es: 'Cómo lograr cobertura en medios, estructurar un EPK impecable, negociar shows (Borderaux vs. Cachet) y cobrar SCD en vivo.',
      en: 'How to secure press coverage, build an industry-standard EPK, negotiate live deals, and collect live performance royalties.',
    },
    labTitle: {
      es: 'Constructor de EPK (Electronic Press Kit)',
      en: 'Executive EPK Builder',
    },
    labDescription: {
      es: 'Estructura los hitos, citas de prensa, formato escénico/rider y contacto de booking de tu dossier oficial.',
      en: 'Structure verifiable milestones, press quotes, live show rider specs, and booking contacts for your official dossier.',
    },
    sections: [
      {
        id: '8-1',
        heading: {
          es: '1. Anatomía de un EPK (Electronic Press Kit) de Nivel Ejecutivo',
          en: '1. Anatomy of an Executive-Grade Electronic Press Kit (EPK)',
        },
        paragraphs: {
          es: [
            'Un Electronic Press Kit (EPK) es el currículum comercial y artístico de tu proyecto ante programadores de festivales (Lollapalooza, Fauna, REC, Primavera Sound, mercados como Fluvial o BIME), periodistas culturales, marcas y supervisores musicales. Enviar por correo un archivo adjunto ZIP de 450 MB con fotos sueltas y audios WAV garantiza que tu mensaje termine en la papelera sin abrirse.',
            'Un EPK moderno es un enlace limpio en la nube o documento PDF interactivo liviano (< 5 MB) con enlaces clicables que reúne 7 piezas exactas: (1) Foto principal de alto impacto editorial + carpeta descargable de fotos en alta resolución (verticales y horizontales); (2) Bio corta (80 palabras) y Bio extendida (250 palabras); (3) Enlaces directos de escucha (y link privado en SoundCloud/Disco.ac si el disco aún está bajo embargo antes de salir); (4) Hitos numéricos verificables (streams, shows agotados, playlists, premios); (5) Citas de prensa previas; (6) Videos de performance en vivo real (los bookers contratan shows viendo cómo suenas en directo, no solo videoclips de estudio); y (7) Resumen de formato en vivo / Rider Técnico y contacto directo de Booking.',
          ],
          en: [
            'An Electronic Press Kit (EPK) is your project’s commercial dossier presented to festival talent buyers, music journalists, brand partners, and showcase markets (such as BIME, Fluvial, LAMC, or SXSW). Emailing a 450 MB ZIP attachment stuffed with raw WAVs and unsorted photos guarantees instant deletion.',
            'A modern executive EPK is a clean web page or lightweight interactive PDF (< 5 MB) housing 7 mandatory elements: (1) Hero press photo + cloud link to high-res horizontal/vertical press shots; (2) Short 80-word & Extended 250-word Bios; (3) Direct streaming links (or private embargoed stream via Disco.ac/SoundCloud pre-release); (4) Quantifiable traction metrics; (5) Notable press quotes; (6) Authentic live performance video (talent buyers book bands based on live stage command, not lip-synced studio videos); and (7) Live lineup / Technical Rider summary + direct Booking contact.',
          ],
        },
      },
      {
        id: '8-2',
        heading: {
          es: '2. Estrategia de Prensa Musical y Ángulos Noticiosos ("Story Angles")',
          en: '2. Music PR Strategy, Embargoes, and Newsworthy Story Angles',
        },
        paragraphs: {
          es: [
            '"Banda chilena lanza nuevo single" NO es un titular periodístico: los editores de medios especializados (IndieHoy, Rock&Pop, Culto La Tercera, Súbela, Remezcla, Jenesaispop) reciben entre 80 y 200 correos idénticos al día. Los periodistas no cubren archivos de audio aislados; cubren historias humanas, cruces culturales, colaboraciones relevantes, hitos de escena o estrenos exclusivos ("Premieres").',
            'Contacta a medios con un correo personalizado de máximo 120 palabras entre **10 y 14 días antes del estreno** ofreciendo escucha anticipada bajo embargo (o el mismo viernes temprano con la noticia lista), incluyendo en una sola línea: ángulo diferencial, enlace directo de escucha, carpeta de fotos de prensa acreditadas y comunicado en texto plano listo para copiar y editar.',
          ],
          en: [
            '"Indie artist drops new single" is NOT a press headline: editors at music outlets receive 80 to 200 nearly identical pitches every morning. Journalists do not cover isolated MP3s; they cover compelling cultural angles, scene milestones, notable collaborations, conceptual narratives, or exclusive premieres.',
            'Pitch curated writers individually with a concise <120-word email **10 to 14 days ahead of release** offering an embargoed private stream, providing in one glance: a distinct story hook, 1-click streaming link, credited press photo folder, and clean plain-text press release copy.',
          ],
        },
      },
      {
        id: '8-3',
        heading: {
          es: '3. Economía del Booking en Vivo: Borderaux, Cachet Garantizado y Show Híbrido',
          en: '3. Live Booking Economics: Door Splits (Borderaux), Guarantees & Hybrid Deals',
        },
        paragraphs: {
          es: [
            'La industria de la música en vivo es hoy la fuente número uno de liquidez directa para la mayoría de proyectos independientes. Al negociar fechas con salas, clubes y productores debes dominar sus tres fórmulas contractuales:',
            'En circuito emergente y salas autogestionadas predomina el acuerdo por **Borderaux (Reparto de Puerta / Taquilla)**, donde tras descontar el porcentaje de la ticketera (ej. Passline, PortalDisc, Puntoticket: 10%–12%) y costos técnicos pactados (sonidista/iluminador de sala, ej. $80.000–$180.000 CLP), la recaudación neta se divide típicamente **70/30 u 80/20 a favor del artista** (o el artista arrienda la sala por un monto fijo asumiendo 100% de la boletería). En festivales, municipalidades, eventos corporativos y giras consolidadas opera el **Cachet Garantizado ("Flat Guarantee")**, pago fijo asegurado por contrato (ej. $800.000 a $4.500.000+ CLP / USD $830 – $4.700+ según convocatoria) independiente de cuánta gente asista, o esquemas híbridos **"Versus / Plus"** (Garantía mínima + porcentaje sobre punto de equilibrio).',
          ],
          en: [
            'Live touring represents the primary cash-flow engine for most independent acts. Negotiating club dates, theaters, and festivals requires fluency across three standard deal structures:',
            'Club circuits commonly run on **Door Splits ("Borderaux")**, where after deducting ticketing platform fees (10%–12%) and agreed house production expenses ($85–$190 USD / $80,000–$180,000 CLP for FOH sound/lighting), net box office splits **70/30 or 80/20 in the artist’s favor** (or a straight four-wall venue rental). Festivals, municipal concerts, corporate bookings, and headline tours run on **Flat Guarantees ("Cachet")**—guaranteed contractual fees ($850 to $5,000+ USD) paid regardless of attendance—or **"Versus / Backend Plus" Deals** combining a base guarantee with 80%+ of net receipts above break-even.',
          ],
        },
        table: {
          caption: {
            es: 'Modelos de Contratación en Vivo y Gestión de Riesgo Financiero',
            en: 'Live Performance Deal Models and Financial Risk Allocation',
          },
          headers: {
            es: ['Modalidad de Show', 'Cómo Se Calcula el Pago', 'Quién Asume el Riesgo', 'Escenario Ideal de Uso'],
            en: ['Booking Model', 'Payout Formula', 'Primary Risk Bearer', 'Ideal Use Case'],
          },
          rows: {
            es: [
              ['Borderaux (Split de Puerta)', '70%–80% de boletería neta tras gastos técnicos pactados', 'Compartido (depende de tus tickets vendidos)', 'Clubes propios en tus ciudades foco ("Hard Ticket")'],
              ['Arriendo de Sala ("Four-Wall")', 'Artista cobra 100% tickets y paga arriendo fijo de sala', '100% Artista (máxima ganancia si llenas)', 'Lanzamientos de disco con preventa asegurada'],
              ['Cachet Garantizado', 'Monto fijo por factura/boleta (50% anticipo + 50% antes de subir)', '100% Productora / Festival / Municipio', 'Festivales, giras fuera de tu ciudad, marcas'],
              ['Garantía + Backend (Plus)', 'Piso fijo garantizado + bono % tras superar X entradas', 'Productora asegura piso; artista gana upside', 'Salas medianas (300–1.000 cap) en crecimiento'],
            ],
            en: [
              ['Door Split (Borderaux)', '70%–80% of net box office after capped house costs', 'Shared (tied directly to ticket draw)', 'Headline club nights in core focus cities'],
              ['Venue Rental (Four-Wall)', 'Artist keeps 100% box office minus flat room rent', '100% Artist (highest upside on sellouts)', 'Album release shows with strong fan demand'],
              ['Flat Guarantee (Cachet)', 'Fixed fee (50% deposit upon signing + 50% prior to stage)', '100% Promoter / Festival / Buyer', 'Festivals, out-of-town routing, brand/civic events'],
              ['Guarantee vs. / Plus', 'Base guarantee + % bonus above break-even point', 'Promoter covers floor; artist shares upside', 'Scaling mid-sized rooms (300–1,000 cap)'],
            ],
          },
        },
      },
      {
        id: '8-4',
        heading: {
          es: '4. Rider Técnico, Stage Plot y el Dinero Oculto de tus Propios Conciertos en SCD',
          en: '4. Technical Rider, Stage Plot & Collecting Live Setlist Royalties via SCD',
        },
        paragraphs: {
          es: [
            'Todo dossier de booking profesional adjunta un **Rider Técnico realista** que incluye **Input List** (lista numerada de canales, micrófonos requeridos, cajas directas DI y monitoreo in-ear o de piso) y **Stage Plot** (plano visual limpio de ubicación en escenario y tomas de corriente). Presentar un formato "Banda B / Viajero compacto" reduce costos de pasajes y hospedaje facilitando contrataciones en regiones y el extranjero.',
            'Dato financiero clave que el 80% de las bandas olvida: cada vez que tocas TUS propias canciones en un concierto con venta de entradas, festival o evento municipal (donde el productor paga licencia de comunicación pública por Ley 17.336), **se generan regalías de Derecho de Autor en vivo para los compositores**. Si declaras oportunamente tu fecha y **Planilla de Ejecución (Setlist)** en el portal de socios de SCD (o tu PRO internacional como ASCAP OnStage / BMI Live), cobras una liquidación adicional importante por interpretar tu propio repertorio.',
          ],
          en: [
            'Every professional booking package includes a clear **Technical Rider** containing an **Input List** (channel-by-channel mics, DI boxes, and wedge/in-ear monitor mixes) and a visual **Stage Plot** (stage positions and power drops). Maintaining a streamlined "Fly-Date / Touring Configuration" lowers travel overhead and unlocks regional and international festival slots.',
            'Crucial financial insight missed by 80% of indie bands: every time you perform YOUR OWN registered songs live at a ticketed venue, festival, or municipal concert (where promoters pay statutory public performance licenses under Law 17.336), **live performing royalties are generated for the songwriters**. Submitting your show date and **Live Setlist Declaration** inside SCD’s member portal (or ASCAP OnStage / BMI Live) unlocks substantial additional royalty payouts simply for playing your own music live.',
          ],
        },
        financialBox: {
          title: {
            es: 'Regla de Oro de Seguridad en Booking: Anticipo + Merch en Sala',
            en: 'Golden Rules of Live Booking Security: 50% Deposit & Merch Table',
          },
          content: {
            es: 'En contrataciones a cachet garantizado, el estándar profesional exige 50% de anticipo al firmar fecha (para bloquear agenda y comprar pasajes) y 50% liquidado antes de subir al escenario. Además, negocia siempre mesa de Merchandising sin comisión de sala (0% "merch cut"): en un show de 200 personas, vender 25 poleras/vinilos a $20.000 CLP suma $500.000 CLP extra (USD $520) en una sola noche.',
            en: 'Standard guaranteed booking contracts require a 50% deposit upon signing (to lock the date and book travel) with the remaining 50% settled prior to taking the stage. Always negotiate a 0% venue merch cut: at a 200-cap show, selling just 25 shirts/vinyls at $21 USD ($20,000 CLP) adds $520 USD ($500,000 CLP) in high-margin nightly revenue.',
          },
        },
      },
    ],
    commonMistakes: {
      es: [
        'Enviar correos masivos con copia visible (CC) a 60 periodistas adjuntando archivos pesados de 150 MB en lugar de un enlace limpio a un EPK ligero.',
        'Postular a festivales mostrando únicamente videoclips con playback de estudio sin ningún registro real cantando y tocando en vivo.',
        'Tocar decenas de conciertos y festivales al año sin subir jamás las planillas de repertorio (Setlists) a SCD para cobrar los derechos autorales generados en vivo.',
      ],
      en: [
        'Blasting generic mass emails with 60 journalists visible in CC and attaching 150 MB audio files instead of a clean lightweight EPK link.',
        'Pitching live festivals with zero authentic live performance footage, relying solely on studio lip-sync videos.',
        'Playing dozens of concerts and festivals every year without ever submitting Live Setlist declarations to SCD/PROs to collect your own live songwriting royalties.',
      ],
    },
    actionableSteps: {
      es: [
        'Completa todos los campos de tu Dossier Artístico en el Constructor de EPK del Laboratorio Práctico (columna derecha).',
        'Graba al menos 1 sesión en vivo multicámara con audio multipista real de 2 canciones que demuestre solvencia escénica ante programadores.',
        'Diseña tu Input List y Stage Plot de 1 página y agenda declarar el setlist en SCD dentro de las 48 horas posteriores a cada concierto.',
      ],
      en: [
        'Populate every field of your official Artist Dossier inside this chapter’s interactive EPK Builder Lab.',
        'Film at least one clean multi-track live performance session of 2 songs proving real stage command to festival buyers.',
        'Prepare a crisp 1-page Input List & Stage Plot, and calendar-remind yourself to file live setlists with SCD/your PRO within 48 hours of every show.',
      ],
    },
    quiz: [
      {
        id: 1,
        question: {
          es: '¿Cuál es el formato correcto para entregar un EPK (Electronic Press Kit) a periodistas musicales y programadores de festivales?',
          en: 'What is the industry-standard format for delivering an Electronic Press Kit (EPK) to journalists and festival talent buyers?',
        },
        options: {
          es: [
            'Un archivo comprimido .RAR de 600 MB adjunto directamente al correo electrónico.',
            'Una página web dedicada o documento PDF ejecutivo liviano con enlaces directos de streaming, carpeta en la nube con fotos de prensa acreditadas, bio concisa, hitos, video en vivo y contacto.',
            'Dieciocho mensajes de audio separados por WhatsApp.',
            'Únicamente una captura de pantalla de Instagram sin enlaces clicables.',
          ],
          en: [
            'A 600 MB .RAR archive attached directly to a cold email.',
            'A dedicated web page or lightweight interactive PDF containing 1-click streaming links, cloud press photo folder, concise bios, traction metrics, live performance video, and booking contact.',
            'Eighteen separate WhatsApp voice notes.',
            'A static unclickable screenshot of an Instagram profile.',
          ],
        },
        correctIndex: 1,
        explanation: {
          es: 'Los archivos pesados rebotan en servidores corporativos o jamás se descargan en el móvil; un enlace limpio donde todo se escucha y revisa en 1 clic multiplica tu tasa de respuesta.',
          en: 'Heavy attachments get blocked by mail servers and frustrate mobile reviewers; a clean 1-click EPK link maximizes open and response rates.',
        },
      },
      {
        id: 2,
        question: {
          es: '¿Qué material audiovisual es indispensable para convencer a un programador ("Booker") de festival o sala de conciertos de contratarte?',
          en: 'Which video asset is indispensable for convincing a festival talent buyer or venue booker to hire your act?',
        },
        options: {
          es: [
            'Un lyric video animado con letras flotantes sin mostrar a los músicos.',
            'Un registro real de performance en vivo con buen audio que demuestre tu solvencia escénica, afinación, energía y conexión con el público.',
            'Un tráiler de 15 segundos en cámara lenta tomando café.',
            'Únicamente fotos de estudio en blanco y negro.',
          ],
          en: [
            'An animated lyric video with zero footage of the performers.',
            'Authentic live performance footage with clean audio proving real stage presence, musicianship, and crowd command.',
            'A 15-second slow-motion teaser drinking coffee.',
            'Black-and-white studio portraits only.',
          ],
        },
        correctIndex: 1,
        explanation: {
          es: 'Un programador de eventos en vivo asume riesgo reputacional sobre el escenario: necesita verificar cómo suena y comanda el escenario el proyecto en directo, sin trucos de edición de estudio.',
          en: 'Live talent buyers stake their reputation on stage quality: they must verify real live vocals, tightness, and stage command rather than studio lip-syncs.',
        },
      },
      {
        id: 3,
        question: {
          es: 'En la economía de conciertos, ¿en qué consiste un acuerdo por "Borderaux" (Split de Puerta)?',
          en: 'In live concert economics, how does a "Borderaux" (Door Split) deal work?',
        },
        options: {
          es: [
            'La sala paga un sueldo mensual fijo al músico toque o no toque.',
            'El ingreso neto por venta de entradas (descontando comisión de ticketera y gastos técnicos acordados previamente) se reparte en un porcentaje pactado (ej. 70/30 u 80/20 a favor del artista).',
            'El artista toca gratis a cambio de exposición sin participar en la boletería.',
            'El municipio compra el 100% de los instrumentos de la banda.',
          ],
          en: [
            'The venue pays the artist a fixed monthly salary regardless of ticket sales.',
            'Net box office revenue (after deducting ticketing fees and pre-agreed capped house tech costs) is split by percentage (e.g., 70/30 or 80/20 in the artist’s favor).',
            'The artist performs for free exposure with zero share of ticket sales.',
            'The promoter buys new instruments for the band.',
          ],
        },
        correctIndex: 1,
        explanation: {
          es: 'En acuerdos de Borderaux es vital dejar por escrito de antemano cuáles son exactamente los costos fijos descontables (sonido/puerta) para evitar descuentos sorpresa al liquidar la noche.',
          en: 'In Door Split agreements, always cap and itemize deductible house expenses in writing beforehand so surprise venue charges do not erode your split at settlement.',
        },
      },
      {
        id: 4,
        question: {
          es: '¿Qué significa enviar un lanzamiento "Bajo Embargo" a periodistas o editores musicales 10–14 días antes de su estreno?',
          en: 'What does sending a release "Under Embargo" to music journalists 10–14 days before release Friday mean?',
        },
        options: {
          es: [
            'Que la canción tiene una demanda judicial que prohíbe escucharla.',
            'Compartir un enlace privado de escucha anticipada y material de prensa para que el periodista pueda preparar su reseña o entrevista con tiempo, comprometiéndose a publicarla recién en la fecha de estreno acordada.',
            'Cobrarle dinero al periodista por abrir el correo electrónico.',
            'Subir la canción públicamente en YouTube dos semanas antes que en Spotify.',
          ],
          en: [
            'The song is frozen under a court injunction.',
            'Sharing a private pre-release stream and press kit early so writers can prepare reviews or interviews ahead of time, agreeing not to publish until the official release date.',
            'Charging journalists a fee to open the press release.',
            'Leaking the album publicly two weeks early.',
          ],
        },
        correctIndex: 1,
        explanation: {
          es: 'Los medios serios planifican su pauta semanal con anticipación; darles acceso privado embargado permite que la nota salga publicada justo el viernes de estreno impulsando el lanzamiento.',
          en: 'Editorial calendars close days or weeks ahead; providing private embargoed access enables press coverage to go live right on release day.',
        },
      },
      {
        id: 5,
        question: {
          es: '¿Qué información contiene obligatoriamente un Rider Técnico (Input List + Stage Plot) bien construido?',
          en: 'What essential information belongs inside a professional Technical Rider (Input List + Stage Plot)?',
        },
        options: {
          es: [
            'Únicamente exigencias caprichosas de comidas y bebidas de lujo en camarines.',
            'Detalle canal por canal de instrumentos/voces, micrófonos o cajas directas requeridas, mezclas de monitoreo y diagrama visual claro de disposición en escenario y tomas eléctricas.',
            'La biografía literaria de la banda y reseñas de prensa.',
            'Los porcentajes del Split Sheet autoral.',
          ],
          en: [
            'Exclusively luxury backstage catering demands.',
            'A channel-by-channel Input List of vocals/instruments, required mics/DIs, monitor mixes, and a clear visual Stage Plot showing positions and power drops.',
            'The band’s literary biography and press quotes.',
            'Songwriting Split Sheet percentages.',
          ],
        },
        correctIndex: 1,
        explanation: {
          es: 'Un Input List y Stage Plot precisos ahorran la mitad del tiempo en prueba de sonido, evitan acoples o faltantes técnicos y proyectan profesionalismo inmediato ante el equipo de producción.',
          en: 'An accurate Input List and Stage Plot cut soundcheck setup time in half, prevent missing DI/cable surprises, and command instant respect from FOH engineers.',
        },
      },
      {
        id: 6,
        question: {
          es: 'Además del pago por entradas o cachet, ¿qué fuente adicional de dinero legítimo puedes cobrar cada vez que interpretas tus propias canciones registradas en vivo en festivales o salas?',
          en: 'Beyond ticket splits or performance guarantees, what legitimate additional income stream can songwriter-artists collect every time they perform their own registered songs live?',
        },
        options: {
          es: [
            'Ninguna, en vivo solo existe el dinero de las entradas.',
            'Regalías de Derecho de Autor por Comunicación Pública en Vivo, declarando oportunamente la fecha, recinto y Planilla de Ejecución (Setlist) ante SCD o tu sociedad de gestión.',
            'Un bono directo pagado por el fabricante de guitarras.',
            'Devolución automática del arriendo del local de ensayo.',
          ],
          en: [
            'None—box office is the sole live revenue stream.',
            'Live Public Performance Publishing Royalties, collected by declaring the concert date, venue, and Setlist with SCD (or ASCAP OnStage / BMI Live).',
            'An automatic bonus paid by instrument manufacturers.',
            'A refund on rehearsal studio rent.',
          ],
        },
        correctIndex: 1,
        explanation: {
          es: 'Por Ley 17.336 los organizadores de eventos pagan tarifa de derechos autorales a SCD; si subes tu planilla de temas ejecutados, ese fondo se liquida legítimamente a los compositores del repertorio tocado.',
          en: 'Concert promoters pay statutory public performance blanket/per-event licenses to PROs like SCD; filing your live setlist ensures those royalties route directly to you as the songwriter.',
        },
      },
      {
        id: 7,
        question: {
          es: 'En un contrato de show a "Cachet Garantizado" fuera de tu ciudad, ¿cuál es el esquema estándar saludable de pago y viáticos?',
          en: 'Under an out-of-town "Flat Guarantee" booking contract, what is the standard professional payment and advancing structure?',
        },
        options: {
          es: [
            'Pagar el 100% noventa días después del concierto sin firmar contrato.',
            '50% de anticipo al firmar contrato para reservar la fecha y 50% restante liquidado antes de subir al escenario, especificando claramente quién cubre transporte, hospedaje y alimentación (hospitality).',
            'Que la banda pague el escenario de su bolsillo sin anticipo.',
            'Aceptar acuerdos puramente verbales por mensaje directo sin fecha ni monto.',
          ],
          en: [
            '100% payment 90 days after the concert with zero written contract.',
            '50% deposit upon contract signing to lock the date and 50% balance settled prior to stage time, clearly specifying travel, hotel, and per-diem responsibilities.',
            'Having the band pay stage rental out of pocket with zero deposit.',
            'Relying purely on vague verbal DM promises.',
          ],
        },
        correctIndex: 1,
        explanation: {
          es: 'El anticipo del 50% confirma la seriedad financiera del productor y cubre costos logísticos previos; liquidar el saldo antes de tocar evita impagos al cierre de la noche.',
          en: 'A 50% deposit verifies promoter solvency and covers upfront logistics, while settling the balance prior to showtime prevents late-night non-payment disputes.',
        },
      },
      {
        id: 8,
        question: {
          es: '¿Por qué es un error grave enviar un correo masivo a prensa poniendo a 50 periodistas visibles en el campo "Para:" o "CC:"?',
          en: 'Why is blasting a press release with 50 journalists visible in the "To:" or "CC:" field a major PR blunder?',
        },
        options: {
          es: [
            'Porque cambia la tipografía del mensaje.',
            'Porque expone correos privados de terceros, demuestra cero personalización hacia la línea editorial de cada medio y activa filtros de spam.',
            'Porque impide incluir enlaces de Spotify.',
            'Porque Gmail cobra por cada destinatario adicional.',
          ],
          en: [
            'Because it alters the email font.',
            'Because it leaks private journalist contacts, signals lazy mass-spamming with zero editorial personalization, and triggers spam filters.',
            'Because it disables Spotify links.',
            'Because email providers charge per recipient.',
          ],
        },
        correctIndex: 1,
        explanation: {
          es: 'Las relaciones públicas efectivas se basan en trato individual: menciona por su nombre al editor y explica en una frase por qué tu lanzamiento encaja con la audiencia específica de su medio.',
          en: 'Effective PR relies on personalized 1-to-1 outreach referencing why your story fits that specific writer’s beat and audience.',
        },
      },
      {
        id: 9,
        question: {
          es: '¿Qué impacto económico tiene instalar un puesto bien presentado de Merchandising (poleras, vinilos, totebags con cobro por tarjeta/QR) en tus conciertos en vivo?',
          en: 'What financial impact comes from operating a well-presented Merchandise table (accepting card/QR payments) at live shows?',
        },
        options: {
          es: [
            'Siempre genera pérdidas por lo que ninguna banda profesional vende merch.',
            'Suele incrementar entre un 30% y un 100% la ganancia neta de la fecha con altísimo margen directo y convierte la euforia emocional post-show en vínculo tangible con el fan.',
            'Disminuye las reproducciones en Spotify durante ese mes.',
            'Está prohibido por la Ley de Propiedad Intelectual.',
          ],
          en: [
            'Merch tables always lose money so touring acts avoid them.',
            'It frequently boosts net nightly show profit by 30% to 100%+ at high margins while turning post-show emotional peak into lasting physical fan advocacy.',
            'It reduces monthly Spotify streams.',
            'It violates copyright statutes.',
          ],
        },
        correctIndex: 1,
        explanation: {
          es: 'Los primeros 20 minutos tras bajar del escenario son el momento de máxima dopamina y disposición de compra del fan; aceptar pago con tarjeta/QR duplica las ventas frente a solo efectivo.',
          en: 'The 20 minutes immediately following your final song represent peak fan emotional connection; accepting instant QR/card payments routinely doubles merch table revenue.',
        },
      },
      {
        id: 10,
        question: {
          es: 'Al diseñar un formato de gira regional o internacional para postular a mercados musicales (como Fluvial, BIME o SXSW), ¿qué ventaja aporta tener preparado un "Formato Viajero / Compacto"?',
          en: 'When pitching showcase markets (such as Fluvial, BIME, or SXSW) or regional tours, what advantage comes from preparing a streamlined "Fly-Date / Compact Touring Lineup"?',
        },
        options: {
          es: [
            'Obliga a cancelar la batería y cantar sin micrófono.',
            'Reduce drásticamente los costos de pasajes aéreos, exceso de equipaje, hotel y viáticos (ej. viajar 3–4 integrantes clave en lugar de 11), haciendo financieramente viable que promotores externos cierren la contratación.',
            'Elimina la necesidad de ensayar antes del concierto.',
            'Permite cobrar menos regalías en SCD.',
          ],
          en: [
            'It requires performing acapella without microphones.',
            'It dramatically lowers airfare, baggage, hotel, and per-diem overhead (e.g., traveling as a tight 3–4 person unit rather than 11), making international bookings financially viable for promoters.',
            'It eliminates the need to rehearse.',
            'It reduces PRO royalty rates.',
          ],
        },
        correctIndex: 1,
        explanation: {
          es: 'Muchos festivales ofrecen un cachet o bolsa logística acotada para bandas emergentes; una puesta en escena híbrida compacta pero contundente convierte invitaciones en giras rentables.',
          en: 'Showcase festivals and out-of-country promoters work within strict travel budgets; an agile, punchy compact touring setup turns borderline offers into profitable tours.',
        },
      },
    ],
  },
  {
    id: 9,
    level: 3,
    levelLabel: {
      es: 'NIVEL III • ADS, PRENSA Y CARRERA',
      en: 'LEVEL III • ADS, PRESS & CAREER',
    },
    shortTitle: {
      es: 'Plan Estratégico Integral de Carrera',
      en: 'Comprehensive Strategic Career Plan',
    },
    title: {
      es: 'Plan Estratégico Integral a 12 Meses, Sincronización (Sync) y Sostenibilidad 360°',
      en: '12-Month Master Career Roadmap, Sync Licensing & 360° Financial Sustainability',
    },
    subtitle: {
      es: 'Integración ejecutiva de catálogo, licencias audiovisuales "One-Stop", fondos concursables y portafolio anual.',
      en: 'Executive integration of catalog equity, One-Stop sync licensing, public arts grants, and annual KPI governance.',
    },
    labTitle: {
      es: 'Exportador de Proyecto Final en PDF',
      en: 'Final Strategic Project PDF Exporter',
    },
    labDescription: {
      es: 'Consolida tu plan a 6–12 meses junto con todo el trabajo de los capítulos 1 al 8 en un Dossier PDF profesional.',
      en: 'Consolidate your 6–12 month roadmap alongside all work from Chapters 1–8 into a unified executive PDF dossier.',
    },
    sections: [
      {
        id: '9-1',
        heading: {
          es: '1. Diversificación de Ingresos de la Empresa Artística: Las 6 Columnas de Sostenibilidad',
          en: '1. Revenue Diversification for the Artist-Enterprise: The 6 Sustainability Pillars',
        },
        paragraphs: {
          es: [
            'Ninguna carrera musical resiliente depende de una sola fuente de ingresos. Cuando cae la temporada de conciertos en invierno, el catálogo digital y las sincronizaciones sostienen el flujo de caja; cuando un algoritmo social cambia, tu lista directa de correo y boletería propia protegen tu facturación.',
            'Un Plan Estratégico Anual saludable distribuye las metas financieras en seis verticales complementarias: (1) Regalías de Catálogo Digital (Máster en DSPs); (2) Derechos Autorales y Conexos (SCD, radio, TV, ejecución en vivo y mecánicos); (3) Conciertos en Vivo, Giras y Festivales; (4) Venta Directa al Fan (Merchandising físico, vinilos edición limitada, membresías); (5) Licencias de Sincronización Audiovisual ("Sync" en series, cine, videojuegos y publicidad); y (6) Financiamiento No Dilutivo (Fondos públicos como el Fondo de la Música en Chile, Ibermúsicas, Corfo Industrias Creativas o Dirac/ProChile para giras internacionales).',
          ],
          en: [
            'No resilient music career relies on a single revenue vertical. During off-peak touring months, streaming catalog and sync licenses sustain cash flow; when social algorithms fluctuate, owned email lists and direct ticket sales protect net income.',
            'A balanced Annual Strategic Plan diversifies income across six complementary pillars: (1) Digital Master Catalog Royalties; (2) Publishing & Neighboring Rights (SCD/PROs, radio, TV, live setlists); (3) Live Touring & Festivals; (4) Direct-to-Fan Commerce (merch, limited vinyl, fan clubs); (5) Audiovisual Sync Licensing (film, streaming series, games, advertising); and (6) Non-Dilutive Cultural Grants & Export Funding (e.g., Chile’s Fondo de la Música, Ibermúsicas, ProChile/Dirac).',
          ],
        },
        table: {
          caption: {
            es: 'Estructura de las 6 Fuentes de Ingreso y Margen Operativo Típico',
            en: 'The 6 Music Revenue Verticals and Typical Operating Margins',
          },
          headers: {
            es: ['Vertical de Ingreso', 'Liquidez / Ciclo de Pago', 'Margen Neto Típico', 'Activo Clave Requerido'],
            en: ['Revenue Vertical', 'Payment Velocity', 'Typical Net Margin', 'Core Required Asset'],
          },
          rows: {
            es: [
              ['1. Streaming del Máster', 'Mensual (desfase 2–3 meses)', '80% – 100% (en modelo indie)', 'Catálogo creciente + ISRC propios'],
              ['2. Derechos SCD / Editorial', 'Trimestral / Semestral', '85% – 90%', 'Obras/fonogramas declarados + Setlists'],
              ['3. Shows en Vivo / Giras', 'Inmediato (por fecha)', '35% – 65% tras costos técnicos', 'Audiencia local activa + Show sólido'],
              ['4. Merchandising & Vinilos D2F', 'Inmediato (e-commerce / mesa)', '50% – 70%', 'Identidad visual deseable + Superfans'],
              ['5. Sincronización (Sync)', 'Al firmar licencia + regalías TV/streaming', '75% – 100% (si eres One-Stop)', 'Split Sheets limpios + WAV Instrumental'],
              ['6. Fondos Concursables (Chile)', 'Anual por convocatoria (no pide % máster)', 'Financia 70%–100% producción/gira', 'Dossier ejecutivo + Carpeta tributaria al día'],
            ],
            en: [
              ['1. Master Streaming', 'Monthly (60–90 day lag)', '80% – 100% (independent)', 'Compounding catalog + owned ISRCs'],
              ['2. Publishing / PRO (SCD)', 'Quarterly / Semi-annual', '85% – 90%', 'Registered works + live setlists'],
              ['3. Live Touring & Shows', 'Immediate (per show)', '35% – 65% net of production', 'Active local draw + tight live set'],
              ['4. Direct-to-Fan Merch/Vinyl', 'Immediate (checkout / table)', '50% – 70%', 'Iconic brand aesthetic + Superfans'],
              ['5. Sync Licensing', 'Upfront sync fee + backend cue sheets', '75% – 100% (when One-Stop)', 'Signed Split Sheets + Instrumental WAV'],
              ['6. Cultural & Export Grants', 'Annual cycles (0% equity dilution)', 'Covers 70%–100% project budget', 'Executive strategic plan + clean formal entity'],
            ],
          },
        },
      },
      {
        id: '9-2',
        heading: {
          es: '2. La Ventaja Competitiva "One-Stop" en Sincronización Audiovisual (Sync)',
          en: '2. The "One-Stop" Competitive Advantage in Sync Licensing',
        },
        paragraphs: {
          es: [
            'Para incluir una canción en una serie de Netflix, Amazon Prime, una película o un comercial de televisión, la productora audiovisual necesita obtener obligatoriamente DOS licencias escritas: la Licencia de Uso del Máster ("Master Use License") y la Licencia de Sincronización de la Obra ("Sync License" de todos los compositores/editoras). Cuando una canción de un sello grande tiene 7 compositores de 4 editoras distintas, aprobar los permisos tarda semanas y cuesta decenas de miles de dólares.',
            'Aquí el artista independiente ordenado tiene una ventaja competitiva gigantesca llamada **"One-Stop" (Ventanilla Única)**: si tú controlas el 100% del Máster y tienes firmada la autorización para licenciar el 100% de la Composición (con tus Split Sheets en regla, sin samples no autorizados y con la pista Instrumental lista en una carpeta), puedes aprobar una licencia en 2 horas cobrando tanto el pago inicial ("Upfront Sync Fee", que oscila entre USD $1.000 y $15.000+ / $960.000 a $14.400.000+ CLP según medio y territorio) como las regalías posteriores de emisión ("Backend Performance Royalties" vía Cue Sheet en SCD).',
          ],
          en: [
            'Placing a track in a Netflix series, feature film, video game, or commercial requires clearing TWO mandatory legal licenses: the **Master Use License** and the **Composition Sync License**. When a major-label track involves seven co-writers across four competing publishers, clearance takes weeks and frequently collapses under deadline pressure.',
            'Organized independent artists wield a massive competitive edge known as **"One-Stop Clearance"**: if you control 100% of the Master and hold pre-authorized sign-off for 100% of the Publishing (backed by signed Split Sheets, zero uncleared samples, and ready-to-deliver Instrumental/Stems), you can clear a supervisor’s urgent request in two hours—capturing both the **Upfront Sync Fee** ($1,000 to $15,000+ USD / $960,000 to $14,400,000+ CLP) AND ongoing **Backend Broadcast/Streaming Royalties** via audiovisual Cue Sheets.',
          ],
        },
      },
      {
        id: '9-3',
        heading: {
          es: '3. Formalización Tributaria, Fondos Públicos y Reinversión Disciplinada',
          en: '3. Formalization, Cultural Grants (Fondo de la Música), and Capital Allocation',
        },
        paragraphs: {
          es: [
            'Operar profesionalmente en Chile y Latinoamérica requiere formalización básica: emitir boleta de honorarios o constituir una Sociedad por Acciones (SpA) con giro artístico/producción musical (Código SII de creación e interpretación artística y producción de eventos), lo que permite facturar shows a municipalidades, marcas y festivales, abrir cuenta bancaria empresarial y postular con puntaje elegible a líneas de financiamiento público como el **Fondo de Fomento de la Música Nacional (MINCAP)** en producción de registro fonográfico, música en vivo o circulación internacional.',
            'Aplica la regla de reinversión 50 / 30 / 20 sobre los ingresos generados por el proyecto en etapa de crecimiento: 50% reinvertido directamente en nuevos activos de catálogo y marketing (grabación y Meta Ads del siguiente lanzamiento), 30% en equipamiento/puesta en escena y reserva operativa, y 20% remuneración líquida, aumentando el retiro a medida que el catálogo madura.',
          ],
          en: [
            'Operating at an executive tier requires clean legal and tax formalization—such as forming an agile corporate entity (e.g., an SpA in Chile or LLC internationally) authorized to invoice festivals, municipalities, and corporate sponsors while qualifying for non-dilutive arts grants like Chile’s **Fondo de la Música (MINCAP)**, Corfo Creative Industries, and international mobility funds.',
            'Apply disciplined capital allocation during growth stages (e.g., reinvesting 50% of project receipts into next-cycle production and Meta Ads acquisition, 30% into live rig/operating reserve, and 20% creator draw—expanding personal distributions as recurring catalog royalties compound).',
          ],
        },
        financialBox: {
          title: {
            es: 'Presupuesto Anual Referencial de Ciclo Waterfall de 4 Singles + Show de Cierre (Autogestión)',
            en: 'Sample Annual Budget: 4-Single Waterfall Cycle + Headline Show (Self-Funded / Grant)',
          },
          content: {
            es: 'Producción/mezcla/master de 4 tracks ($1.400.000 CLP / USD $1.460) + Jornada matriz visual y 4 portadas/canvases ($450.000 CLP / USD $470) + Campañas continuas de conversión Meta Ads ($250.000 × 4 = $1.000.000 CLP / USD $1.040) + Prensa/Contingencia ($350.000 CLP / USD $365) = Inversión Anual Planificada de ~$3.200.000 CLP (~USD $3.335), equivalente a menos de $270.000 CLP mensuales para construir 4 activos perpetuos de propiedad 100% propia.',
            en: 'Production/mix/master across 4 tracks ($1,460 USD / $1,400,000 CLP) + Batch visual shoot & 4 canvases ($470 USD / $450,000 CLP) + 4 Meta Ads conversion campaigns ($260 × 4 = $1,040 USD / $1,000,000 CLP) + PR/Contingency ($365 USD / $350,000 CLP) = ~$3,335 USD (~$3,200,000 CLP) total annual investment (<$280 USD/month) building four 100%-owned permanent copyright assets.',
          },
        },
      },
      {
        id: '9-4',
        heading: {
          es: '4. Tablero de KPIs Trimestrales (OKRs) y Hoja de Ruta a 6 y 12 Meses',
          en: '4. Quarterly KPI Governance (OKRs) and the 6-to-12-Month Master Roadmap',
        },
        paragraphs: {
          es: [
            'Un objetivo vago como "quiero hacerme conocido este año" produce ansiedad y parálisis; un Objetivo Estratégico Medible (OKR) transforma tu carrera en ejecución semanal controlable. Divide tus metas en **KPIs de Esfuerzo Controlable** (lanzar 4 singles con cronograma T-28 respetado, publicar 4 videos cortos semanales, enviar 15 propuestas personalizadas de booking al mes) y **KPIs de Resultado e Impacto** (mantener Save Rate > 10% en Spotify, CPA < $200 CLP en Meta Ads, crecer de 2.000 a 25.000 oyentes mensuales activos, sumar 500 correos de superfans y agotar 2 fechas de 200 tickets).',
            'En el Laboratorio Práctico de este Capítulo Final consolidarás todas las piezas construidas entre los Capítulos 1 y 8 en un único **Plan Estratégico y Dossier Ejecutivo en PDF**, listo para guiar a tu equipo, presentar a inversionistas o adjuntar como respaldo técnico en postulaciones a fondos concursables.',
          ],
          en: [
            'Vague wishes like "I want to blow up this year" breed anxiety; structured Objectives and Key Results (OKRs) translate artistic ambition into weekly execution. Separate **Controllable Input KPIs** (delivering 4 singles on strict T-28 timelines, publishing 4 short-form hooks weekly, sending 15 targeted booking pitches monthly) from **Outcome KPIs** (sustaining >10% Spotify Save Rate, keeping Meta Ads CPA under $0.20 USD, scaling Active Audience, capturing 500+ superfan emails, and selling out two 200-cap club dates).',
            'Inside this final chapter’s Practical Lab, every module completed across Chapters 1 through 8 automatically assembles into your unified **Executive Strategic Plan & EPK PDF**, ready to align your bandmates, pitch sponsors, or attach to cultural grant applications.',
          ],
        },
      },
    ],
    commonMistakes: {
      es: [
        'Usar samples o fragmentos de otras canciones sin licencia legal ("uncleared samples"), lo que descalifica automáticamente la canción de cualquier oportunidad de Sincronización (Sync) para cine, series o publicidad.',
        'Depender en un 100% de micro-regalías de Spotify sin desarrollar show en vivo vendible, merch directo, cobro en SCD ni base de datos propia.',
        'Lanzar un single aislado con entusiasmo y luego desaparecer 11 meses sin plan anual, obligando al algoritmo y a la audiencia a empezar desde cero cada vez.',
      ],
      en: [
        'Using uncleared samples from third-party records, which immediately disqualifies your track from any Sync Licensing placement in film, TV, or commercials.',
        'Relying 100% on micro-streaming payouts while neglecting live ticket draw, direct merch, PRO registrations, and owned fan emails.',
        'Releasing one isolated single and disappearing for 11 months without an annual calendar, forcing algorithmic momentum back to zero every year.',
      ],
    },
    actionableSteps: {
      es: [
        'Redacta tus metas concretas a 6 y 12 meses en el Laboratorio Práctico de este capítulo y exporta tu Plan Estratégico Integral en PDF.',
        'Prepara tu carpeta "Sync-Ready" en la nube: cada canción con su WAV 24-bit principal, WAV Instrumental, metadatos embebidos en MP3 320kbps con datos de contacto en comentarios ID3 y Split Sheet firmado.',
        'Rinde la Evaluación Final de este Capítulo 9 para completar las 90 preguntas oficiales y desbloquear la descarga de tu Certificado Oficial del Instituto de las Artes de Chile.',
      ],
      en: [
        'Complete your 6-month and 12-month strategic milestones in the right-hand Lab and export your unified Strategic Plan PDF.',
        'Assemble a cloud "Sync-Ready" folder containing every track’s 24-bit Main WAV, Instrumental WAV, ID3-tagged MP3 (with contact info), and signed Split Sheet.',
        'Pass Chapter 9’s 10-question final evaluation (10/10) to complete all 90 official questions and unlock your downloadable Official Certificate.',
      ],
    },
    quiz: [
      {
        id: 1,
        question: {
          es: '¿Qué significa exactamente que una canción sea "One-Stop" (Ventanilla Única) para un supervisor musical de cine, series o publicidad?',
          en: 'What does it mean for a song to be "One-Stop" when pitching music supervisors for film, TV series, or commercials?',
        },
        options: {
          es: [
            'Que la canción solo puede sonar una vez en la historia y luego debe borrarse.',
            'Que una sola persona o entidad representa y tiene facultad legal inmediata para autorizar el 100% del Máster (Fonograma) y el 100% de la Composición (Publishing) sin depender de terceros.',
            'Que fue grabada en una sola toma sin edición en estudio.',
            'Que solo está disponible en una única plataforma de streaming.',
          ],
          en: [
            'The track can only be broadcast once before expiring.',
            'A single party controls or holds pre-authorized legal sign-off to clear 100% of BOTH the Master recording and 100% of the Publishing composition immediately.',
            'The song was recorded live in a single studio take.',
            'The track is exclusive to a single streaming platform.',
          ],
        },
        correctIndex: 1,
        explanation: {
          es: 'Las producciones audiovisuales trabajan contra reloj: poder firmar Máster y Sincronización Autoral en un solo documento sin perseguir a 6 editoras convierte al artista indie ordenado en opción prioritaria.',
          en: 'Film and ad productions face tight deadlines; clearing 100% of Master and Publishing in one signature gives organized indie artists a decisive edge.',
        },
      },
      {
        id: 2,
        question: {
          es: '¿Qué requisito técnico-musical piden casi siempre las agencias de publicidad y productoras de series al licenciar una canción para sincronización (Sync)?',
          en: 'Which technical audio deliverable do ad agencies and TV editors almost always require immediately alongside the main track for Sync placements?',
        },
        options: {
          es: [
            'La partitura escrita a mano en pergamino.',
            'La versión Instrumental exacta en alta calidad ("TV Track" / WAV 24-bit sin voz principal) y/o Stems para poder editar diálogos de actores encima sin choques de voz.',
            'Un archivo comprimido de WhatsApp en mono.',
            'Un videoclip grabado con dron.',
          ],
          en: [
            'Handwritten sheet music on parchment.',
            'The exact high-resolution Instrumental version ("TV Track" WAV without lead vocals) and/or Stems so editors can weave dialogue cleanly over the music.',
            'A mono voice note.',
            '4K drone footage.',
          ],
        },
        correctIndex: 1,
        explanation: {
          es: 'Si un supervisor necesita cerrar una escena hoy a las 18:00 hrs y no tienes exportado el WAV Instrumental del máster, perderás el contrato frente a otro artista que sí lo tenga listo.',
          en: 'Editors routinely dip vocals under actor dialogue; failing to deliver an exact Instrumental WAV on short notice kills sync placements instantly.',
        },
      },
      {
        id: 3,
        question: {
          es: '¿Por qué incluir un "sample" no autorizado de un disco famoso destruye la posibilidad de licenciar tu canción para una película o comercial?',
          en: 'Why does including an uncleared sample from another record immediately kill Sync Licensing opportunities?',
        },
        options: {
          es: [
            'Porque baja el volumen del bajo en televisión.',
            'Porque no posees la cadena de derechos ("Chain of Title") limpia al 100%, exponiendo a la productora audiovisual o marca a demandas millonarias por infracción de copyright.',
            'Porque las series no aceptan canciones con batería.',
            'Porque impide exportar el archivo en formato WAV.',
          ],
          en: [
            'Because it lowers bass response on television speakers.',
            'Because your Chain of Title is legally encumbered, exposing networks and brands to massive copyright infringement injunctions.',
            'Because TV shows prohibit drum loops.',
            'Because DAWs block WAV exports containing samples.',
          ],
        },
        correctIndex: 1,
        explanation: {
          es: 'Todo contrato de sincronización exige firmar una garantía de indemnidad declarando que la pista es 100% original o tiene todos sus samples licenciados por escrito.',
          en: 'Every sync agreement requires signing legal warranties and indemnities confirming 100% clean ownership free of unauthorized third-party samples.',
        },
      },
      {
        id: 4,
        question: {
          es: 'En una sincronización para una serie o película, además del pago inicial ("Upfront Sync Fee"), ¿qué es el ingreso "Backend" y cómo se asegura?',
          en: 'In a TV or streaming series sync placement, beyond the Upfront Sync Fee, what is "Backend" income and how is it secured?',
        },
        options: {
          es: [
            'Es la venta de entradas en la puerta del cine.',
            'Son las regalías de comunicación pública generadas cada vez que la serie/película se emite o reproduce, aseguradas verificando que tus datos autorales e IPI queden correctamente inscritos en el "Cue Sheet" (hoja de música) de la producción ante SCD/PROs.',
            'Es un descuento en futuras sesiones de masterización.',
            'Es el pago al director de fotografía.',
          ],
          en: [
            'Box office popcorn revenue.',
            'Ongoing public performance royalties generated whenever the show airs or streams, secured by ensuring your exact writer splits and IPI numbers are filed on the production’s official "Cue Sheet."',
            'A studio mastering discount.',
            'The cinematographer’s fee.',
          ],
        },
        correctIndex: 1,
        explanation: {
          es: 'En series exitosas transmitidas internacionalmente, las regalías de Backend recaudadas a través de Cue Sheets entre sociedades CISAC/SCD pueden superar incluso el pago inicial de sincronización.',
          en: 'On internationally syndicated or streamed series, Backend royalties collected via properly filed Cue Sheets frequently exceed the initial upfront sync fee.',
        },
      },
      {
        id: 5,
        question: {
          es: '¿Qué gran ventaja patrimonial ofrece financiar un disco o gira mediante Fondos Concursables públicos (como el Fondo de la Música en Chile o Ibermúsicas) frente a un contrato discográfico tradicional?',
          en: 'What major long-term equity advantage do public cultural grants (such as Chile’s Fondo de la Música or Ibermúsicas) offer compared to a traditional record label advance?',
        },
        options: {
          es: [
            'No exigen rendir boletas ni ejecutar el proyecto adjudicado.',
            'Son capitales no dilutivos y no recuperables contra regalías: financian la producción o circulación mientras el artista conserva el 100% de la propiedad perpetua de sus másters y derechos.',
            'Aseguran automáticamente el primer lugar en el ranking radial.',
            'Eximen de registrar las canciones en propiedad intelectual.',
          ],
          en: [
            'Grants require zero financial receipts or project execution.',
            'They provide non-dilutive, non-recoupable capital: funding recording or touring while the artist retains 100% permanent ownership of their masters and publishing.',
            'They guarantee #1 commercial radio airplay.',
            'They waive copyright laws.',
          ],
        },
        correctIndex: 1,
        explanation: {
          es: 'Cumpliendo rigurosamente la ejecución y rendición financiera del convenio, los fondos públicos permiten capitalizar activos fonográficos de alto nivel sin ceder porcentajes de tu catálogo.',
          en: 'Provided you execute and account for project deliverables properly, cultural grants build world-class catalog assets with zero royalty dilution or recoupable debt.',
        },
      },
      {
        id: 6,
        question: {
          es: '¿Por qué es fundamental formalizar tributariamente el proyecto artístico (ej. emisión de documentos tributarios / SpA de giro cultural)?',
          en: 'Why is formal tax and corporate registration (e.g., an SpA or LLC able to issue official invoices) critical as an artist scales?',
        },
        options: {
          es: [
            'Solo sirve para pagar más comisiones bancarias.',
            'Habilita facturar legalmente a festivales, municipalidades, marcas y agencias de publicidad, deducir costos reales de producción y cumplir requisitos de admisibilidad en fondos y mercados internacionales.',
            'Obliga a cambiar el género musical de la banda.',
            'Reemplaza la necesidad de usar distribuidora digital.',
          ],
          en: [
            'It serves no purpose other than paying bank fees.',
            'It enables legally invoicing festivals, municipalities, brands, and sync agencies, deducting legitimate production expenses, and qualifying for corporate/public grants.',
            'It forces the band to change musical genres.',
            'It replaces digital distribution.',
          ],
        },
        correctIndex: 1,
        explanation: {
          es: 'Grandes festivales, municipios y marcas corporativas no pueden pagar en efectivo informal; no poder emitir factura o documento tributario válido deja fuera al artista de los mejores cachets.',
          en: 'Festivals, brands, municipalities, and sync agencies cannot pay informal cash; lacking clean invoicing capability disqualifies artists from high-paying bookings.',
        },
      },
      {
        id: 7,
        question: {
          es: 'Al estructurar los indicadores (KPIs) de tu Plan Estratégico a 6 y 12 meses, ¿qué diferencia a un "KPI de Esfuerzo Controlable" frente a un "KPI de Resultado"?',
          en: 'When structuring 6- and 12-month Strategic Plan KPIs, how does a "Controllable Input KPI" differ from an "Outcome KPI"?',
        },
        options: {
          es: [
            'Son exactamente lo mismo.',
            'El KPI de Esfuerzo depende 100% de tu disciplina operativa semanal (ej. publicar 4 lanzamientos a tiempo T-28, grabar 4 reels/semana, enviar 15 pitches de booking), siendo la causa directa que empuja los KPIs de Resultado (oyentes, tickets vendidos, ingresos).',
            'Los KPIs de Esfuerzo los controla únicamente el algoritmo de TikTok.',
            'Solo importan los seguidores totales sin medir acciones semanales.',
          ],
          en: [
            'They are identical.',
            'Controllable Input KPIs depend 100% on your weekly operational discipline (e.g., hitting 4 T-28 release schedules, filming 4 hooks/week, sending 15 booking pitches), directly driving Outcome KPIs (streams, ticket sales, revenue).',
            'Input KPIs are controlled solely by social media algorithms.',
            'Only total follower counts matter.',
          ],
        },
        correctIndex: 1,
        explanation: {
          es: 'Los equipos profesionales gestionan sus semanas midiendo cumplimiento de inputs controlables y optimizando mediante métricas de conversión (CTR, Save Rate, CPA).',
          en: 'Executive teams govern weekly execution through controllable inputs while steering strategy via conversion ratios (CTR, Save Rate, CPA).',
        },
      },
      {
        id: 8,
        question: {
          es: 'En metadatos para enviar música a supervisores de sincronización (ej. en plataformas como Disco.ac o archivos MP3/WAV), ¿por qué jamás debes enviar pistas llamadas ` Mezcla_Final_v4_Master2.mp3 ` sin metadatos?',
          en: 'When pitching tracks to sync music supervisors, why must you never send files named `Final_Mix_v4_Master2.mp3` stripped of ID3 metadata?',
        },
        options: {
          es: [
            'Porque suena con menos agudos.',
            'Porque cuando el supervisor descarga cientos de pistas para probar en edición y meses después elige tu canción, si el archivo no lleva en su nombre e ID3 el Título, Artista, Titular y Correo/Teléfono de contacto, no sabrá a quién pagarle y elegirá otra pista.',
            'Porque los programas de edición de video solo abren nombres de una letra.',
            'Porque invalida el registro en INAPI.',
          ],
          en: [
            'Because it degrades high-frequency treble.',
            'Because supervisors download hundreds of temp tracks into editing timelines; if your file lacks clear Title, Artist, Ownership, and Contact Email/Phone embedded in filename and ID3 tags, they cannot locate you to license and pay you.',
            'Because video editing suites reject underscores.',
            'Because it voids trademark filings.',
          ],
        },
        correctIndex: 1,
        explanation: {
          es: 'Regla de oro en Sync: `Artista - Titulo (One-Stop - genero - BPM).mp3` con correo de contacto embebido en el campo Comentarios de los metadatos.',
          en: 'Sync golden rule: clean `Artist - Title (One-Stop - Mood/BPM)` filenames with full licensing contact email/phone embedded directly inside ID3 Comments.',
        },
      },
      {
        id: 9,
        question: {
          es: '¿Cuál es el beneficio acumulativo principal de sostener una cadencia constante (ej. un lanzamiento bien trabajado cada 6–8 semanas durante 12 meses) frente a lanzar un solo proyecto cada dos años?',
          en: 'What is the primary compounding benefit of maintaining a steady 6-to-8-week release cadence across 12 months versus dropping one project every two years?',
        },
        options: {
          es: [
            'Obliga a grabar canciones de peor calidad sin mezclar.',
            'Mantiene activas las cohortes de Audiencia Activa en Spotify for Artists, encadena Release Radar y Discover Weekly sin enfriar el perfil, nutre de narrativa fresca tus redes y multiplica oportunidades de prensa y shows todo el año.',
            'Reduce el porcentaje de comisión bancaria.',
            'Hace que las canciones antiguas dejen de sumar reproducciones.',
          ],
          en: [
            'It forces releasing unmixed demos.',
            'It keeps Spotify Active Audience warm year-round, chains Release Radar and Discover Weekly waves without algorithmic decay, fuels social storytelling, and creates continuous PR/touring hooks.',
            'It lowers bank wire fees.',
            'It freezes back-catalog streaming.',
          ],
        },
        correctIndex: 1,
        explanation: {
          es: 'El interés compuesto en la música opera por constancia: cada nuevo lanzamiento reactiva el catálogo anterior y retiene en el segmento activo a los oyentes ganados dos meses atrás.',
          en: 'Compounding momentum in modern music rewards consistency: each release reactivates back catalog while retaining newly acquired listeners inside your 28-day Active Audience.',
        },
      },
      {
        id: 10,
        question: {
          es: 'Síntesis Ejecutiva Final: ¿Qué define a un egresado certificado de Rumie Music Marketing Lab en su gestión profesional?',
          en: 'Final Executive Synthesis: What defines a certified graduate of Rumie Music Marketing Lab in professional practice?',
        },
        options: {
          es: [
            'Perseguir viralidad azarosa cediendo el 100% de sus derechos sin leer contratos ni medir retorno.',
            'Integrar identidad artística auténtica, propiedad intelectual blindada (Ley 17.336 / SCD / Split Sheets), lanzamientos planificados (T-28), adquisición medible en Meta Ads, dossier EPK ejecutivo y diversificación financiera sostenible.',
            'Comprar bots de reproducciones para inflar métricas superficiales.',
            'Depender exclusivamente de la suerte sin planificación anual.',
          ],
          en: [
            'Chasing random virality while signing away 100% of copyrights unread.',
            'Integrating authentic artistic brand worldbuilding, protected IP (Law 17.336 / PROs / Split Sheets), disciplined T-28 rollouts, Pixel-measured Meta Ads, executive EPK booking, and diversified 360° career sustainability.',
            'Purchasing bot streams to inflate vanity numbers.',
            'Relying purely on luck with zero financial or release planning.',
          ],
        },
        correctIndex: 1,
        explanation: {
          es: '¡Felicitaciones! Dominar simultáneamente el arte, los derechos legales, la data algorítmica y la estrategia comercial te posiciona en el 5% más preparado de la industria musical independiente.',
          en: 'Congratulations! Mastering creative branding, copyright law, algorithmic mechanics, and commercial strategy places you in the top 5% of modern music industry professionals.',
        },
      },
    ],
  },
];
