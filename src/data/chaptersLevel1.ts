import { ChapterData } from '../types';

export const CHAPTERS_LEVEL_1: ChapterData[] = [
  {
    id: 1,
    level: 1,
    levelLabel: {
      es: 'NIVEL I • MARCA Y AUDIENCIA',
      en: 'LEVEL I • BRAND & AUDIENCE',
    },
    shortTitle: {
      es: 'Industria Actual y Marca Artística',
      en: 'Modern Industry & Artist Brand',
    },
    title: {
      es: 'Ecosistema de la Industria Musical Actual y Arquitectura de Marca Artística',
      en: 'Modern Music Industry Ecosystem & Artist Brand Architecture',
    },
    subtitle: {
      es: 'De proyecto amateur a empresa cultural: cadena de valor, posicionamiento diferencial y universo narrativo.',
      en: 'From amateur project to cultural enterprise: value chain, differential positioning, and narrative universe.',
    },
    labTitle: {
      es: 'Constructor de Identidad Artística',
      en: 'Artist Identity Builder',
    },
    labDescription: {
      es: 'Define tu propuesta única de valor, arquetipo narrativo y biografía ejecutiva de impacto.',
      en: 'Define your unique value proposition, narrative archetype, and high-impact executive bio.',
    },
    sections: [
      {
        id: '1-1',
        heading: {
          es: '1. La Nueva Economía Musical: Atención, Catálogo y Comunidad Directa',
          en: '1. The New Music Economy: Attention, Catalog, and Direct Community',
        },
        paragraphs: {
          es: [
            'Según los reportes globales de IFPI, más del 67% de los ingresos de la música grabada provienen hoy del streaming por suscripción y financiado por publicidad. Sin embargo, cada día se suben entre 100.000 y 120.000 nuevas pistas a plataformas como Spotify, Apple Music y Amazon Music. En este escenario de hiper-oferta, publicar una gran canción sin arquitectura de marca equivale a inaugurar una tienda en medio del desierto.',
            'En la industria contemporánea, el artista independiente dejó de competir únicamente por acceso a estudios de grabación —hoy democratizados— para competir por retención de atención y pertenencia identitaria. Los proyectos que logran sostenibilidad económica operan como pequeñas empresas creativas donde la música grabada actúa simultáneamente como producto generador de regalías y como motor de adquisición hacia líneas de alto margen: conciertos en vivo, merchandising directo (D2F) y licencias de sincronización audiovisual (Sync).',
          ],
          en: [
            'According to global IFPI reports, over 67% of recorded music revenue now comes from subscription and ad-supported streaming. However, between 100,000 and 120,000 new tracks are uploaded every single day to DSPs like Spotify, Apple Music, and Amazon Music. In this hyper-supply landscape, releasing a great song without brand architecture is equivalent to opening a flagship store in the middle of an unmarked desert.',
            'In the contemporary industry, independent artists no longer compete merely for studio access—which technology has democratized—but for attention retention and identity belonging. Financially sustainable acts operate as agile creative enterprises where recorded music serves simultaneously as a royalty-bearing asset and an acquisition engine driving high-margin verticals: live touring, direct-to-fan (D2F) merchandise, and audiovisual sync licensing.',
          ],
        },
        table: {
          caption: {
            es: 'Comparativa Estructural: Modelo Tradicional Siglo XX vs. Artista-Empresa Independiente Actual',
            en: 'Structural Comparison: 20th Century Traditional Model vs. Modern Independent Artist-Enterprise',
          },
          headers: {
            es: ['Dimensión Estratégica', 'Modelo Discográfico Clásico', 'Modelo Artista-Empresa Actual'],
            en: ['Strategic Dimension', 'Classic Major Label Model', 'Modern Artist-Enterprise Model'],
          },
          rows: {
            es: [
              ['Propiedad del Máster', 'Cesión perpetua al sello (80–85% sello)', '100% propiedad del artista o licencia temporal'],
              ['Canal de Descubrimiento', 'Radio FM, TV abierta y prensa impresa', 'Video corto vertical, algoritmos DSP y comunidades nicho'],
              ['Datos de la Audiencia', 'Opacos (controlados por intermediarios)', 'Propios (Spotify for Artists, Pixel Meta, lista de correo/CRM)'],
              ['Umbral de Inversión Inicial', 'USD $30.000+ ($28.8M CLP) en estudio y fábrica', 'USD $800 – $3.500 ($760.000 – $3.3M CLP) por ciclo de single'],
            ],
            en: [
              ['Master Ownership', 'Perpetual assignment to label (80–85% label)', '100% artist ownership or fixed-term licensing'],
              ['Discovery Channel', 'FM Radio, broadcast TV, print press', 'Short-form vertical video, DSP algorithms, niche communities'],
              ['Audience Data', 'Opaque (held by intermediaries)', 'First-party (Spotify for Artists, Meta Pixel, email/CRM list)'],
              ['Initial Investment Threshold', 'USD $30,000+ ($28.8M CLP) studio & pressing', 'USD $800 – $3,500 ($760,000 – $3.3M CLP) per single cycle'],
            ],
          },
        },
      },
      {
        id: '1-2',
        heading: {
          es: '2. Propuesta Única de Valor (PUV) y Posicionamiento por Contraste',
          en: '2. Unique Value Proposition (UVP) and Contrast Positioning',
        },
        paragraphs: {
          es: [
            'Uno de los errores más costosos en el desarrollo artístico emergente es describir el proyecto como "música versátil sin etiquetas que mezcla de todo". Tanto el cerebro humano como los algoritmos de recomendación (como el sistema BaRT de Spotify) necesitan anclas semánticas claras para clasificar y recomendar a un artista nuevo.',
            'Tu Propuesta Única de Valor (PUV) responde en una sola oración ejecutiva tres preguntas: ¿Qué territorio sonoro habitas? ¿Con qué elemento inesperado lo cruzas? ¿Qué emoción o estado mental despiertas en quien te escucha? Por ejemplo, proyectos chilenos y latinoamericanos que exportan su catálogo con éxito combinan una raíz reconocible (indie pop, urbano alternativo, neo-folclore, electrónica orgánica) con un imaginario estético inconfundible.',
          ],
          en: [
            'One of the costliest mistakes in emerging artist development is describing a project as "genre-less versatile music that blends everything." Both human cognition and recommendation algorithms (such as Spotify’s BaRT system) require clear semantic anchors to classify and recommend a new artist.',
            'Your Unique Value Proposition (UVP) answers three questions in a single executive sentence: What sonic territory do you inhabit? What unexpected element do you cross-pollinate it with? What specific emotional state do you unlock for the listener? Successful independent Latin American exports consistently fuse a recognizable sonic root (indie synthpop, alt-urban, neo-folk, organic electronica) with an unmistakable visual world.',
          ],
        },
        financialBox: {
          title: {
            es: 'Referencia Presupuestaria Real: Capital Semilla de Identidad Visual (Chile / LatAm)',
            en: 'Real Budget Benchmark: Visual Identity Seed Capital (Chile / LatAm)',
          },
          content: {
            es: 'Un paquete profesional de dirección creativa para un ciclo anual de 4 singles (sesión fotográfica matriz de 30 fotos editadas, manual tipográfico/cromático, plantillas de portadas y 4 visualizers/canvases para Spotify) oscila entre $350.000 y $950.000 CLP (USD $365 – $990). Producir todos los activos visuales en una sola jornada reduce hasta un 55% el costo unitario por lanzamiento frente a contratar sesiones aisladas.',
            en: 'A professional creative direction package for an annual 4-single cycle (master photoshoot with 30 graded photos, typographic/color system, cover templates, and 4 Spotify canvases/visualizers) ranges between $350,000 and $950,000 CLP (USD $365 – $990). Batch-producing all visual assets in a single production day reduces per-release unit cost by up to 55% compared to isolated shoots.',
          },
        },
      },
      {
        id: '1-3',
        heading: {
          es: '3. Arquetipos Narrativos y Construcción de Universo Estético (Worldbuilding)',
          en: '3. Narrative Archetypes and Aesthetic Worldbuilding',
        },
        paragraphs: {
          es: [
            'En el branding musical de alto nivel utilizamos arquetipos narrativos (basados en la psicología analítica aplicada a marcas culturales) para garantizar coherencia entre sonido, vestuario, fotografía, tipografía y tono de voz en redes sociales. Una audiencia no compra únicamente frecuencias de audio; se suscribe a una cosmovisión que valida su propia identidad.',
            'Cuando defines un Universo Estético ("Worldbuilding"), estableces reglas fijas: una paleta de 2 a 3 colores dominantes para toda la era o EP, un grano o textura fotográfica recurrente (ej. 35mm nocturno, brutalismo urbano o calidez acústica campestre) y un vocabulario propio para referirte a tu comunidad.',
          ],
          en: [
            'In executive music branding, narrative archetypes (grounded in analytical psychology applied to cultural brands) ensure cohesion across sound design, wardrobe, photography, typography, and social voice. Audiences do not merely consume audio frequencies; they subscribe to a worldview that validates their own identity.',
            'When building an Aesthetic Universe ("Worldbuilding"), you establish consistent constraints: a 2-to-3 color palette governing the entire EP/album era, a recurring photographic texture (e.g., nocturnal 35mm grain, urban brutalism, or warm acoustic minimalism), and specific community rituals.',
          ],
        },
        bullets: {
          title: {
            es: 'Cuatro Arquetipos Dominantes en la Música Independiente Contemporánea',
            en: 'Four Dominant Archetypes in Contemporary Independent Music',
          },
          items: {
            es: [
              'El Rebelde / Forajido: Ruptura de normas, crudeza sonora, estética contracultural (Punk, Trap duro, Industrial, Rock garage).',
              'El Explorador / Nostálgico: Búsqueda de libertad, paisajes emocionales, viajes nocturnos (Indie Rock, Synthwave, Dreampop, Folk de autor).',
              'El Amante / Íntimo: Vulnerabilidad radical, confesión en primera persona, conexión piel a piel (R&B alternativo, Cantautor, Pop de dormitorio).',
              'El Mago / Visionario: Transformación sensorial, vanguardia tecnológica y conceptual (Electrónica experimental, Art-Pop, Neo-Psicodelia).',
            ],
            en: [
              'The Outlaw / Rebel: Norm-breaking, sonic rawness, countercultural posture (Punk, Hard Trap, Industrial, Garage Rock).',
              'The Explorer / Nostalgic: Search for freedom, emotional landscapes, midnight drives (Indie Rock, Synthwave, Dreampop, Singer-Songwriter Folk).',
              'The Lover / Intimate: Radical vulnerability, first-person confession, close proximity (Alt-R&B, Bedroom Pop, Acoustic Balladry).',
              'The Magician / Visionary: Sensory transformation, technological and conceptual avant-garde (Experimental Electronica, Art-Pop, Neo-Psychedelia).',
            ],
          },
        },
      },
      {
        id: '1-4',
        heading: {
          es: '4. Auditoría de Presencia Digital y Biografía Ejecutiva ("Elevator Pitch")',
          en: '4. Digital Footprint Audit and Executive Bio ("Elevator Pitch")',
        },
        paragraphs: {
          es: [
            'Curadores editoriales de Spotify, periodistas musicales, programadores de festivales y supervisores de sincronización dedican menos de 15 segundos a evaluar la primera impresión digital de un proyecto. Si tu nombre artístico es idéntico al de otros ocho artistas en distribuidoras digitales, corres el riesgo crítico de mapeo cruzado ("cross-mapping"), donde tu single aparece en el perfil equivocado y contamina tus datos algorítmicos.',
            'Además, todo proyecto profesional requiere tres versiones de biografía listas en su carpeta maestra: una Micro-Bio de 120 a 150 caracteres para cabeceras de Instagram, TikTok y pitch rápido; una Bio Ejecutiva de 1 párrafo (80–100 palabras) centrada en sonido actual e hitos verificables; y una Bio Extendida de 250 palabras para dossieres de prensa (EPK) y postulaciones a fondos públicos como el Fondo de la Música en Chile.',
          ],
          en: [
            'Spotify editorial curators, music journalists, festival talent buyers, and sync supervisors spend under 15 seconds evaluating an artist’s initial digital footprint. If your artist name is identical to eight existing profiles on DSPs, you face severe "cross-mapping" risk—where your single lands on someone else’s artist page and corrupts your algorithmic profile.',
            'Every professional act must maintain three synchronized bio tiers in its master folder: a 120–150 character Micro-Bio for Instagram/TikTok headers and instant pitches; a 1-paragraph Executive Bio (80–100 words) focused on current sound and verifiable milestones; and an Extended 250-word Bio for press kits (EPK) and cultural grant applications.',
          ],
        },
      },
    ],
    commonMistakes: {
      es: [
        'Elegir un nombre artístico sin verificar disponibilidad previa en Spotify, Apple Music, dominios web (.cl / .com) y registro de marca comercial en INAPI (Clase 41).',
        'Cambiar radicalmente de estética visual y género musical en cada sencillo sin haber consolidado primero una audiencia base reconocible.',
        'Redactar biografías llenas de clichés biográficos infantiles ("desde muy pequeño sintió pasión por la música") en lugar de comunicar propuesta sonora actual e hitos concretos.',
      ],
      en: [
        'Choosing a stage name without checking prior availability across Spotify, Apple Music, web domains, and trademark registries (Class 41 for entertainment services).',
        'Drastically changing visual aesthetics and musical genre on every single before consolidating a recognizable core audience.',
        'Writing bios filled with childhood clichés ("passionate about music since age five") instead of communicating current sonic identity and concrete achievements.',
      ],
    },
    actionableSteps: {
      es: [
        'Verifica hoy tu nombre artístico en buscadores de DSPs y consulta antecedentes marcarios en Clase 41 (servicios de entretenimiento y presentaciones musicales).',
        'Completa en el Laboratorio Práctico (columna derecha) tu Propuesta Única de Valor, tu Arquetipo y tu Micro-Bio de hasta 150 caracteres.',
        'Unifica la foto de perfil (avatar de alto contraste legible en 40x40 píxeles) y el enlace inteligente (Smart Link) en todas tus cuentas oficiales.',
      ],
      en: [
        'Audit your artist name across DSP search engines and Class 41 trademark registries (music entertainment and live performance services).',
        'Complete your Unique Value Proposition, Archetype, and 150-character Micro-Bio inside the Practical Lab in the right column.',
        'Unify your profile avatar (high-contrast portrait legible at 40x40 pixels) and Smart Link across every official social channel.',
      ],
    },
    quiz: [
      {
        id: 1,
        question: {
          es: '¿Cuál es la función estratégica principal de la música grabada dentro del modelo actual de "Artista-Empresa Independiente"?',
          en: 'What is the primary strategic role of recorded music within the modern "Independent Artist-Enterprise" model?',
        },
        options: {
          es: [
            'Servir únicamente como material promocional gratuito renunciando a cobrar derechos fonográficos y autorales.',
            'Operar simultáneamente como activo generador de regalías de catálogo y como motor de adquisición hacia verticales de alto margen (shows en vivo, merch D2F y sync).',
            'Reemplazar por completo la necesidad de realizar presentaciones en vivo o construir comunidad propia.',
            'Garantizar ingresos fijos mensuales idénticos sin importar el número de reproducciones o retención de audiencia.',
          ],
          en: [
            'Serving purely as free promotional material while waiving master and publishing royalties.',
            'Operating simultaneously as a royalty-bearing catalog asset and an acquisition engine for high-margin verticals (live shows, D2F merch, and sync).',
            'Completely replacing the need for live touring or direct community ownership.',
            'Guaranteeing fixed monthly income regardless of stream volume or audience retention.',
          ],
        },
        correctIndex: 1,
        explanation: {
          es: 'En la economía musical moderna, el catálogo grabado genera flujo continuo de regalías (máster y editorial) y al mismo tiempo nutre el embudo hacia ingresos de alto margen unitario como boletería, merchandising directo y sincronizaciones.',
          en: 'In the modern music economy, recorded catalog generates ongoing master/publishing royalties while fueling the funnel toward high-margin unit economics like ticketing, D2F merchandise, and sync licensing.',
        },
      },
      {
        id: 2,
        question: {
          es: '¿Por qué describir un proyecto emergente como "música sin género para todo el mundo" perjudica su crecimiento en plataformas de streaming?',
          en: 'Why does describing an emerging act as "genre-less music for everyone" hurt its growth on streaming platforms?',
        },
        options: {
          es: [
            'Porque las distribuidoras digitales prohíben subir canciones que mezclen más de dos instrumentos.',
            'Porque tanto la audiencia humana como los algoritmos de recomendación requieren anclas semánticas y sonoras claras para clasificar y sugerir el proyecto a oyentes afines.',
            'Porque Spotify cobra una tarifa adicional por cada subgénero declarado en los metadatos.',
            'Porque impide registrar la obra en sociedades de gestión colectiva.',
          ],
          en: [
            'Because digital distributors prohibit uploading songs that blend more than two instruments.',
            'Because both human listeners and recommendation algorithms require clear semantic and sonic anchors to classify and suggest the project to matching audiences.',
            'Because Spotify charges an extra fee for each subgenre declared in metadata.',
            'Because it prevents registering the composition with Performing Rights Organizations.',
          ],
        },
        correctIndex: 1,
        explanation: {
          es: 'Los motores algorítmicos y los curadores editoriales necesitan contexto sonoro preciso y afinidad con escenas existentes para conectar la canción con los primeros clústeres de oyentes con alta tasa de guardado.',
          en: 'Algorithmic engines and editorial curators need clear sonic context and scene affinity to match a track with initial listener clusters that exhibit high save rates.',
        },
      },
      {
        id: 3,
        question: {
          es: '¿Qué riesgo técnico ocurre en Spotify y Apple Music cuando eliges un nombre artístico genérico ya utilizado por múltiples proyectos?',
          en: 'What technical risk occurs on Spotify and Apple Music when you choose a generic artist name already used by multiple acts?',
        },
        options: {
          es: [
            'Cancelación automática del código ISRC a nivel internacional.',
            'Mapeo cruzado ("cross-mapping"), provocando que tu lanzamiento aparezca en el perfil de otro artista y contamine tus datos algorítmicos.',
            'Reducción del 50% en la tasa de pago por reproducción de la plataforma.',
            'Bloqueo permanente de la cuenta bancaria asociada a la distribuidora.',
          ],
          en: [
            'Automatic international cancellation of the ISRC code.',
            'Cross-mapping, causing your release to land on another artist’s profile and corrupting your algorithmic data.',
            'A 50% reduction in the platform’s per-stream payout rate.',
            'Permanent freezing of the bank account linked to your distributor.',
          ],
        },
        correctIndex: 1,
        explanation: {
          es: 'El cross-mapping asigna erróneamente fonogramas a perfiles homónimos, haciendo perder el pitch editorial y distorsionando la sección "Fans Also Like" y el Release Radar.',
          en: 'Cross-mapping mistakenly assigns recordings to homonymous profiles, breaking editorial pitches and distorting "Fans Also Like" and Release Radar targeting.',
        },
      },
      {
        id: 4,
        question: {
          es: 'En propiedad industrial chilena (INAPI) e internacional (Clasificación de Niza), ¿en qué clase se protege habitualmente el nombre de una banda o proyecto musical para shows en vivo y entretenimiento?',
          en: 'Under Chilean (INAPI) and international trademark law (Nice Classification), under which class is a band or artist name primarily registered for live performances and entertainment services?',
        },
        options: {
          es: [
            'Clase 12 (Vehículos y transporte terrestre).',
            'Clase 41 (Servicios de educación, esparcimiento, entretenimiento y presentaciones musicales en vivo).',
            'Clase 05 (Productos farmacéuticos y sanitarios).',
            'Clase 36 (Seguros y negocios financieros).',
          ],
          en: [
            'Class 12 (Vehicles and land transport).',
            'Class 41 (Education, entertainment services, cultural activities, and live musical performances).',
            'Class 05 (Pharmaceutical and sanitary preparations).',
            'Class 36 (Insurance and financial affairs).',
          ],
        },
        correctIndex: 1,
        explanation: {
          es: 'La Clase 41 de la Clasificación Internacional de Niza ampara los servicios de entretenimiento y actuaciones musicales en vivo (a menudo complementada con Clase 9 para grabaciones descargables/fonogramas y Clase 25 para vestuario/merch).',
          en: 'Nice Classification Class 41 covers entertainment services and live musical performances (often paired with Class 9 for downloadable recordings and Class 25 for apparel/merch).',
        },
      },
      {
        id: 5,
        question: {
          es: '¿Qué ventaja financiera aporta producir los activos fotográficos y visuales de una era completa (3–4 singles) en una sola jornada planificada?',
          en: 'What financial advantage comes from batch-producing photographic and visual assets for an entire era (3–4 singles) in a single planned shoot day?',
        },
        options: {
          es: [
            'Elimina la obligación de entregar portadas en formato cuadrado a la distribuidora.',
            'Reduce hasta en un 50–55% el costo unitario por lanzamiento y asegura coherencia estética (Worldbuilding) durante todo el ciclo.',
            'Duplica automáticamente las regalías editoriales pagadas por SCD.',
            'Exime al artista de firmar cesiones de derechos de imagen con el fotógrafo.',
          ],
          en: [
            'It eliminates the requirement to submit square cover art to digital distributors.',
            'It reduces per-release unit cost by up to 50–55% while ensuring aesthetic cohesion (Worldbuilding) across the entire release cycle.',
            'It automatically doubles publishing royalties collected by PROs.',
            'It exempts the artist from signing image rights releases with the photographer.',
          ],
        },
        correctIndex: 1,
        explanation: {
          es: 'Concentrar arriendo de locación, iluminación, estilismo y jornada de cámara en un día maestro optimiza el presupuesto en CLP/USD y garantiza continuidad visual entre lanzamientos.',
          en: 'Consolidating location rental, lighting, styling, and camera crew into one master production day optimizes budget and guarantees visual continuity across releases.',
        },
      },
      {
        id: 6,
        question: {
          es: '¿Cuáles son los tres componentes esenciales que debe responder una Propuesta Única de Valor (PUV) musical efectiva?',
          en: 'What three essential components must an effective musical Unique Value Proposition (UVP) answer?',
        },
        options: {
          es: [
            'Marca de micrófono usado, año de nacimiento del vocalista y ciudad donde se masterizó.',
            'Territorio sonoro base, elemento diferenciador o cruce inesperado, y emoción/estado mental que genera en el oyente.',
            'Precio de la entrada, costo del estudio y nombre del distribuidor digital.',
            'Listado completo de escalas armónicas, compás métrico y frecuencia de muestreo.',
          ],
          en: [
            'Microphone brand used, vocalist birth year, and mastering city.',
            'Core sonic territory, differentiating crossover element, and the emotional/mental state unlocked for the listener.',
            'Ticket price, studio hourly rate, and digital distributor name.',
            'Complete list of harmonic scales, time signature, and sample rate.',
          ],
        },
        correctIndex: 1,
        explanation: {
          es: 'Una PUV ejecutiva articula con precisión el ancla de género, el factor diferencial memorable y la recompensa emocional que experimenta la audiencia.',
          en: 'An executive UVP concisely articulates the genre anchor, the memorable differentiating factor, and the emotional reward experienced by the listener.',
        },
      },
      {
        id: 7,
        question: {
          es: 'En una biografía ejecutiva destinada a prensa musical o curadores de playlists, ¿qué enfoque resulta profesional y efectivo?',
          en: 'In an executive bio aimed at music press or playlist curators, which approach is professional and effective?',
        },
        options: {
          es: [
            'Relatar cronológicamente la infancia del artista desde el jardín infantil sin mencionar su música actual.',
            'Presentar en el primer párrafo la identidad sonora actual, referentes estéticos claros, ciudad de origen e hitos verificables del proyecto.',
            'Escribir en mayúsculas sostenidas afirmando que es "la banda más revolucionaria de la historia mundial".',
            'Enviar un documento de 8 páginas sin enlaces de escucha directa.',
          ],
          en: [
            'Chronologically narrating the artist’s childhood starting in kindergarten without mentioning current music.',
            'Presenting in the opening paragraph the current sonic identity, clear aesthetic coordinates, home city, and verifiable milestones.',
            'Writing in all-caps claiming to be "the most revolutionary band in world history."',
            'Sending an 8-page text document with zero direct streaming links.',
          ],
        },
        correctIndex: 1,
        explanation: {
          es: 'Los editores y programadores trabajan bajo alta presión de tiempo: necesitan entender en los primeros 10 segundos cómo suena el proyecto hoy y qué tracción verificable respalda el lanzamiento.',
          en: 'Editors and talent buyers work under tight time constraints: they must grasp within 10 seconds how the project sounds today and what verifiable traction backs the release.',
        },
      },
      {
        id: 8,
        question: {
          es: '¿Qué significa construir "Worldbuilding" (Universo Estético) alrededor de un lanzamiento o álbum?',
          en: 'What does aesthetic "Worldbuilding" around an EP or album cycle entail?',
        },
        options: {
          es: [
            'Diseñar un sistema coherente de paleta cromática, fotografía, tipografía, vestuario y narrativa que haga reconocible al artista incluso sin activar el audio.',
            'Contratar obligatoriamente animación 3D de presupuesto cinematográfico para cada historia de Instagram.',
            'Publicar contenido político o deportivo ajeno al proyecto para ganar comentarios polémicos.',
            'Ocultar el rostro del artista y eliminar todos los textos de las redes sociales.',
          ],
          en: [
            'Designing a cohesive system of color palette, photography, typography, wardrobe, and narrative that makes the artist recognizable even with audio muted.',
            'Mandatorily hiring blockbuster-budget 3D animation for every Instagram story.',
            'Posting unrelated political or sports controversies just to farm comments.',
            'Hiding the artist’s face and deleting all text across social profiles.',
          ],
        },
        correctIndex: 0,
        explanation: {
          es: 'El Worldbuilding alinea estímulos visuales y narrativos bajo reglas estéticas consistentes, logrando reconocimiento instantáneo en el feed antes incluso de que el usuario escuche el primer segundo.',
          en: 'Worldbuilding aligns visual and narrative cues under consistent aesthetic rules, achieving instant feed recognition before the user even hears the first second of audio.',
        },
      },
      {
        id: 9,
        question: {
          es: '¿Cuál es la extensión óptima recomendada para una Micro-Bio de cabecera en perfiles sociales y pitches rápidos?',
          en: 'What is the recommended optimal length for a profile header Micro-Bio and rapid pitches?',
        },
        options: {
          es: [
            'Entre 1.500 y 2.000 palabras.',
            'Entre 120 y 150 caracteres, sintetizando identidad sonora, origen y llamada a la acción hacia el lanzamiento activo.',
            'Exactamente 3 caracteres compuestos solo por emojis.',
            'Más de 10 párrafos con todos los créditos técnicos de masterización.',
          ],
          en: [
            'Between 1,500 and 2,000 words.',
            'Between 120 and 150 characters, synthesizing sonic identity, origin, and a clear call-to-action toward the active release.',
            'Exactly 3 characters consisting solely of emojis.',
            'Over 10 paragraphs listing every technical mastering credit.',
          ],
        },
        correctIndex: 1,
        explanation: {
          es: 'Las biografías de perfil en Instagram y TikTok tienen límites estrictos cercanos a 150 caracteres; condensar propuesta sonora y CTA maximiza la conversión de visitantes del perfil hacia el Smart Link.',
          en: 'Instagram and TikTok profile bios impose strict ~150-character limits; condensing sonic identity and a CTA maximizes profile-visitor conversion to your Smart Link.',
        },
      },
      {
        id: 10,
        question: {
          es: 'En el modelo de Artista-Empresa, ¿por qué los datos propios ("First-Party Data" como correos electrónicos o píxel web) superan en seguridad al alcance orgánico puro en una red social?',
          en: 'In the Artist-Enterprise model, why does First-Party Data (such as email lists or web pixel audiences) provide greater security than pure organic reach on a single social network?',
        },
        options: {
          es: [
            'Porque las redes sociales nunca modifican sus algoritmos de distribución.',
            'Porque el activo de contacto pertenece directamente al artista, permitiéndole activar preventas de tickets o merch sin depender de caídas algorítmicas o bloqueos de plataformas terceras.',
            'Porque tener correos electrónicos duplica automáticamente el pago por stream en Apple Music.',
            'Porque reemplaza la necesidad de distribuir la música en plataformas de streaming.',
          ],
          en: [
            'Because social networks never alter their distribution algorithms.',
            'Because the contact asset belongs directly to the artist, enabling direct ticket or merch presales without relying on fluctuating algorithms or third-party platform bans.',
            'Because collecting emails automatically doubles Apple Music per-stream payouts.',
            'Because it replaces the need to distribute music to streaming platforms.',
          ],
        },
        correctIndex: 1,
        explanation: {
          es: 'Las plataformas sociales son terrenos arrendados sujetos a cambios bruscos de alcance; la base de datos directa (CRM, correo, audiencias personalizadas) es un activo patrimonial del artista.',
          en: 'Social platforms are rented land subject to sudden reach drops; first-party databases (CRM, email, custom pixel audiences) are owned equity assets of the artist.',
        },
      },
    ],
  },
  {
    id: 2,
    level: 1,
    levelLabel: {
      es: 'NIVEL I • MARCA Y AUDIENCIA',
      en: 'LEVEL I • BRAND & AUDIENCE',
    },
    shortTitle: {
      es: 'Público Objetivo y Nicho Musical',
      en: 'Target Audience & Musical Niche',
    },
    title: {
      es: 'Segmentación Psicográfica, Nichos Culturales y Economía de Superfans',
      en: 'Psychographic Segmentation, Cultural Niches & the Superfan Economy',
    },
    subtitle: {
      es: 'Cómo perfilar a tu oyente ideal, dominar micro-escenas rentables y entrenar el grafo de similitud algorítmica.',
      en: 'How to profile your ideal listener, dominate profitable micro-scenes, and train the algorithmic similarity graph.',
    },
    labTitle: {
      es: 'Perfilador de Oyente Ideal (Fan Persona)',
      en: 'Ideal Listener Profiler (Fan Persona)',
    },
    labDescription: {
      es: 'Construye el mapa demográfico, psicográfico y de artistas referentes ("Fans Also Like") de tu proyecto.',
      en: 'Build the demographic, psychographic, and "Fans Also Like" reference artist map for your project.',
    },
    sections: [
      {
        id: '2-1',
        heading: {
          es: '1. Demografía vs. Psicografía: Por Qué "Hombres y Mujeres de 18 a 65 Años" No Es un Segmento',
          en: '1. Demographics vs. Psychographics: Why "Adults 18 to 65" Is Not a Segment',
        },
        paragraphs: {
          es: [
            'La segmentación demográfica básica (edad, género, país, nivel de ingresos) describe quién es el oyente por fuera, pero no explica por qué guarda una canción a las dos de la madrugada ni por qué paga $18.000 CLP (USD $19) por un ticket de club. En marketing musical avanzado trabajamos con segmentación psicográfica: valores, subculturas, hábitos de consumo cultural, estética afín y momentos cotidianos de escucha ("moods & moments").',
            'Dos personas de 24 años que viven en Providencia o Ñuñoa (Santiago) o en la Colonia Roma (CDMX) tienen la misma demografía exacta, pero una consume reggaetón de estadio y gimnasios mientras la otra colecciona cassettes de post-punk, asiste a ciclos de cine independiente y lee fanzines. Definir tu Fan Persona exige retratar con bisturí a una persona real con referentes culturales cruzados.',
          ],
          en: [
            'Basic demographic segmentation (age, gender, country, income bracket) describes who a listener is on paper, but fails to explain why they save a track at 2:00 AM or spend $19 USD ($18,000 CLP) on a club ticket. Advanced music marketing relies on psychographic segmentation: values, subcultures, cultural consumption habits, aesthetic affinities, and listening moments.',
            'Two 24-year-olds living in the same neighborhood share identical demographics, yet one consumes stadium reggaeton at the gym while the other collects post-punk vinyl, attends indie film screenings, and frequents boutique venues. Defining your Fan Persona requires profiling a concrete human archetype with cross-cultural touchpoints.',
          ],
        },
      },
      {
        id: '2-2',
        heading: {
          es: '2. La Pirámide de Audiencia y la Regla de los 1.000 Superfans Verdaderos',
          en: '2. The Audience Pyramid and the 1,000 True Superfans Economics',
        },
        paragraphs: {
          es: [
            'No todos los oyentes mensuales en Spotify valen lo mismo para la viabilidad financiera de una carrera. En los paneles de Spotify for Artists, la audiencia se divide en Audiencia Activa (quienes buscan tu perfil, guardan tus temas y los agregan a sus propias playlists) y Audiencia Programada/Pasiva (quienes te escucharon de fondo en una playlist editorial o algorítmica sin mirar siquiera tu nombre).',
            'Un proyecto independiente que cultiva apenas 1.000 Superfans verdaderos dispuestos a invertir un promedio anual de $65.000 CLP (USD $68) entre dos conciertos al año, una polera o vinilo y streaming activo, genera $65.000.000 CLP brutos anuales (~USD $67.700): una cifra equivalente a necesitar más de 22 millones de reproducciones pasivas al año únicamente en Spotify.',
          ],
          en: [
            'Not all monthly listeners hold equal weight for career sustainability. Inside Spotify for Artists, audiences split into Active Audience (listeners who intentionally seek out your profile, save tracks, and add them to personal playlists) and Programmed/Passive Audience (listeners who hear a track passively in background playlists without registering the artist’s name).',
            'An independent project cultivating just 1,000 True Superfans willing to spend an annual average of $68 USD ($65,000 CLP) across two club shows, one merch item/vinyl, and active streaming generates ~$68,000 USD ($65,000,000 CLP) in gross annual revenue—equivalent to needing over 22 million passive streams per year on Spotify alone.',
          ],
        },
        table: {
          caption: {
            es: 'Niveles de Compromiso de Audiencia y Valor Económico Anual por Fan (ARPU)',
            en: 'Audience Engagement Tiers and Annual Revenue Per User (ARPU)',
          },
          headers: {
            es: ['Nivel del Embudo', 'Comportamiento Observable', 'Ingreso Anual Estimado / Fan', 'Objetivo Táctico'],
            en: ['Funnel Tier', 'Observable Behavior', 'Est. Annual Revenue / Fan', 'Tactical Goal'],
          },
          rows: {
            es: [
              ['1. Oyente Casual / Pasivo', 'Escucha en playlist de terceros o scroll en TikTok', '$15 – $80 CLP (USD $0.02 – $0.08)', 'Captar atención y lograr clic/guardado'],
              ['2. Oyente Recurrente (Activo)', 'Guarda canciones, sigue en Spotify e IG', '$1.200 – $4.500 CLP (USD $1.25 – $4.70)', 'Nutrir con contenido semanal y storytelling'],
              ['3. Fan Comprometido', 'Compra entradas a shows locales y comparte lanzamientos', '$18.000 – $40.000 CLP (USD $19 – $42)', 'Capturar correo/WhatsApp VIP y preventas'],
              ['4. Superfan / Mecenas', 'Compra tickets VIP, vinilos, merch y viaja a shows', '$65.000 – $150.000+ CLP (USD $68 – $155+)', 'Ediciones limitadas, experiencias y pertenencia'],
            ],
            en: [
              ['1. Casual / Passive Listener', 'Streams via third-party playlist or TikTok scroll', 'USD $0.02 – $0.08 ($15 – $80 CLP)', 'Capture attention and trigger save/click'],
              ['2. Active Returning Listener', 'Saves tracks, follows on Spotify & IG', 'USD $1.25 – $4.70 ($1,200 – $4,500 CLP)', 'Nurture via weekly content & storytelling'],
              ['3. Engaged Fan', 'Buys local show tickets and shares releases', 'USD $19 – $42 ($18,000 – $40,000 CLP)', 'Capture email/VIP channel & presales'],
              ['4. Superfan / Patron', 'Buys VIP tickets, vinyl, merch, attends multiple dates', 'USD $68 – $155+ ($65,000 – $150,000+ CLP)', 'Limited drops, close access, belonging'],
            ],
          },
        },
      },
      {
        id: '2-3',
        heading: {
          es: '3. Filtrado Colaborativo y la Matriz "Fans Also Like" (Artistas Similares)',
          en: '3. Collaborative Filtering and the "Fans Also Like" Matrix',
        },
        paragraphs: {
          es: [
            'Los algoritmos de recomendación musical no solo analizan el espectrograma de audio; se basan primordialmente en el Filtrado Colaborativo: estudian qué otros artistas escuchan y guardan los usuarios que guardaron tu canción. Si tus primeros 500 oyentes son familiares, amigos del colegio y bots comprados que escuchan géneros inconexos, el algoritmo queda "ciego" porque no detecta ningún clúster coherente.',
            'Por el contrario, si seleccionas 3 a 5 artistas referentes de tamaño pequeño-mediano y grande dentro de tu misma estética (por ejemplo: Niños del Cerro, Él Mató a un Policía Motorizado y Depresión Sonora) y diriges tu contenido orgánico y tus anuncios exclusivamente a los seguidores de esa escena, entrenas un grafo algorítmico limpio que dispara recomendaciones automáticas en Radio de Canción y Discover Weekly.',
          ],
          en: [
            'Music recommendation engines do not merely analyze raw audio spectrograms; they rely heavily on Collaborative Filtering—mapping which other artists are streamed and saved by users who save your song. If your first 500 listeners consist of relatives, random acquaintances, and purchased bot playlists spanning unrelated genres, the algorithm goes blind due to cluster noise.',
            'Conversely, selecting 3 to 5 reference artists across mid-tier and established levels within your exact sonic lane—and targeting your content and ads exclusively to fans of that scene—trains a clean similarity graph that unlocks Song Radio, Autoplay, and Discover Weekly.',
          ],
        },
        financialBox: {
          title: {
            es: 'Geografía de Mercados: Ciudades "Trigger" vs. Mercados Tier 1',
            en: 'Market Geography: Trigger Cities vs. Tier 1 Markets',
          },
          content: {
            es: 'En el mundo hispanohablante, ciudades de altísimo volumen como Santiago de Chile, Ciudad de México, Bogotá, Lima y Buenos Aires funcionan como "Trigger Cities" (ciudades detonadoras de volumen algorítmico con costos por clic bajos en anuncios: $45–$110 CLP / USD $0.05–$0.12). Paralelamente, mercados hispanos en EE.UU. y España pagan entre 2,5 y 4 veces más regalías por cada 1.000 streams.',
            en: 'In Spanish-speaking music markets, high-volume hubs like Santiago, Mexico City, Bogotá, Lima, and Buenos Aires act as algorithmic "Trigger Cities" offering low ad cost-per-click ($0.05–$0.12 USD / $45–$110 CLP). Meanwhile, US Latin and Spain listeners generate 2.5x to 4x higher per-stream royalty payouts.',
          },
        },
      },
      {
        id: '2-4',
        heading: {
          es: '4. Validación Empírica de Nicho y Mapeo de Comunidades Culturales',
          en: '4. Empirical Niche Validation and Cultural Community Mapping',
        },
        paragraphs: {
          es: [
            'Para dominar un nicho no necesitas inventar un género inexistente, sino convertirte en la banda sonora de una micro-comunidad específica. Pregúntate dónde se reúne física y digitalmente tu Fan Persona cuando no está escuchando música: ¿Cafeterías de especialidad y ferias de ilustración? ¿Comunidades gamer y anime? ¿Escena skate y streetwear? ¿Clubes de lectura y poesía contemporánea?',
            'Cuando identificas esos nodos culturales adyacentes, surgen alianzas orgánicas de costo cero: musicalizar el reel de una marca de ropa independiente local, tocar un set íntimo en la inauguración de una galería de diseño o colaborar con creadores audiovisuales que comparten exactamente tu misma audiencia objetivo.',
          ],
          en: [
            'Dominating a niche does not require inventing a nonexistent genre, but becoming the soundtrack to a specific micro-community. Map where your Fan Persona gathers physically and digitally when not streaming music: specialty coffee shops and print fairs? Skate and streetwear scenes? Indie gaming and anime forums? Contemporary poetry and independent cinema clubs?',
            'Identifying these adjacent cultural nodes unlocks zero-cost cross-pollination: scoring a lookbook reel for an independent local apparel brand, performing an intimate showcase at a design gallery opening, or collaborating with visual creators who already command your exact target listener.',
          ],
        },
      },
    ],
    commonMistakes: {
      es: [
        'Pedir masivamente a amigos, tíos y contactos con gustos musicales opuestos que reproduzcan el single en bucle el día del estreno, contaminando el grafo "Fans Also Like".',
        'Comprar "paquetes garantizados de 10.000 streams" que provienen de granjas de clics, lo que destruye las métricas algorítmicas y expone el catálogo a baja definitiva por fraude artificial en distribuidoras.',
        'Obsesionarse con el número total de "Oyentes Mensuales" ignorando el porcentaje de Audiencia Activa y seguidores reales.',
      ],
      en: [
        'Asking relatives and acquaintances with unrelated music tastes to loop your single on release day, polluting the "Fans Also Like" collaborative filtering graph.',
        'Buying "guaranteed 10,000 stream packages" from click farms, destroying algorithmic metrics and risking permanent distributor takedowns for artificial streaming fraud.',
        'Obsessing over vanity "Monthly Listeners" while ignoring Active Audience share and real follower growth.',
      ],
    },
    actionableSteps: {
      es: [
        'Selecciona en el Laboratorio Práctico (columna derecha) tus 3 artistas referentes ("Fans Also Like"): 1 consolidado internacional, 1 mediano regional y 1 par nacional en ascenso.',
        'Define las 3 ciudades principales donde concentrarás tus esfuerzos de prensa, shows y segmentación digital en los próximos 6 meses.',
        'Revisa en Spotify for Artists la pestaña "Segmentos de Audiencia" para medir qué proporción actual corresponde a Audiencia Activa vs. Programada.',
      ],
      en: [
        'Select your 3 reference artists ("Fans Also Like") in the right-hand Practical Lab: 1 established international act, 1 mid-tier regional act, and 1 rising domestic peer.',
        'Define the top 3 focus cities where you will concentrate PR, live shows, and ad targeting over the next 6 months.',
        'Audit the "Audience Segments" tab in Spotify for Artists to measure your current Active vs. Programmed listener ratio.',
      ],
    },
    quiz: [
      {
        id: 1,
        question: {
          es: '¿Cuál es la diferencia fundamental entre segmentación demográfica y segmentación psicográfica en marketing musical?',
          en: 'What is the fundamental difference between demographic and psychographic segmentation in music marketing?',
        },
        options: {
          es: [
            'La demografía mide únicamente oyentes de Spotify y la psicografía mide vistas en YouTube.',
            'La demografía describe datos estadísticos externos (edad, país, género), mientras la psicografía profundiza en valores, subculturas, estética, hábitos culturales y motivaciones emocionales de escucha.',
            'La psicografía solo aplica a sellos multinacionales con presupuestos superiores a USD $100.000.',
            'No existe ninguna diferencia práctica entre ambos conceptos.',
          ],
          en: [
            'Demographics measure Spotify listeners while psychographics only measure YouTube views.',
            'Demographics describe external statistical traits (age, location, gender), whereas psychographics uncover values, subcultures, aesthetics, cultural habits, and emotional listening triggers.',
            'Psychographics only apply to major labels with budgets exceeding $100,000 USD.',
            'There is zero practical difference between the two concepts.',
          ],
        },
        correctIndex: 1,
        explanation: {
          es: 'La psicografía explica la identidad cultural y afinidad emocional que lleva a una persona a convertirse en fan real, permitiendo crear mensajes, videos y alianzas de alta resonancia.',
          en: 'Psychographics explain the cultural identity and emotional affinity that turn a casual viewer into a devoted fan, enabling high-resonance creative messaging and partnerships.',
        },
      },
      {
        id: 2,
        question: {
          es: 'Según la economía de audiencia directa, ¿por qué 1.000 Superfans comprometidos suelen ser más rentables que 500.000 oyentes pasivos ocasionales?',
          en: 'According to direct-to-fan economics, why are 1,000 engaged Superfans typically more profitable than 500,000 one-off passive listeners?',
        },
        options: {
          es: [
            'Porque Spotify paga $1.000 CLP por cada reproducción proveniente de un Superfan.',
            'Porque los Superfans generan un alto ingreso anual por usuario (ARPU) comprando entradas, vinilos, merchandising y recomendando activamente el proyecto año tras año.',
            'Porque los oyentes pasivos no se contabilizan en las estadísticas globales de la plataforma.',
            'Porque tener menos oyentes reduce el porcentaje de comisión de las distribuidoras.',
          ],
          en: [
            'Because Spotify pays $1.00 USD per stream when played by a Superfan.',
            'Because Superfans generate high Annual Revenue Per User (ARPU) by purchasing tickets, vinyl, and merchandise while actively championing the project year over year.',
            'Because passive listeners are excluded from global platform stream counts.',
            'Because having fewer listeners lowers digital distributor commission rates.',
          ],
        },
        correctIndex: 1,
        explanation: {
          es: 'Mientras 1 oyente pasivo puede aportar menos de $50 CLP al año en micro-regalías, un Superfan que asiste a shows y adquiere merch aporta decenas de miles de pesos anuales con recurrencia.',
          en: 'While a passive listener may generate just cents per year in micro-royalties, a Superfan attending live shows and buying merch contributes $60–$150+ USD annually with high retention.',
        },
      },
      {
        id: 3,
        question: {
          es: '¿Cómo funciona el "Filtrado Colaborativo" que impulsa recomendaciones como Discover Weekly y Radio en plataformas de streaming?',
          en: 'How does "Collaborative Filtering" power algorithmic playlists like Discover Weekly and Song Radio on DSPs?',
        },
        options: {
          es: [
            'Sorteando al azar canciones subidas durante las últimas 24 horas.',
            'Cruzando patrones de comportamiento de usuarios: si los oyentes que guardan al Artista A y al Artista B comienzan a guardar también al Artista C, el sistema recomienda C a los demás fans de A y B.',
            'Priorizando únicamente a los artistas que pagan pauta directa dentro de la app de música.',
            'Leyendo exclusivamente la letra escrita en formato PDF adjunta al contrato.',
          ],
          en: [
            'Randomly drawing songs uploaded within the past 24 hours.',
            'Cross-referencing user behavior patterns: when listeners who save Artist A and Artist B also start saving Artist C, the engine recommends C to other fans of A and B.',
            'Exclusively prioritizing artists who buy in-app banner ads.',
            'Reading only the PDF lyric sheet attached to the label contract.',
          ],
        },
        correctIndex: 1,
        explanation: {
          es: 'El filtrado colaborativo construye mapas de co-ocurrencia de consumo entre oyentes reales, por lo que atraer a seguidores genuinos de artistas similares es clave para disparar el alcance algorítmico.',
          en: 'Collaborative filtering builds co-listening similarity graphs across real users, making genuine fan acquisition from adjacent reference artists critical for algorithmic scale.',
        },
      },
      {
        id: 4,
        question: {
          es: '¿Por qué es contraproducente pedir masivamente a familiares y contactos que no escuchan tu género musical que reproduzcan tu canción el día de estreno?',
          en: 'Why is it counterproductive to ask dozens of relatives and acquaintances who do not listen to your genre to stream your new single on release day?',
        },
        options: {
          es: [
            'Porque las plataformas bloquean cuentas que comparten el mismo apellido.',
            'Porque introduce ruido en el perfil de afinidad inicial, asociando tu canción con géneros inconexos y reduciendo la precisión de las pruebas algorítmicas.',
            'Porque los streams realizados desde Chile no cuentan durante las primeras 48 horas.',
            'Porque obliga a registrar nuevamente el código UPC del lanzamiento.',
          ],
          en: [
            'Because platforms ban accounts that share the same last name.',
            'Because it injects noise into your initial affinity cluster, linking your song to unrelated genres and degrading algorithmic test cohorts.',
            'Because domestic streams do not count during the first 48 hours.',
            'Because it forces a mandatory re-registration of the release UPC.',
          ],
        },
        correctIndex: 1,
        explanation: {
          es: 'Cuando las primeras interacciones provienen de cuentas cuyos historiales mezclan infantil, cumbia o podcasts sin relación con tu nicho, las pruebas iniciales en Radio/Discover Weekly fallan en retención.',
          en: 'When early saves come from accounts with completely unrelated listening histories, subsequent algorithmic test cohorts suffer high skip rates and stall out.',
        },
      },
      {
        id: 5,
        question: {
          es: 'En Spotify for Artists, ¿qué caracteriza al segmento denominado "Audiencia Activa"?',
          en: 'Inside Spotify for Artists, what defines the "Active Audience" segment?',
        },
        options: {
          es: [
            'Usuarios que pagaron su suscripción anual por adelantado.',
            'Oyentes que buscaron intencionalmente tu música, reprodujeron desde tu perfil de artista, biblioteca personal o sus propias listas creadas en los últimos 28 días.',
            'Usuarios que dejaron sonar una canción de fondo desde una playlist editorial sin interactuar.',
            'Cuentas de curadores verificados con más de 50.000 seguidores.',
          ],
          en: [
            'Users who prepaid an annual family subscription.',
            'Listeners who intentionally streamed your music directly from your artist profile, their saved library, or their own user-created playlists in the past 28 days.',
            'Users who heard one track passively inside an editorial background playlist without interacting.',
            'Verified curator accounts with over 50,000 followers.',
          ],
        },
        correctIndex: 1,
        explanation: {
          es: 'La Audiencia Activa representa intención real de escucha y genera una proporción desproporcionadamente alta de streams futuros, compras de entradas y guardado de nuevos lanzamientos.',
          en: 'Active Audience represents high-intent listeners and drives a disproportionately large share of future streams, ticket sales, and release-week saves.',
        },
      },
      {
        id: 6,
        question: {
          es: '¿Qué rol cumplen las llamadas "Trigger Cities" (como Santiago, Ciudad de México, Bogotá o Lima) en una estrategia de crecimiento hispanoamericano?',
          en: 'What role do "Trigger Cities" (such as Santiago, Mexico City, Bogotá, or Lima) play in a Latin American growth strategy?',
        },
        options: {
          es: [
            'Son ciudades donde está prohibido ejecutar campañas publicitarias en redes sociales.',
            'Concentran millones de usuarios activos en streaming con alta propensión a guardar música y costos publicitarios accesibles, acelerando el volumen necesario para activar algoritmos.',
            'Son las únicas ciudades del mundo donde existen estudios de masterización certificados.',
            'Pagan diez veces más regalías por stream que Estados Unidos o Reino Unido.',
          ],
          en: [
            'They are cities where social media ad campaigns are legally prohibited.',
            'They concentrate millions of active streaming users with strong save habits and accessible ad CPCs, accelerating the engagement velocity needed to trigger algorithms.',
            'They are the only cities in the world with certified mastering studios.',
            'They pay ten times higher per-stream royalties than the US or UK.',
          ],
        },
        correctIndex: 1,
        explanation: {
          es: 'Las Trigger Cities combinan densidad masiva de usuarios de Spotify/YouTube con costos de adquisición competitivos, creando tracción inicial que luego ayuda a expandir el catálogo hacia mercados Tier 1.',
          en: 'Trigger Cities combine massive DSP user density with competitive acquisition costs, building momentum that helps propel catalog discovery into higher-payout Tier 1 markets.',
        },
      },
      {
        id: 7,
        question: {
          es: '¿Qué consecuencia grave acarrea contratar servicios fraudulentos que prometen "playlists con 50.000 streams garantizados por USD $30"?',
          en: 'What severe consequence follows from hiring fraudulent services promising "guaranteed 50,000 playlist streams for $30 USD"?',
        },
        options: {
          es: [
            'Únicamente un retraso de 24 horas en la actualización de portada.',
            'Multas por streaming artificial, retención de regalías, eliminación de la canción ("takedown") por la distribuidora y daño severo al perfil algorítmico.',
            'Aumento inmediato de seguidores reales que compran entradas a conciertos.',
            'Inclusión automática en las listas editoriales oficiales de la plataforma.',
          ],
          en: [
            'Only a minor 24-hour delay in cover art updates.',
            'Penalties for artificial streaming, withheld royalties, permanent track takedowns by the distributor, and severe algorithmic profile damage.',
            'Immediate growth in real local fans buying concert tickets.',
            'Automatic inclusion in official platform editorial playlists.',
          ],
        },
        correctIndex: 1,
        explanation: {
          es: 'Desde 2024 Spotify y los distribuidores aplican políticas estrictas contra streaming artificial (bots), aplicando penalidades económicas por pista infractora y dando de baja catálogos reincidentes.',
          en: 'DSPs and distributors enforce strict anti-fraud detection against bot playlists, levying financial penalties per flagged track and banning repeat offenders.',
        },
      },
      {
        id: 8,
        question: {
          es: 'Al elegir tus 3 artistas referentes para perfilar tu audiencia y anuncios, ¿cuál es la combinación más recomendable?',
          en: 'When selecting 3 reference artists to profile your audience and ad targeting, what is the smartest combination?',
        },
        options: {
          es: [
            'Elegir a los 3 artistas más famosos del planeta (ej. Taylor Swift, Bad Bunny y Coldplay) aunque tu música sea post-rock instrumental.',
            'Seleccionar referentes coherentes con tu subgénero real combinando escala consolidada, mediana regional y escena par emergente.',
            'Elegir artistas de hace 60 años que no tengan presencia en plataformas digitales.',
            'Cambiar de artistas referentes todos los días hacia géneros opuestos.',
          ],
          en: [
            'Picking the 3 biggest superstars on Earth regardless of whether your music is instrumental post-rock.',
            'Selecting sonically accurate reference artists combining established scale, mid-tier regional relevance, and rising scene peers.',
            'Choosing artists from 60 years ago with zero digital streaming footprint.',
            'Changing reference artists daily across completely opposite genres.',
          ],
        },
        correctIndex: 1,
        explanation: {
          es: 'Apuntar exclusivamente a mega-estrellas diluye la afinidad porque las escucha público generalista; combinar referentes específicos de tu escena filtra oyentes con alta sensibilidad hacia tu sonido.',
          en: 'Targeting only global megastars dilutes affinity because generalists stream them; combining scene-accurate mid-tier and established references isolates high-intent genre fans.',
        },
      },
      {
        id: 9,
        question: {
          es: '¿Qué es un "Nodo Cultural Adyacente" en el desarrollo de nicho para un proyecto musical?',
          en: 'What is an "Adjacent Cultural Node" in niche artist development?',
        },
        options: {
          es: [
            'Un servidor informático externo para respaldar archivos WAV.',
            'Un espacio, disciplina o comunidad no estrictamente musical (ej. cine indie, skate, ilustración, moda independiente, gaming) donde ya se congrega tu Fan Persona.',
            'Una cláusula de exclusividad territorial dentro de un contrato editorial.',
            'Un formato de compresión de audio con pérdida.',
          ],
          en: [
            'An external backup server for uncompressed WAV files.',
            'A non-music discipline, venue, or community (e.g., indie film, skate culture, illustration, independent fashion, gaming) where your Fan Persona already gathers.',
            'A territorial exclusivity clause inside a publishing contract.',
            'A lossy audio compression codec.',
          ],
        },
        correctIndex: 1,
        explanation: {
          es: 'Cruzar tu música con nodos culturales adyacentes permite acceder a audiencias pre-filtradas estéticamente con mucha menor saturación competitiva que los canales genéricos.',
          en: 'Cross-pollinating your music with adjacent cultural nodes taps into aesthetically pre-qualified audiences with far less saturation than generic music feeds.',
        },
      },
      {
        id: 10,
        question: {
          es: 'Si un mercado Tier 1 (como EE.UU., Reino Unido o España) tiene costos publicitarios más altos que Latinoamérica, ¿por qué se incorpora estratégicamente en etapas de escalamiento?',
          en: 'Although Tier 1 markets (US, UK, Spain) carry higher ad costs than Latin America, why are they strategically added during scaling phases?',
        },
        options: {
          es: [
            'Porque en esos países no es necesario pagar distribuidora digital.',
            'Porque el valor de las suscripciones y publicidad en mercados Tier 1 genera tasas de pago por stream de 2,5 a 4 veces superiores y alto poder adquisitivo para merch/vinilos.',
            'Porque en Latinoamérica no existen curadores editoriales en las plataformas.',
            'Porque las canciones duran menos minutos en esos territorios.',
          ],
          en: [
            'Because digital distribution is free of charge only in those countries.',
            'Because subscription ARPU and ad rates in Tier 1 markets generate 2.5x to 4x higher per-stream royalty payouts alongside strong purchasing power for merch and vinyl.',
            'Because Latin America has zero editorial playlist curators.',
            'Because tracks require shorter runtimes in those territories.',
          ],
        },
        correctIndex: 1,
        explanation: {
          es: 'El pago por stream bajo el modelo pro-rata depende del precio local de la suscripción y el mercado publicitario de cada país; balancear Trigger Cities (volumen) con Tier 1 (ingreso unitario) optimiza crecimiento y retorno.',
          en: 'Pro-rata per-stream payouts reflect each territory’s local subscription price and ad market; balancing Trigger Cities (volume velocity) with Tier 1 markets (unit payout) optimizes both reach and revenue.',
        },
      },
    ],
  },
  {
    id: 3,
    level: 1,
    levelLabel: {
      es: 'NIVEL I • MARCA Y AUDIENCIA',
      en: 'LEVEL I • BRAND & AUDIENCE',
    },
    shortTitle: {
      es: 'Redes Sociales y Contenido Viral',
      en: 'Social Media & Viral Content',
    },
    title: {
      es: 'Arquitectura de Contenido Vertical, Retención en 3 Segundos y Conversión Orgánica',
      en: 'Short-Form Video Architecture, 3-Second Retention & Organic DSP Conversion',
    },
    subtitle: {
      es: 'Ingeniería de ganchos para TikTok, Instagram Reels y YouTube Shorts sin sacrificar tu identidad artística.',
      en: 'Hook engineering for TikTok, Instagram Reels, and YouTube Shorts without sacrificing artistic integrity.',
    },
    labTitle: {
      es: 'Planificador de Ganchos (3 seg) y Grilla Semanal',
      en: '3-Second Hook & Weekly Grid Planner',
    },
    labDescription: {
      es: 'Diseña tus pilares de contenido, ganchos audiovisuales de retención y calendario semanal sostenible.',
      en: 'Design your content pillars, retention hooks, and a sustainable weekly publishing grid.',
    },
    sections: [
      {
        id: '3-1',
        heading: {
          es: '1. Del Grafo Social al Grafo de Interés: Cómo Evalúan Tu Video TikTok, Reels y Shorts',
          en: '1. From Social Graph to Interest Graph: How TikTok, Reels & Shorts Score Your Video',
        },
        paragraphs: {
          es: [
            'Antiguamente las redes operaban sobre un "Grafo Social": tu publicación solo la veían quienes ya te seguían. Hoy TikTok, Instagram Reels y YouTube Shorts operan sobre un "Grafo de Interés y Retención": incluso una cuenta recién creada con 0 seguidores es testeada ante una muestra inicial de 200 a 500 usuarios no seguidores.',
            'Si esa cohorte inicial supera los umbrales críticos —especialmente la tasa de retención a los 3 segundos (>65%), el tiempo medio de reproducción (>80% en clips de 12–20 segundos) y acciones de alto peso como Compartidos ("Shares"), Guardados y uso del Audio Oficial—, el algoritmo escala el video a oleadas sucesivas de 5.000, 50.000 o 500.000 personas.',
          ],
          en: [
            'Legacy social platforms operated on a "Social Graph": posts only reached accounts that already followed you. Today, TikTok, Instagram Reels, and YouTube Shorts run on an "Interest & Retention Graph": even a brand-new account with zero followers gets tested against an initial cohort of 200 to 500 non-followers.',
            'When that initial cohort clears critical benchmarks—specifically 3-second hold rate (>65%), average watch duration (>80% on 12–20s clips), and high-weight signals like Shares, Saves, and Official Sound usage—the algorithm promotes the video into expanding waves of 5,000, 50,000, or 500,000+ viewers.',
          ],
        },
        table: {
          caption: {
            es: 'Jerarquía de Señales Algorítmicas en Video Corto Musical (2025–2026)',
            en: 'Hierarchy of Algorithmic Signals in Music Short-Form Video (2025–2026)',
          },
          headers: {
            es: ['Métrica / Señal', 'Peso Algorítmico', 'Meta de Rendimiento Sano', 'Impacto en Conversión Musical'],
            en: ['Metric / Signal', 'Algorithmic Weight', 'Healthy Target Benchmark', 'Impact on Music Conversion'],
          },
          rows: {
            es: [
              ['Retención primeros 3 seg (Hook Rate)', 'Crítico (Filtro 1)', '65% – 78%+ no deslizan', 'Permite que el oyente llegue a escuchar la canción'],
              ['Porcentaje visto completo / Re-watch', 'Muy Alto', '85%+ en clips de 10–18 seg', 'Dispara distribución masiva a no-seguidores'],
              ['Compartidos por DM y Guardados', 'Muy Alto', '2% – 5% sobre visualizaciones', 'Valida resonancia emocional real de la letra/audio'],
              ['Clic en Audio Oficial / Visita a Perfil', 'Alto (Intención)', '1,5% – 3,5% sobre vistas', 'Puente directo hacia Spotify / Apple Music'],
            ],
            en: [
              ['3-Second Hold Rate (Hook Rate)', 'Critical (Gate 1)', '65% – 78%+ stay past 3s', 'Allows viewer to actually hear the musical hook'],
              ['Completion Rate / Loop Re-watches', 'Very High', '85%+ on 10–18s clips', 'Triggers wide non-follower distribution waves'],
              ['DM Shares & Bookmarks/Saves', 'Very High', '2% – 5% of total views', 'Validates emotional resonance of lyric/melody'],
              ['Official Sound Tap / Profile Visit', 'High (Intent)', '1.5% – 3.5% of views', 'Direct bridge to Spotify / Apple Music'],
            ],
          },
        },
      },
      {
        id: '3-2',
        heading: {
          es: '2. Anatomía del Gancho de 3 Segundos: Visual, Textual y Sonoro',
          en: '2. Anatomy of the 3-Second Hook: Visual, Textual, and Sonic',
        },
        paragraphs: {
          es: [
            'El error número uno de los músicos al promocionar un lanzamiento es publicar un extracto horizontal del videoclip oficial con bordes negros, un fade-in lento de 6 segundos y el texto "¡NUEVO SINGLE YA DISPONIBLE EN TODAS LAS PLATAFORMAS!". Para el cerebro de un extraño haciendo scroll, un anuncio corporativo pidiendo un favor ("ve a escuchar mi tema") genera rechazo automático en 0,8 segundos.',
            'Un video orgánico de alta conversión alinea tres capas simultáneas desde el fotograma 0:00: (1) Gancho Visual (encuadre humano cercano, movimiento de cámara, contraste cromático o ejecución instrumental magnética); (2) Gancho Textual en pantalla (una premisa emocional, situación identificable o referencia estética como "POV: manejando por la costa a las 2 AM cuando suena este bajo"); y (3) Gancho Sonoro (entrar exactamente en la parte más memorable, rítmica o catártica de la canción, nunca en una introducción vacía).',
          ],
          en: [
            'The number-one mistake musicians make when promoting a release is posting a letterboxed horizontal music video clip with black bars, a slow 6-second fade-in, and the caption "NEW SINGLE OUT NOW ON ALL PLATFORMS!" To a stranger scrolling their feed, a self-promotional flyer asking for a favor ("go stream my song") triggers an instant swipe within 0.8 seconds.',
            'High-converting organic videos align three simultaneous layers starting at frame 0:00: (1) Visual Hook (intimate framing, kinetic motion, strong color contrast, or compelling live performance); (2) On-Screen Text Hook (an emotional premise, relatable POV, or sonic coordinate like "POV: driving down the coast at 2 AM when this bassline hits"); and (3) Sonic Hook (dropping directly into the song’s peak melodic or lyrical payoff, never an empty intro).',
          ],
        },
      },
      {
        id: '3-3',
        heading: {
          es: '3. Sistema de Pilares de Contenido (Matriz 50 / 30 / 20) Anti-Burnout',
          en: '3. The Anti-Burnout Content Pillar System (50 / 30 / 20 Matrix)',
        },
        paragraphs: {
          es: [
            'Un artista no necesita bailar coreografías ajenas a su personalidad para crecer en redes sociales. El agotamiento creativo ("burnout") ocurre cuando el músico intenta improvisar qué grabar cada mañana en lugar de trabajar por bloques ("batching") bajo tres pilares fijos alineados con su Arquetipo.',
            'En una sola tarde de 2,5 horas a la semana puedes grabar 6 a 8 piezas breves variando únicamente ángulo, sección de la canción (coro, puente, verso acapella) y gancho textual en pantalla. Recuerda que el 90% de las visualizaciones en Reels y Shorts provienen de personas nuevas que nunca vieron tus videos anteriores: repetir la misma canción durante 6 semanas desde distintos ángulos narrativos no aburre, sino que construye familiaridad ("Efecto de Mera Exposición").',
          ],
          en: [
            'An artist never needs to perform out-of-character trends to grow on social media. Creative burnout happens when musicians try to improvise ideas from scratch every morning instead of batch-recording under three repeatable pillars aligned with their brand archetype.',
            'In a single 2.5-hour session per week, you can capture 6 to 8 short pieces simply by varying camera angle, song section (chorus, bridge, raw vocal/guitar stem), and on-screen text hook. Because up to 90% of short-form views come from non-followers seeing you for the first time, featuring the same song across 6 weeks from fresh narrative angles builds familiarity ("Mere Exposure Effect") rather than fatigue.',
          ],
        },
        bullets: {
          title: {
            es: 'Distribución Estratégica 50 / 30 / 20 de la Grilla Semanal',
            en: 'Strategic 50 / 30 / 20 Weekly Content Mix',
          },
          items: {
            es: [
              '50% Pilar de Descubrimiento / Performance (Tope de Embudo): Ejecución magnética del hook, POV estéticos y fragmentos líricos subtitulados diseñados para alcanzar no-seguidores.',
              '30% Pilar de Conexión y Contexto (Mitad de Embudo): Historia detrás de la letra, deconstrucción de capas en el estudio/DAW, ensayos de banda y referentes culturales.',
              '20% Pilar de Conversión Directa (Fondo de Embudo): Invitación concreta a guardar el single en Spotify, preventa de entradas a show en vivo o lanzamiento de merch limitado.',
            ],
            en: [
              '50% Discovery / Performance Pillar (Top of Funnel): Compelling hook performances, aesthetic POV clips, and subtitled lyric moments engineered to reach non-followers.',
              '30% Connection & Context Pillar (Mid-Funnel): Story behind the lyrics, DAW/studio layer breakdowns, band rehearsals, and cultural inspirations.',
              '20% Direct Conversion Pillar (Bottom of Funnel): Clear calls-to-action to save the track on Spotify, grab live show presale tickets, or join limited merch drops.',
            ],
          },
        },
      },
      {
        id: '3-4',
        heading: {
          es: '4. Del Video Viral al Stream Real: Reducir la Fricción entre Apps',
          en: '4. From Viral Views to Real DSP Streams: Minimizing Cross-App Friction',
        },
        paragraphs: {
          es: [
            'Obtener 200.000 vistas en TikTok o Reels no sirve de nada si el espectador no logra encontrar la canción en Spotify en menos de dos clics. Para maximizar el traspaso ("spillover") hacia plataformas de streaming debes: vincular siempre el sonido distribuido oficialmente en la biblioteca musical de TikTok/Instagram (para que active el botón nativo "Agregar a app de música / Spotify"), mencionar visualmente el título exacto entre comillas en la descripción o primer comentario fijado, y mantener en tu biografía un Smart Link limpio donde ese single figure en primer lugar.',
          ],
          en: [
            'Generating 200,000 views on TikTok or Reels yields zero catalog equity if viewers cannot locate the song on Spotify within two taps. Maximize DSP spillover by always pairing your video with the officially distributed sound asset (activating TikTok’s native "Add to Music App" button), displaying the exact track title in quotes inside the pinned comment/caption, and placing your active single at the very top of your bio Smart Link.',
          ],
        },
        financialBox: {
          title: {
            es: 'Tasa de Conversión Real de Vistas Orgánicas a Streams (Benchmark Industria)',
            en: 'Real Organic View-to-Stream Conversion Benchmark',
          },
          content: {
            es: 'Un video corto viral con gancho genérico suele convertir apenas entre 0,05% y 0,2% de sus vistas en streams reales. En cambio, un video centrado en la canción con letra en pantalla y título visible convierte entre 0,8% y 2,5%: así, 100.000 vistas bien estructuradas pueden traducirse en 800 a 2.500 oyentes intencionales buscando el tema por su nombre en Spotify (la señal orgánica más potente para el algoritmo).',
            en: 'A generic viral skit using your song in the background converts just 0.05%–0.2% of views into DSP streams. By contrast, a song-forward performance clip with on-screen lyrics and clear track naming converts 0.8%–2.5%—meaning 100,000 targeted views can drive 800 to 2,500 intentional search-bar plays on Spotify (the strongest organic algorithmic signal).',
          },
        },
      },
    ],
    commonMistakes: {
      es: [
        'Publicar extractos horizontales 16:9 con franjas negras gruesas y logos de productoras durante los primeros 5 segundos.',
        'Usar el texto "¡Escucha mi nueva canción link en bio!" como único mensaje de todos los videos sin entregar primero valor emocional o estético.',
        'Subir un solo reel el viernes del estreno y abandonar la promoción de la canción el lunes siguiente.',
      ],
      en: [
        'Posting letterboxed 16:9 horizontal clips with thick black bars and production company logos during the opening 5 seconds.',
        'Using "Go stream my new song link in bio!" as the sole hook on every post without offering emotional or aesthetic value first.',
        'Posting a single reel on release Friday and abandoning the song’s promotion by the following Monday.',
      ],
    },
    actionableSteps: {
      es: [
        'Identifica los 2 fragmentos de 12–15 segundos con mayor impacto melódico o lírico de tu próximo lanzamiento ("soundbites").',
        'Configura tus Pilares, Gancho de 3 Segundos y Grilla Semanal completa en el Laboratorio Práctico de este capítulo.',
        'Programa una sesión semanal fija de 2 horas para grabar en lote (batching) los contenidos de toda la semana.',
      ],
      en: [
        'Isolate the two highest-impact 12–15 second melodic or lyrical soundbites from your upcoming release.',
        'Configure your Content Pillars, 3-Second Hook, and full Weekly Grid inside this chapter’s Practical Lab.',
        'Block one recurring 2-hour weekly batch-shooting session to record an entire week of short-form assets at once.',
      ],
    },
    quiz: [
      {
        id: 1,
        question: {
          es: '¿Qué diferencia al "Grafo de Interés" (TikTok/Reels/Shorts) frente al antiguo "Grafo Social" para un artista emergente?',
          en: 'How does the modern "Interest Graph" (TikTok/Reels/Shorts) differ from the legacy "Social Graph" for an emerging artist?',
        },
        options: {
          es: [
            'Exige tener mínimo 10.000 seguidores antes de mostrar un video a personas nuevas.',
            'Evalúa cada video de forma individual ante cohortes de prueba de no-seguidores según su retención e interacción, permitiendo alcance orgánico masivo incluso con pocos seguidores.',
            'Muestra las publicaciones únicamente a contactos guardados en la agenda telefónica.',
            'Prioriza videos de más de 45 minutos grabados con cámaras de cine.',
          ],
          en: [
            'It requires at least 10,000 followers before showing any video to new viewers.',
            'It evaluates every video individually against non-follower test cohorts based on retention and engagement, enabling massive organic discovery even from small accounts.',
            'It shows posts exclusively to phonebook contacts.',
            'It prioritizes 45-minute horizontal cinema broadcasts.',
          ],
        },
        correctIndex: 1,
        explanation: {
          es: 'El Grafo de Interés democratiza el descubrimiento: cada pieza compite por sus propias métricas de retención y resonancia, sin depender del tamaño histórico de la cuenta.',
          en: 'The Interest Graph democratizes discovery: each piece of content is scored on its own retention and engagement merits regardless of prior follower count.',
        },
      },
      {
        id: 2,
        question: {
          es: '¿Por qué los primeros 3 segundos ("Hook Rate") constituyen el filtro más crítico de un video vertical musical?',
          en: 'Why do the opening 3 seconds ("Hook Rate") act as the most critical gate in a musical short-form video?',
        },
        options: {
          es: [
            'Porque las plataformas cobran derechos de autor recién a partir del segundo 4.',
            'Porque si la audiencia inicial desliza antes de 3 segundos, el algoritmo detiene la distribución y el usuario jamás llega a escuchar el coro ni conectar con el artista.',
            'Porque después del segundo 3 se desactiva automáticamente el subtítulo en pantalla.',
            'Porque los videos de más de 3 segundos no pueden compartirse por mensaje directo.',
          ],
          en: [
            'Because platforms only charge music royalties starting at second 4.',
            'Because if the test cohort swipes away before 3 seconds, the algorithm halts distribution and viewers never hear the song’s payoff.',
            'Because on-screen captions automatically turn off after 3 seconds.',
            'Because videos longer than 3 seconds cannot be shared via DM.',
          ],
        },
        correctIndex: 1,
        explanation: {
          es: 'Superar el 65%+ de retención a los 3 segundos es el primer peaje algorítmico; sin frenar el pulgar del usuario ("scroll-stop"), la mejor canción pasa inadvertida.',
          en: 'Clearing a 65%+ 3-second hold rate is the primary algorithmic gate; without stopping the scroll, even an extraordinary song goes unheard.',
        },
      },
      {
        id: 3,
        question: {
          es: '¿Por qué el mensaje "¡NUEVO SINGLE YA DISPONIBLE, VE AL LINK EN BIO!" como apertura de video suele fracasar con audiencias frías?',
          en: 'Why does opening a video with "NEW SINGLE OUT NOW, CLICK LINK IN BIO!" typically fail with cold audiences?',
        },
        options: {
          es: [
            'Porque las plataformas censuran la palabra "Single".',
            'Porque pide un esfuerzo transaccional a un desconocido antes de haberle entregado una emoción, historia o experiencia sonora cautivadora.',
            'Porque los enlaces en biografía solo funcionan en computadores de escritorio.',
            'Porque obliga a grabar el video sin audio.',
          ],
          en: [
            'Because platforms ban the word "Single."',
            'Because it asks a stranger for a transactional favor before delivering any emotional hook, relatable story, or sonic payoff.',
            'Because bio links only work on desktop browsers.',
            'Because it forces the video to play muted.',
          ],
        },
        correctIndex: 1,
        explanation: {
          es: 'Un espectador que no te conoce no tiene motivo para salir de su red social por un cartel promocional; primero debe enamorarse de esos 12 segundos de música y contexto.',
          en: 'A stranger has zero incentive to leave their feed for a promotional flyer; they must first feel emotionally hooked by those 12 seconds of music and visual context.',
        },
      },
      {
        id: 4,
        question: {
          es: '¿Cuáles son las tres capas simultáneas que componen un gancho audiovisual de alto rendimiento desde el segundo 0:00?',
          en: 'What three simultaneous layers make up a high-performing short-form hook starting at 0:00?',
        },
        options: {
          es: [
            'Créditos legales, logotipo animado de 8 segundos y pantalla en negro.',
            'Gancho Visual (encuadre/acción magnética), Gancho Textual en pantalla (premisa o POV identificable) y Gancho Sonoro (entrada directa al clímax/riff de la canción).',
            'Tres canciones distintas sonando al mismo tiempo para mostrar versatilidad.',
            'Filtro blanco y negro obligatorio, silencio inicial y texto de 400 palabras.',
          ],
          en: [
            'Legal credits, an 8-second animated logo, and a black fade-in.',
            'Visual Hook (compelling framing/motion), On-Screen Text Hook (relatable POV/premise), and Sonic Hook (dropping straight into the song’s peak riff/lyric).',
            'Three different songs playing simultaneously to show versatility.',
            'Mandatory black-and-white filter, initial silence, and a 400-word paragraph.',
          ],
        },
        correctIndex: 1,
        explanation: {
          es: 'Combinar estímulo visual inmediato, contexto emocional escrito y el mejor fragmento sonoro captura tanto a quienes navegan mirando la pantalla como a quienes escuchan con audífonos.',
          en: 'Synchronizing visual motion, written emotional framing, and the strongest sonic section captures attention effortlessly across feed scrollers.',
        },
      },
      {
        id: 5,
        question: {
          es: 'En la matriz sostenible 50 / 30 / 20 de contenido semanal para músicos, ¿qué representa el 50% principal?',
          en: 'In the sustainable 50 / 30 / 20 weekly content matrix for artists, what does the 50% core pillar represent?',
        },
        options: {
          es: [
            'Publicaciones de venta directa con precios de poleras y entradas.',
            'Piezas de Descubrimiento y Performance centradas en el hook de la canción y estética visual para atraer nuevos oyentes no-seguidores.',
            'Comunicados institucionales en formato PDF.',
            'Sorteos de teléfonos celulares para ganar seguidores falsos.',
          ],
          en: [
            'Hard-sell posts listing merch prices and ticket links.',
            'Discovery and Performance pieces centered on the song’s hook and aesthetic world to attract new non-follower listeners.',
            'Institutional press releases formatted as static PDFs.',
            'Smartphone giveaways aimed at attracting unrelated prize hunters.',
          ],
        },
        correctIndex: 1,
        explanation: {
          es: 'La mitad de tu esfuerzo semanal debe alimentar el tope del embudo llegando a oídos nuevos mediante interpretaciones y contextos atractivos de tu música.',
          en: 'Half of your weekly output should feed the top of the funnel by introducing your music’s hook to fresh ears through compelling performance and POV clips.',
        },
      },
      {
        id: 6,
        question: {
          es: '¿Por qué promocionar la misma canción en 15 a 25 videos distintos durante 6 semanas es una buena práctica y NO satura al público?',
          en: 'Why is promoting the same single across 15 to 25 varied short-form videos over 6 weeks an industry best practice rather than audience spam?',
        },
        options: {
          es: [
            'Porque las plataformas borran los videos automáticamente a las 48 horas.',
            'Porque la gran mayoría de impresiones va a no-seguidores nuevos, y quienes la ven más de una vez experimentan el "Efecto de Mera Exposición" que impulsa a buscarla en Spotify.',
            'Porque las distribuidoras exigen subir 20 enlaces de TikTok para liberar las regalías.',
            'Porque una canción deja de generar derechos de autor después de la sexta semana.',
          ],
          en: [
            'Because platforms automatically delete videos after 48 hours.',
            'Because most impressions reach new non-followers, while repeat viewers experience the "Mere Exposure Effect" that motivates them to search and save the track on DSPs.',
            'Because distributors require 20 TikTok URLs before releasing royalties.',
            'Because songs stop generating publishing royalties after week six.',
          ],
        },
        correctIndex: 1,
        explanation: {
          es: 'La psicología del consumidor musical demuestra que una persona suele necesitar escuchar un estribillo entre 3 y 7 veces antes de decidir buscarlo activamente y guardarlo en su biblioteca.',
          en: 'Music consumer psychology shows listeners typically need 3 to 7 exposures to a melody before actively searching for it and saving it to their DSP library.',
        },
      },
      {
        id: 7,
        question: {
          es: '¿Qué técnica operativa previene el agotamiento creativo ("burnout") al gestionar redes sociales como músico independiente?',
          en: 'Which operational workflow prevents creative burnout when managing social media as an independent artist?',
        },
        options: {
          es: [
            'Improvisar y editar un videoclip distinto desde cero cada noche a las 23:00 hrs.',
            'Producción por lotes ("Batching"): dedicar un bloque fijo semanal de 2–3 horas para grabar 6 a 8 variaciones cambiando ángulos, secciones y textos.',
            'Cerrar todas las redes sociales entre cada lanzamiento durante 8 meses.',
            'Delegar la composición musical completa para dedicarse solo a responder comentarios.',
          ],
          en: [
            'Improvising and editing a complex video from scratch every night at 11:00 PM.',
            'Batching: dedicating one focused 2–3 hour weekly block to film 6 to 8 variations across angles, song sections, and text hooks.',
            'Shutting down all social accounts for 8 months between singles.',
            'Abandoning songwriting entirely to spend 12 hours a day replying to comments.',
          ],
        },
        correctIndex: 1,
        explanation: {
          es: 'El batching separa el modo "creación/rodaje" del modo "publicación", protegiendo tu tiempo de composición y ensayo mientras mantienes constancia algorítmica.',
          en: 'Batching separates filming mode from daily publishing, protecting studio and rehearsal focus while maintaining consistent algorithmic output.',
        },
      },
      {
        id: 8,
        question: {
          es: '¿Qué acción técnica facilita el traspaso directo ("spillover") de un usuario desde TikTok hacia Spotify o Apple Music?',
          en: 'Which technical setup directly facilitates listener spillover from TikTok into Spotify or Apple Music?',
        },
        options: {
          es: [
            'Subir siempre el audio grabado con el micrófono ambiental del teléfono sin vincular el sonido oficial distribuido, ocultando el nombre del tema.',
            'Vincular el audio oficial entregado por la distribuidora (activando "Add to Music App"), mostrar el título exacto en texto/comentario fijado y destacar el single arriba del Smart Link.',
            'Escribir enlaces largos no clicables de 120 caracteres encima del rostro del cantante.',
            'Bloquear los comentarios para obligar a los usuarios a buscar en Google.',
          ],
          en: [
            'Uploading raw phone-mic audio without linking the distributed sound asset while hiding the track title.',
            'Linking the official distributor-delivered sound asset (enabling "Add to Music App"), stating the exact track title in a pinned comment/caption, and placing the single first on your Smart Link.',
            'Pasting unclickable 120-character URLs across the singer’s face.',
            'Disabling comments so users are forced to search Google.',
          ],
        },
        correctIndex: 1,
        explanation: {
          es: 'Reducir pasos de búsqueda aumenta drásticamente la conversión: el botón nativo "Agregar a app de música" guarda la canción directamente en la biblioteca de Spotify del usuario sin salir de TikTok.',
          en: 'Eliminating search friction dramatically boosts conversion: TikTok’s native "Add to Music App" saves tracks directly to a user’s Spotify library in one tap.',
        },
      },
      {
        id: 9,
        question: {
          es: 'Cuando cientos de oyentes van a la barra de búsqueda de Spotify y escriben manualmente el nombre de tu canción tras ver un reel, ¿cómo interpreta esto el algoritmo de Spotify?',
          en: 'When hundreds of viewers open Spotify’s search bar and manually type your track title after watching a reel, how does Spotify’s algorithm interpret this?',
        },
        options: {
          es: [
            'Como tráfico sospechoso que reduce el alcance de la canción.',
            'Como una de las señales de intención orgánica activa más fuertes posibles, elevando el puntaje algorítmico para Discover Weekly, Radio y listas de tendencias virales.',
            'No tiene ningún efecto porque no provino de un enlace pagado.',
            'Solo cuenta si el usuario escucha la canción más de 10 veces seguidas.',
          ],
          en: [
            'As suspicious traffic that throttles the track’s reach.',
            'As one of the strongest possible high-intent organic signals, boosting algorithmic scoring for Discover Weekly, Song Radio, and Viral Charts.',
            'As neutral traffic with zero impact since no paid link was clicked.',
            'It only counts if the listener loops the song 10 times in a row.',
          ],
        },
        correctIndex: 1,
        explanation: {
          es: 'Las búsquedas orgánicas directas ("organic search & save") demuestran demanda externa genuina, siendo el combustible principal de las listas Viral 50 y recomendaciones algorítmicas.',
          en: 'Direct organic searches followed by saves demonstrate genuine external demand—the primary fuel behind Viral 50 charts and algorithmic recommendations.',
        },
      },
      {
        id: 10,
        question: {
          es: '¿Qué señales de interacción pesan hoy mucho más que un simple "Me Gusta" (Like) en los algoritmos de Reels y TikTok?',
          en: 'Which engagement signals carry significantly more algorithmic weight than a passive "Like" on Reels and TikTok today?',
        },
        options: {
          es: [
            'Únicamente la hora exacta del día en que se subió el archivo.',
            'Tiempo total de visualización / repetición del bucle (Re-watch), Compartidos por mensaje directo (Shares) y Guardados (Saves).',
            'La cantidad de hashtags genéricos como #fyp #parati #viral.',
            'El tamaño en megabytes del archivo MP4.',
          ],
          en: [
            'Solely the exact minute of the day the file was uploaded.',
            'Watch completion / loop re-watches, DM Shares, and Bookmarks/Saves.',
            'Stuffing 30 generic hashtags like #fyp #viral #music.',
            'The megabyte file size of the uploaded MP4.',
          ],
        },
        correctIndex: 1,
        explanation: {
          es: 'Dar "Like" es un reflejo casi pasivo; en cambio, ver el video dos veces, guardarlo para después o enviárselo a un amigo demuestra valor real para la plataforma.',
          en: 'Tapping "Like" is low-effort; re-watching a clip, bookmarking it, or sharing it via DM proves genuine user value that platforms aggressively reward.',
        },
      },
    ],
  },
];
