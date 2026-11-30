import { ChapterData } from '../types';

export const CHAPTERS_LEVEL_2: ChapterData[] = [
  {
    id: 4,
    level: 2,
    levelLabel: {
      es: 'NIVEL II • DERECHOS, SELLOS Y LANZAMIENTO',
      en: 'LEVEL II • RIGHTS, LABELS & RELEASE',
    },
    shortTitle: {
      es: 'Distribución Digital, ISRC y Derechos / SCD',
      en: 'Digital Distribution, ISRC & Rights / PROs',
    },
    title: {
      es: 'Distribución Digital, Metadatos Críticos (ISRC/UPC) y Propiedad Intelectual (Ley 17.336 / SCD)',
      en: 'Digital Distribution, Critical Metadata (ISRC/UPC) & Intellectual Property (Law 17.336 / PROs)',
    },
    subtitle: {
      es: 'Los dos derechos de toda canción grabada, sociedades de gestión colectiva y arquitectura global de cobro de regalías.',
      en: 'The two copyrights inside every recorded track, collective management societies, and global royalty collection.',
    },
    labTitle: {
      es: 'Checklist Legal + Calculadora de Regalías',
      en: 'Legal Release Checklist + Royalty Calculator',
    },
    labDescription: {
      es: 'Audita tus activos técnicos/legales pre-estreno y proyecta ingresos fonográficos y autorales en USD y CLP.',
      en: 'Audit pre-release technical/legal assets and project master and publishing royalties in USD and CLP.',
    },
    sections: [
      {
        id: '4-1',
        heading: {
          es: '1. La Dualidad Jurídica de Toda Canción: Obra Musical vs. Fonograma (Máster)',
          en: '1. The Dual Copyright Structure: Musical Composition vs. Sound Recording (Master)',
        },
        paragraphs: {
          es: [
            'El cimiento financiero y jurídico de la industria musical mundial —consagrado en Chile por la Ley N° 17.336 sobre Propiedad Intelectual y a nivel internacional por el Convenio de Berna y el Tratado de Roma— establece que cada canción grabada contiene DOS activos de propiedad intelectual independientes que generan flujos de dinero separados.',
            'El primero es el Derecho de Autor sobre la Obra Musical (letra y melodía/composición), que pertenece originariamente a los compositores y autores (y su eventual editora o "Publisher"). El segundo son los Derechos Conexos sobre el Fonograma o Máster (la fijación sonora específica grabada), donde convergen el Productor Fonográfico (quien financia y organiza por primera vez la fijación del máster: el artista autogestionado o un sello) y los Artistas Intérpretes o Ejecutantes (cantantes y músicos sesionistas que ejecutaron esa grabación).',
          ],
          en: [
            'The legal and financial bedrock of the global music business—codified in Chile under Intellectual Property Law No. 17.336 and internationally under the Berne and Rome Conventions—establishes that every recorded track contains TWO distinct intellectual property assets generating separate revenue streams.',
            'First is the Musical Work / Publishing Copyright (melody, harmony, and lyrics), originally owned by the songwriters/composers (and any Music Publisher). Second is the Sound Recording / Master & Neighboring Rights (the specific recorded audio fixation), shared under applicable law between the Phonographic Producer (the person or label who finances and takes responsibility for the master fixation) and Featured/Session Performers.',
          ],
        },
        table: {
          caption: {
            es: 'Mapa Completo de Regalías Musicales: Qué Derecho Genera, Quién Paga y Quién Recauda',
            en: 'Complete Music Royalty Map: Right Type, Payer Source, and Collection Entity',
          },
          headers: {
            es: ['Tipo de Derecho', 'Titular Originario', 'Identificador Estándar', 'Quién Recauda y Paga al Artista'],
            en: ['Right Category', 'Original Rightsholder', 'Standard Identifier', 'Collection & Payout Channel'],
          },
          rows: {
            es: [
              ['1. Reproducción Digital del Máster', 'Productor Fonográfico (Artista indie / Sello)', 'Código ISRC (por track) y UPC (por álbum)', 'Agregadora / Distribuidora Digital (DistroKid, Symphonic, CD Baby, The Orchard)'],
              ['2. Comunicación Pública Autor (Ejecución)', 'Autores y Compositores (Letra y Música)', 'Código ISWC + Número IPI del autor', 'Sociedad de Gestión Colectiva: SCD (Chile), ASCAP/BMI (EE.UU.), SGAE, SAYCO'],
              ['3. Regalías Mecánicas Editoriales', 'Autores / Editora Musical (Publishing)', 'ISWC + vinculación con ISRC', 'SCD / Administradora Editorial (Songtrust, Sentric, Sony Music Publishing, MLC)'],
              ['4. Derechos Conexos (Comunicación Pública)', 'Intérpretes Ejecutantes y Productor Fonográfico', 'ISRC + declaración de intérpretes', 'SCD / SCI / SPROF en Chile · SoundExchange (EE.UU. digital no interactivo)'],
            ],
            en: [
              ['1. Digital Master Streaming', 'Phonographic Producer (Indie Artist / Label)', 'ISRC (per track) & UPC (per release)', 'Digital Distributor / Aggregator (DistroKid, Symphonic, CD Baby, The Orchard)'],
              ['2. Performing Rights (Public Performance)', 'Songwriters & Composers', 'ISWC + Writer IPI Number', 'PRO / CMO: SCD (Chile), ASCAP/BMI (US), PRS, SGAE'],
              ['3. Mechanical Publishing Royalties', 'Songwriters / Music Publisher', 'ISWC linked to ISRC', 'CMO / Publishing Admin (SCD, The MLC in US, Songtrust, Sentric)'],
              ['4. Neighboring Rights (Public Broadcast)', 'Performers & Phonographic Producer', 'ISRC + Performer Lineup Registry', 'SCD / SCI / SPROF (Chile) · SoundExchange (US non-interactive digital)'],
            ],
          },
        },
      },
      {
        id: '4-2',
        heading: {
          es: '2. Ley 17.336 en Chile, Registro DDI y Gestión Colectiva en SCD',
          en: '2. Chilean Law 17.336, DDI Copyright Deposit & SCD Collective Management',
        },
        paragraphs: {
          es: [
            'En Chile, conforme a la Ley N° 17.336, el derecho de autor nace por el solo hecho de la creación de la obra; sin embargo, para contar con presunción legal de autoría y fecha cierta ante cualquier litigio o plagio, es altamente recomendable inscribir la obra ante el Departamento de Derechos Intelectuales (DDI — Servicio Nacional del Patrimonio Cultural), trámite en línea cuyo arancel referencial para obras musicales es muy accesible (aprox. 10% de una UTM, ~$6.700 CLP / USD $7).',
            'Adicionalmente, inscribir la obra en el DDI NO recauda dinero. Para cobrar derechos de comunicación pública (radio, TV, locales comerciales, conciertos en vivo y porcentaje autoral/conexo del streaming en Chile y convenios internacionales CISAC), el autor, intérprete y/o productor fonográfico debe afiliarse y declarar formalmente cada obra y fonograma en la Sociedad Chilena de Autores e Intérpretes Musicales (SCD). Subir una canción únicamente a DistroKid o TuneCore cobra solo la parte del Máster (~80% de la torta del DSP), dejando hasta un 15%–20% de regalías editoriales y conexas en "caja negra" ("Black Box") sin reclamar.',
          ],
          en: [
            'Under Chilean Law No. 17.336, copyright protection arises automatically upon creation; however, establishing prima facie legal proof of authorship and timestamp before courts requires registering the work with the Department of Intellectual Rights (DDI), an affordable online filing (~10% of a Chilean UTM, roughly $6,700 CLP / $7 USD).',
            'Crucially, government copyright registration does NOT collect royalties. To collect public performance, broadcast, live concert, and streaming composition/neighboring royalties in Chile and internationally via CISAC treaties, writers, performers, and master owners must affiliate with and register every work and sound recording with SCD (or their local PRO/CMO plus a publishing administrator). Uploading solely to a distributor like DistroKid collects only the Master share, leaving 15%–20% of publishing and neighboring royalties stranded in unclaimed "Black Box" pools.',
          ],
        },
      },
      {
        id: '4-3',
        heading: {
          es: '3. Identificadores Técnicos (ISRC, UPC, IPI, ISWC) y Selección de Distribuidora',
          en: '3. Technical Identifiers (ISRC, UPC, IPI, ISWC) and Distributor Architecture',
        },
        paragraphs: {
          es: [
            'En la cadena digital ningún pago ocurre por el título de la canción, sino por códigos alfanuméricos únicos. El código ISRC (International Standard Recording Code, ej. CL-XXX-26-00001) es la "cédula de identidad" perpetua de una grabación específica: si migras de distribuidora o incluyes un single previo dentro de un álbum (estrategia Waterfall), DEBES reutilizar exactamente el mismo ISRC para conservar el conteo de reproducciones y posición algorítmica.',
            'Al elegir distribuidora digital ("Aggregator"), distingue entre modelos de tarifa plana anual (ej. DistroKid, TuneCore: pagas USD $22–$40 anuales / ~$21.000–$38.500 CLP y retienes 100% de regalías del máster, pero si dejas de pagar anualidad sin contratar "Leave a Legacy" tu catálogo puede bajar), modelos de comisión sin anualidad (ej. CD Baby: pago único por lanzamiento + 9% comisión) y distribuidoras selectivas / Label Services (ej. Symphonic Partner, ONErpm select, Altafonte, The Orchard: cobran 15%–20% a cambio de soporte humano y gestión comercial directa con DSPs).',
          ],
          en: [
            'Digital royalty routing never relies on song titles; it runs strictly on unique alphanumeric identifiers. The ISRC (International Standard Recording Code, e.g., CL-XXX-26-00001) is the permanent fingerprint of a specific master recording: when migrating distributors or bundling a prior single inside an EP/album (Waterfall strategy), you MUST reuse the exact original ISRC to retain stream counts and playlist placements.',
            'When choosing a digital distributor, distinguish between annual flat-fee aggregators (e.g., DistroKid, TuneCore: $22–$40 USD/year keeping 100% of master royalties, though lapsing subscriptions risk catalog takedowns), one-time fee models (e.g., CD Baby: single upfront payment + 9% commission with permanent hosting), and selective Label Services partners (e.g., Symphonic Partner, The Orchard, Virgin/Ingrooves: 15%–20% share in exchange for dedicated DSP account managers).',
          ],
        },
        financialBox: {
          title: {
            es: 'Realidad Financiera del Pago por Stream (Modelo Pro-Rata y Umbral de 1.000 Streams)',
            en: 'Real Per-Stream Payout Economics (Pro-Rata Pool & 1,000-Stream Threshold)',
          },
          content: {
            es: 'Las plataformas no tienen una tarifa fija universal por reproducción: reparten la bolsa neta mensual de cada país ("Streamshare" pro-rata). En promedio ponderado LatAm/Global, Spotify liquida al máster entre USD $0.0022 y $0.0038 por stream ($2,1 a $3,6 CLP), mientras Apple Music promedia USD $0.0060 a $0.0080 ($5,7 a $7,7 CLP). Importante: desde 2024 Spotify exige que una pista supere al menos 1.000 reproducciones en los últimos 12 meses para devengar regalías fonográficas.',
            en: 'DSPs do not pay a flat universal rate per play; they divide each country’s monthly net revenue pool pro-rata ("Streamshare"). Blended LatAm/Global master payouts average $0.0022–$0.0038 USD ($2.1–$3.6 CLP) on Spotify and $0.0060–$0.0080 USD ($5.7–$7.7 CLP) on Apple Music. Crucial rule: Spotify requires a track to reach at least 1,000 streams within a rolling 12-month window to generate master recording royalties.',
          },
        },
      },
      {
        id: '4-4',
        heading: {
          es: '4. Estándares Técnicos de Entrega de Audio y Arte para Ingesta Sin Rechazos',
          en: '4. Master Audio & Artwork Delivery Specifications for Zero-Rejection Ingestion',
        },
        paragraphs: {
          es: [
            'Las distribuidoras rechazan miles de lanzamientos cada semana por incumplir controles de calidad ("Quality Control / QC"), haciendo perder las ventanas de pitch editorial. El estándar obligatorio exige archivos de audio sin compresión WAV estéreo a 24 bits (44.1 kHz o 48 kHz; para Dolby Atmos / Spatial Audio se entrega archivo ADM BWF independiente), dejando un techo de limitación ("True Peak") de -1.0 dBTP para evitar distorsión al transcodificar a Ogg Vorbis o AAC.',
            'En arte de portada, el estándar exige imagen cuadrada 3000 x 3000 píxeles en espacio de color RGB (JPG o PNG), sin borrosidad, sin logotipos de redes sociales o tiendas, sin precios, sin códigos QR y asegurando coincidencia exacta entre el texto de la portada (si lleva texto) y los metadatos declarados del lanzamiento.',
          ],
          en: [
            'Distributors reject thousands of releases weekly during Quality Control (QC) checks, derailing editorial pitch windows. Industry delivery standards require uncompressed stereo 24-bit WAV audio (44.1 kHz or 48 kHz; Dolby Atmos requires a separate ADM BWF master) with a -1.0 dBTP True Peak ceiling to prevent clipping during lossy AAC/Ogg transcoding.',
            'Cover artwork must be a crisp 3000 x 3000 pixel square in RGB color space (JPG or PNG), strictly free of social media handles, store logos, pricing text, QR codes, or third-party trademarks, with any cover text matching the exact metadata title and artist name.',
          ],
        },
      },
    ],
    commonMistakes: {
      es: [
        'Creer que subir la canción a DistroKid o TuneCore registra automáticamente los derechos de autor en Chile o recauda regalías de radio, TV y shows en vivo en SCD.',
        'Generar un código ISRC nuevo al volver a subir un single dentro de un álbum, perdiendo el historial de reproducciones y playlists acumuladas.',
        'Subir archivos MP3 o WAV recortados a 0.0 dBTP, o incluir arrobas de Instagram y logos en la portada 3000x3000 provocando rechazo en control de calidad.',
      ],
      en: [
        'Assuming that uploading a track to DistroKid or TuneCore registers copyright ownership or collects radio, TV, and live performance royalties from PROs like SCD.',
        'Generating a brand-new ISRC when bundling a previously released single onto an album, wiping out accumulated stream counts and playlist links.',
        'Uploading MP3s or clipped 0.0 dBTP masters, or placing Instagram handles/logos on cover art—triggering immediate distributor QC rejection.',
      ],
    },
    actionableSteps: {
      es: [
        'Completa la lista de verificación pre-lanzamiento y simula tus ingresos en CLP y USD usando la Calculadora de Regalías del Laboratorio Práctico.',
        'Inscribe tus obras inéditas en el DDI (Propiedad Intelectual Chile) y declara tanto el boletín de obra (autor) como la ficha fonográfica (productor/intérpretes) en SCD.',
        'Crea una planilla maestra en la nube donde respaldes el código ISRC, UPC, fecha de lanzamiento, WAV 24-bit e instrumental ("TV Track") de cada canción de tu catálogo.',
      ],
      en: [
        'Complete the pre-release QC checklist and project your CLP/USD earnings inside this chapter’s Royalty Calculator Lab.',
        'Register unpublished compositions with your national copyright office (DDI in Chile) and file both work and sound recording declarations with SCD / your PRO.',
        'Maintain a cloud Master Catalog Ledger storing every track’s ISRC, UPC, release date, 24-bit WAV master, and instrumental ("TV Track") stem.',
      ],
    },
    quiz: [
      {
        id: 1,
        question: {
          es: 'Conforme a la Ley N° 17.336 de Propiedad Intelectual y tratados internacionales, ¿cuáles son los dos activos jurídicos distintos presentes en toda canción grabada?',
          en: 'Under Chilean Intellectual Property Law No. 17.336 and international treaties, what two distinct copyright assets exist inside every recorded song?',
        },
        options: {
          es: [
            'El videoclip promocional y el afiche del concierto.',
            'La Obra Musical (letra y composición, protegida por Derecho de Autor) y el Fonograma o Máster (la fijación sonora grabada, protegida por Derechos Conexos).',
            'La cuenta de Spotify for Artists y el perfil de Instagram.',
            'Únicamente el archivo MP3 subido a internet.',
          ],
          en: [
            'The music video and the tour poster.',
            'The Musical Work / Composition (lyrics & melody, Author’s Right/Publishing) and the Sound Recording / Master (specific audio fixation, Neighboring/Master Rights).',
            'The Spotify for Artists login and the Instagram account.',
            'Only the compressed MP3 file uploaded online.',
          ],
        },
        correctIndex: 1,
        explanation: {
          es: 'Separar la Obra Musical (composición/editorial) del Fonograma (máster/grabación) es indispensable para entender quién es dueño de qué porcentaje y por qué existen dos vías paralelas de recaudación.',
          en: 'Separating the Composition (publishing) from the Sound Recording (master) is foundational to structuring ownership splits and capturing all royalty streams.',
        },
      },
      {
        id: 2,
        question: {
          es: 'Si eres un artista independiente en Chile que compuso, produjo y financió 100% su grabación pero SOLO subió el tema a una distribuidora básica (ej. DistroKid) sin declararlo en SCD ni administradora editorial, ¿qué ocurre con tus regalías?',
          en: 'If an independent Chilean artist writes, produces, and self-funds 100% of a track, but ONLY uploads it to a basic distributor without registering with SCD or a publishing admin, what happens to their royalties?',
        },
        options: {
          es: [
            'La distribuidora básica recauda automáticamente radio chilena, televisión abierta, conciertos en vivo y el 100% autoral.',
            'Cobras las regalías digitales del Máster, pero dejas sin recaudar tus regalías de derecho de autor (comunicación pública/mecánicas) y derechos conexos de radio, TV y ejecución.',
            'Pierdes legalmente la propiedad de la canción a los 30 días.',
            'Spotify te paga el doble para compensar la falta de sociedad de gestión.',
          ],
          en: [
            'The basic distributor automatically collects domestic radio, broadcast TV, live venue royalties, and 100% of public performance fees.',
            'You collect digital Master royalties, while leaving your songwriting (performing/mechanical) and broadcast neighboring royalties uncollected in Black Box pools.',
            'You legally forfeit copyright ownership after 30 days.',
            'Spotify doubles your payout to compensate for having no PRO.',
          ],
        },
        correctIndex: 1,
        explanation: {
          es: 'Una agregadora estándar solo distribuye y recauda el derecho del Productor Fonográfico en tiendas digitales; los derechos autorales y conexos requieren declaración ante SCD y/o administración editorial.',
          en: 'Standard distributors only collect digital master royalties; songwriting performance/mechanicals and broadcast neighboring rights require PRO/CMO (SCD) and publishing registration.',
        },
      },
      {
        id: 3,
        question: {
          es: '¿Qué función cumple el código ISRC y qué regla debe respetarse al incluir un single ya publicado dentro de un álbum posterior?',
          en: 'What is the purpose of an ISRC code, and what rule must be followed when including a previously released single on a subsequent album?',
        },
        options: {
          es: [
            'Identifica de forma única esa grabación sonora específica; al incluirla en un álbum se debe ingresar EXACTAMENTE el mismo ISRC original para conservar sus reproducciones y enlaces de playlists.',
            'Identifica al diseñador gráfico de la portada y debe cambiarse todos los meses.',
            'Es un código postal tributario exclusivo para pagar impuestos en EE.UU.',
            'Debe crearse un ISRC nuevo cada vez que se comparte el enlace en redes sociales.',
          ],
          en: [
            'It uniquely identifies that specific sound recording; when bundling the single into an album, you must enter the EXACT original ISRC to preserve stream counts and playlist placements.',
            'It identifies the graphic designer of the cover art and must be changed monthly.',
            'It is a US-only postal tax routing code.',
            'A brand-new ISRC must be generated every time the link is shared on social media.',
          ],
        },
        correctIndex: 0,
        explanation: {
          es: 'El ISRC identifica la grabación individual (mientras el UPC identifica el producto/empaque completo). Mantener el mismo ISRC vincula ambas entregas ("track linking") en Spotify.',
          en: 'The ISRC identifies the individual recording (whereas the UPC identifies the release package). Reusing the exact ISRC enables track linking across singles and albums.',
        },
      },
      {
        id: 4,
        question: {
          es: '¿Cuál es la diferencia en Chile entre inscribir una canción en el DDI (Departamento de Derechos Intelectuales) y declararla en la SCD?',
          en: 'In Chile, what is the difference between registering a song with the DDI (Department of Intellectual Rights) versus declaring it with SCD?',
        },
        options: {
          es: [
            'Son exactamente la misma institución estatal con distinto nombre.',
            'El DDI otorga registro público y prueba legal de autoría/fecha cierta ante plagios, mientras que la SCD es la entidad de gestión colectiva que recauda y reparte regalías económicas por uso de la obra/fonograma.',
            'El DDI distribuye la música a Spotify y la SCD diseña las portadas.',
            'Inscribir en el DDI prohíbe posteriormente afiliarse a la SCD.',
          ],
          en: [
            'They are the exact same government agency under two names.',
            'DDI provides official public copyright registration and evidentiary proof of authorship, whereas SCD is the collective management organization that collects and distributes performance and neighboring royalties.',
            'DDI distributes music to Spotify while SCD designs album covers.',
            'Registering with DDI legally bars joining SCD.',
          ],
        },
        correctIndex: 1,
        explanation: {
          es: 'El registro en el DDI cumple una función probatoria jurídica; la declaración en SCD cumple la función económica de monitoreo, licenciamiento, recaudación y liquidación de derechos.',
          en: 'DDI registration serves a legal evidentiary role; SCD declaration serves the commercial role of licensing, monitoring, collecting, and paying royalties.',
        },
      },
      {
        id: 5,
        question: {
          es: 'Desde la actualización de políticas de regalías de Spotify en 2024, ¿qué umbral mínimo anual debe alcanzar una pista para generar pago de regalías fonográficas?',
          en: 'Under Spotify’s modernized royalty policy introduced in 2024, what minimum annual stream threshold must a track reach to generate master recording royalties?',
        },
        options: {
          es: [
            '1 reproducción al año.',
            'Al menos 1.000 reproducciones dentro de los últimos 12 meses móviles.',
            '1.000.000 de reproducciones en su primera semana.',
            '50.000 seguidores verificados en TikTok.',
          ],
          en: [
            '1 stream per year.',
            'At least 1,000 streams within a rolling 12-month period.',
            '1,000,000 streams during its debut week.',
            '50,000 verified followers on TikTok.',
          ],
        },
        correctIndex: 1,
        explanation: {
          es: 'Las pistas que registran menos de 1.000 reproducciones en 12 meses no devengan pago fonográfico en Spotify; esos centavos fragmentados reingresan al pozo general ("Streamshare") de pistas activas.',
          en: 'Tracks under 1,000 streams in a rolling 12-month window do not generate Spotify master payouts; micro-fractions are reallocated into the active Streamshare pool.',
        },
      },
      {
        id: 6,
        question: {
          es: '¿Quién es jurídicamente el "Productor Fonográfico" en una grabación 100% autofinanciada y organizada por el propio artista independiente?',
          en: 'Legally speaking, who is the "Phonographic Producer" on a recording 100% financed and organized by an independent artist?',
        },
        options: {
          es: [
            'El ingeniero que operó la consola durante dos horas a sueldo fijo.',
            'El propio artista independiente (persona natural o su sociedad), por tener la iniciativa, responsabilidad y financiamiento de la primera fijación sonora del máster.',
            'La empresa distribuidora digital de tarifa plana anual.',
            'Automáticamente la plataforma de streaming donde se sube.',
          ],
          en: [
            'The freelance mixing engineer hired on a flat work-for-hire fee.',
            'The independent artist (or their company), as the party taking financial initiative and responsibility for the initial fixation of the master.',
            'The flat-fee annual digital aggregator.',
            'Automatically the streaming platform hosting the audio.',
          ],
        },
        correctIndex: 1,
        explanation: {
          es: 'No confundir "productor musical/artístico" (quien dirige el arreglo en el estudio) con "Productor Fonográfico" (el titular jurídico dueño del máster que financia la grabación).',
          en: 'Never confuse the creative "music producer" (studio arranger) with the legal "Phonographic Producer" (the master owner who finances the sound recording fixation).',
        },
      },
      {
        id: 7,
        question: {
          es: '¿Cuál es el estándar técnico recomendado de audio y arte para evitar rechazos de Control de Calidad (QC) en distribuidoras profesionales?',
          en: 'What is the recommended audio and artwork delivery standard to pass distributor Quality Control (QC) without rejection?',
        },
        options: {
          es: [
            'Audio MP3 a 128 kbps y portada vertical 1080x1920 con logos de Spotify e Instagram.',
            'Audio WAV sin compresión a 24-bit (44.1 o 48 kHz, techo -1.0 dBTP) y portada cuadrada 3000x3000 px en RGB limpia, sin logos de tiendas ni redes sociales.',
            'Nota de voz en formato M4A y fotografía de 400x400 píxeles en CMYK.',
            'Video MP4 renombrado manualmente como .wav.',
          ],
          en: [
            '128 kbps MP3 audio and a 1080x1920 vertical cover featuring Spotify and Instagram logos.',
            'Uncompressed 24-bit WAV audio (44.1 or 48 kHz, -1.0 dBTP True Peak) and a clean 3000x3000 px RGB square cover free of store/social logos.',
            'M4A voice memo and a 400x400 px CMYK image.',
            'An MP4 video file manually renamed to .wav.',
          ],
        },
        correctIndex: 1,
        explanation: {
          es: 'Entregar WAV 24-bit con headroom de -1.0 dBTP habilita insignias Hi-Res/Lossless y evita distorsión por conversión, mientras el arte 3000x3000 RGB limpio cumple las guías estrictas de Apple y Spotify.',
          en: '24-bit WAV with -1.0 dBTP headroom qualifies for Lossless/Hi-Res tiers and prevents transcoding distortion, while clean 3000x3000 RGB art satisfies strict Apple/Spotify specs.',
        },
      },
      {
        id: 8,
        question: {
          es: '¿Qué diferencia existe entre el modelo de una agregadora de tarifa anual (ej. DistroKid) frente a una distribuidora de "Label Services" selectiva (ej. Symphonic Partner / The Orchard)?',
          en: 'How does an annual flat-fee aggregator (e.g., DistroKid) differ from a selective "Label Services" distributor (e.g., Symphonic Partner / The Orchard)?',
        },
        options: {
          es: [
            'Las agregadoras de tarifa anual se quedan con el 85% del máster a perpetuidad.',
            'La agregadora anual cobra una membresía fija entregando 100% de regalías en autoservicio, mientras Label Services trabaja por porcentaje (15%–20%) ofreciendo soporte humano y gestión comercial.',
            'Las distribuidoras de Label Services no entregan música a Apple Music.',
            'Solo las agregadoras anuales pueden generar códigos UPC.',
          ],
          en: [
            'Flat-fee aggregators take 85% permanent ownership of your master.',
            'Flat-fee aggregators charge a fixed subscription for self-serve 100% royalty payouts, whereas Label Services work on a revenue share (15%–20%) offering human account support and DSP trade marketing.',
            'Label Services distributors cannot deliver to Apple Music.',
            'Only flat-fee aggregators are allowed to issue UPC codes.',
          ],
        },
        correctIndex: 1,
        explanation: {
          es: 'Para un artista inicial el autoservicio de tarifa plana minimiza costos; cuando el catálogo escala en volumen, ceder 15% a un socio con equipo comercial directo puede multiplicar oportunidades.',
          en: 'Self-serve flat fees suit early releases, whereas established catalogs often trade a 15% distribution share for dedicated human pitching, sync support, and accounting split tools.',
        },
      },
      {
        id: 9,
        question: {
          es: '¿Qué identifica el código IPI (Interested Parties Information) asignado por sociedades como la SCD?',
          en: 'What does an IPI (Interested Parties Information) number assigned by societies like SCD uniquely identify?',
        },
        options: {
          es: [
            'El número de serie del disco duro donde se grabó la batería.',
            'Identifica de forma única internacional a cada autor, compositor o editora musical en las bases globales CISAC para enrutar sus regalías sin confusión de nombres.',
            'El código de barras impreso en discos de vinilo físicos.',
            'La dirección IP del computador que subió el videoclip a YouTube.',
          ],
          en: [
            'The serial number of the studio hard drive.',
            'It uniquely identifies a songwriter, composer, or music publisher globally across CISAC databases to route publishing royalties without name collisions.',
            'The physical barcode printed on vinyl jackets.',
            'The IP address used to upload a YouTube video.',
          ],
        },
        correctIndex: 1,
        explanation: {
          es: 'El número IPI (de 9 a 11 dígitos) evita errores entre autores con nombres similares en todo el planeta y es indispensable en todo Split Sheet profesional.',
          en: 'The 9-to-11 digit IPI number prevents homonym mix-ups across global societies and is mandatory on every professional Split Sheet.',
        },
      },
      {
        id: 10,
        question: {
          es: '¿Por qué el pago por cada 1.000 streams varía mes a mes incluso dentro de la misma plataforma de streaming?',
          en: 'Why does the per-1,000-stream payout rate fluctuate month to month even within the exact same streaming platform?',
        },
        options: {
          es: [
            'Porque las plataformas deciden arbitrariamente el monto tirando dados.',
            'Porque bajo el modelo pro-rata depende del país desde donde te escucharon, si el oyente usó cuenta Premium o gratuita con anuncios, y del total global de streams de ese mes.',
            'Porque las canciones en tonalidad menor pagan un 30% menos que las canciones en tonalidad mayor.',
            'Porque depende del horario diurno o nocturno en que se reprodujo.',
          ],
          en: [
            'Because platforms pick random payout rates each month.',
            'Because under the pro-rata model, payouts depend on listener country, Premium vs. ad-supported tier mix, and total platform-wide stream volume that month.',
            'Because minor-key songs pay 30% less than major-key songs.',
            'Because night-time streams pay half as much as daytime streams.',
          ],
        },
        correctIndex: 1,
        explanation: {
          es: 'Un stream de un suscriptor Premium en EE.UU. o Reino Unido aporta varias veces más al pozo pro-rata que un stream gratuito financiado por anuncios en un mercado emergente.',
          en: 'A Premium subscriber stream in a high-ARPU market contributes several times more to the pro-rata pool than an ad-supported free-tier stream in an emerging economy.',
        },
      },
    ],
  },
  {
    id: 5,
    level: 2,
    levelLabel: {
      es: 'NIVEL II • DERECHOS, SELLOS Y LANZAMIENTO',
      en: 'LEVEL II • RIGHTS, LABELS & RELEASE',
    },
    shortTitle: {
      es: 'Contratos con Sellos y Split Sheets',
      en: 'Record Deals, Recoupment & Split Sheets',
    },
    title: {
      es: 'Ingeniería Contractual Discográfica, Matemática del Recoupment y Split Sheets Legales',
      en: 'Record Deal Engineering, Recoupment Mathematics & Binding Split Sheets',
    },
    subtitle: {
      es: 'Cómo auditar contratos discográficos, calcular deudas recuperables antes de firmar y blindar coautorías.',
      en: 'How to audit label agreements, calculate recoupable debt before signing, and protect co-writing splits.',
    },
    labTitle: {
      es: 'Simulador Sello vs. Indie (Recoupment) + Split Sheet',
      en: 'Label vs. Indie Simulator (Recoupment) + Split Sheet',
    },
    labDescription: {
      es: 'Calcula cuántos streams exige recuperar un adelanto, evalúa cláusulas críticas y genera tu Split Sheet 100%.',
      en: 'Calculate exact streams required to recoup an advance, audit critical clauses, and generate a 100% Split Sheet.',
    },
    sections: [
      {
        id: '5-1',
        heading: {
          es: '1. Tipología de Contratos en la Industria Moderna: Cesión, 360°, Licencia y Distribución',
          en: '1. Modern Deal Structures: Traditional Royalty, 360°, Fixed Licensing & Label Services',
        },
        paragraphs: {
          es: [
            'Firmar con un sello discográfico no es intrínsecamente bueno ni malo: es una operación de financiamiento y apalancamiento comercial cuyo costo financiero debes calcular como cualquier socio empresarial. Hoy coexisten cuatro estructuras contractuales principales con impactos patrimoniales radicalmente distintos sobre tu catálogo.',
            'En un Contrato Discográfico Tradicional o 360°, el sello suele exigir la cesión de propiedad del máster (a perpetuidad o por el máximo plazo legal) reteniendo entre el 75% y el 85% de los ingresos fonográficos; en la modalidad 360°, el sello participa además con un 10% a 25% de tus ingresos no fonográficos (conciertos en vivo, merchandising, patrocinios de marcas e incluso publishing). En contraste, un Contrato de Licencia Temporal arrienda el máster al sello por un plazo acotado (ej. 5 a 10 años, revirtiendo luego el 100% al artista) con repartos cercanos a 50/50 neto, mientras un acuerdo de Label Services / Distribución deja el 100% de propiedad del máster en manos del artista cobrando solo un 15%–25% por distribución y marketing acordado.',
          ],
          en: [
            'Signing a record deal is neither inherently good nor inherently bad—it is a venture financing and commercial leverage transaction whose true cost of capital must be modeled precisely. Four primary deal archetypes dominate today’s industry, carrying vastly different long-term equity consequences.',
            'Under a Traditional Royalty or 360° Deal, the label typically acquires ownership of the masters (in perpetuity or life-of-copyright), keeping 75%–85% of master receipts; in a 360° structure, the label additionally takes 10%–25% of ancillary non-recording income (live touring, merchandise, brand endorsements, and sometimes publishing). Conversely, a Fixed-Term License Deal leases the master for a limited window (e.g., 5–10 years before reverting 100% to the artist) often on a 50/50 net profit split, while a Label Services / Distribution Deal leaves 100% master ownership with the artist for a 15%–25% service commission.',
          ],
        },
        table: {
          caption: {
            es: 'Matriz Comparativa de Acuerdos Discográficos Contemporáneos',
            en: 'Comparative Matrix of Contemporary Record & Distribution Deals',
          },
          headers: {
            es: ['Tipo de Contrato', 'Dueño del Máster', '% Artista Habitual', 'Participación en Shows/Merch'],
            en: ['Deal Structure', 'Master Ownership', 'Typical Artist Share', 'Share of Live/Merch'],
          },
          rows: {
            es: [
              ['Sello Tradicional (Royalty Deal)', 'Sello (Perpetuidad / Cesión)', '15% – 22% (sobre ingreso neto)', 'No (0%)'],
              ['Contrato 360° (Múltiples Derechos)', 'Sello (Perpetuidad / Largo plazo)', '16% – 24% máster', 'Sí: sello toma 10% – 25% de shows/merch/marcas'],
              ['Licencia Temporal / Net Profit Split', 'Artista (revierte tras 5–10 años)', '50% de utilidad neta', 'No (salvo pacto específico acotado)'],
              ['Distribución / Label Services', '100% Artista en todo momento', '75% – 85% (o 100% con fee anual)', 'No (0%)'],
            ],
            en: [
              ['Traditional Royalty Deal', 'Label (Perpetuity / Assignment)', '15% – 22% royalty rate', 'No (0%)'],
              ['360° Multiple-Rights Deal', 'Label (Perpetuity / Long-term)', '16% – 24% master royalty', 'Yes: label takes 10% – 25% of live/merch/brands'],
              ['Fixed-Term License / Net Profit', 'Artist (reverts after 5–10 yrs)', '50% of net profits', 'No (unless narrowly negotiated)'],
              ['Distribution / Label Services', '100% Artist at all times', '75% – 85% (or 100% w/ flat fee)', 'No (0%)'],
            ],
          },
        },
      },
      {
        id: '5-2',
        heading: {
          es: '2. La Matemática Exacta del "Recoupment" (Recuperación de Adelantos)',
          en: '2. The Exact Mathematics of "Recoupment" (Advance Recovery)',
        },
        paragraphs: {
          es: [
            'La trampa financiera que más sorprende a músicos sin asesoría legal es creer que un "Adelanto Discográfico" ("Advance") es un bono de regalo, o creer que se recupera con el 100% del dinero que genera la canción. En realidad, un adelanto —junto con los costos recuperables de grabación, videoclips y porcentaje recuperable de marketing— se descuenta EXCLUSIVAMENTE de la pequeña fracción de regalías del artista ("Artist Royalty Pool").',
            'Veamos un caso numérico real en pesos chilenos y dólares: supongamos que un sello invierte una bolsa recuperable total de $8.000.000 CLP (~USD $8.330) compuesta por $4.500.000 de adelanto al artista, $2.000.000 de estudio y $1.500.000 de marketing recuperable, pactando una regalía para el artista del 20%. Para que el 20% del artista sume $8.000.000 CLP y salde su cuenta ("Recoup"), el catálogo debe facturar primero $40.000.000 CLP brutos (~USD $41.665) para el sello (`Deuda Recuperable / 0,20`). A un pago promedio de $3 CLP por stream (~USD $0.0031), la canción necesita **13.333.333 reproducciones** antes de que el artista reciba $1 peso adicional en su cuenta corriente; mientras tanto, el sello ya cobró $32.000.000 CLP limpios de su 80%.',
          ],
          en: [
            'The single biggest financial shock for unrepresented musicians is assuming a label "Advance" is a signing bonus, or assuming it recoups from 100% of gross song revenue. In reality, recoupable advances—alongside recoupable studio, video, and marketing costs—are paid back EXCLUSIVELY out of the artist’s minority royalty fraction ("off the artist’s share").',
            'Examine the exact math: suppose a label deploys $8,330 USD ($8,000,000 CLP) in total recoupable costs ($4,500,000 CLP advance + $2,000,000 studio + $1,500,000 recoupable marketing) at a 20% artist royalty rate. For the artist’s 20% slice to accumulate $8,000,000 CLP and reach "Recoupment," the release must first generate $40,000,000 CLP (~$41,665 USD) in gross label receipts (`Recoupable Debt / 0.20`). At ~$0.0031 USD ($3 CLP) per stream, the song requires **13,333,333 streams** before the artist sees a single additional dollar—while the label has already pocketed $32,000,000 CLP from its 80% share.',
          ],
        },
        financialBox: {
          title: {
            es: 'Fórmula Maestra de Punto de Equilibrio (Recoupment Point)',
            en: 'Master Formula for Recoupment Break-Even Point',
          },
          content: {
            es: 'Facturación Bruta Necesaria = Costos Totales Recuperables ÷ (% Regalía del Artista / 100). Streams Necesarios para Recuperar = Facturación Bruta Necesaria ÷ Ingreso Promedio por Stream. Usa siempre el Simulador interactivo de este capítulo antes de firmar cualquier carta de oferta ("Deal Memo").',
            en: 'Required Gross Receipts = Total Recoupable Balance ÷ (Artist Royalty % / 100). Streams Required to Recoup = Required Gross Receipts ÷ Blended Per-Stream Rate. Always run every Deal Memo through this chapter’s interactive Recoupment Simulator before signing.',
          },
        },
      },
      {
        id: '5-3',
        heading: {
          es: '3. Semáforo de Cláusulas Críticas: Qué Negociar Sí o Sí con un Abogado Musical',
          en: '3. Critical Clause Traffic Light: Non-Negotiable Red Flags in Label Contracts',
        },
        paragraphs: {
          es: [
            'Todo contrato es negociable antes de estampar la firma. Existen cinco cláusulas críticas que pueden hipotecar una carrera si no se acotan: (1) Cesión a Perpetuidad vs. Plazo de Reversión (exige que el máster revierta en 7–12 años); (2) Colateralización Cruzada ("Cross-Collateralization", donde las pérdidas de un disco se cobran contra las ganancias de otro disco o incluso contra el contrato editorial: prohibido cruzar máster con publishing); (3) Opciones Unilaterales ("Option Periods": evita entregar más de 1 o 2 opciones unilaterales al sello sin aumento escalonado de adelanto mínimo garantizado); (4) Compromiso de Lanzamiento ("Release Commitment": si el sello congela tu disco en un cajón por más de 6 meses tras entregarlo, debes quedar libre para recuperarlo); y (5) Cláusula de Contabilidad y Auditoría anual.',
          ],
          en: [
            'Every contract clause is negotiable prior to signing. Five critical provisions determine whether a deal accelerates or traps an artist’s career: (1) Perpetual Assignment vs. Reversion Term (negotiate master reversion after 7–12 years); (2) Cross-Collateralization (where unrecouped balances on one project eat profits from another—never allow master debt to cross-collateralize publishing royalties); (3) Unilateral Option Periods (cap unilateral label options at 1–2 cycles with mandatory minimum advance escalators); (4) Release Commitment (if the label shelves your delivered record beyond 6 months, termination and master return must trigger); and (5) Audit & Accounting Clauses.',
          ],
        },
      },
      {
        id: '5-4',
        heading: {
          es: '4. El Acuerdo de Split Sheet: Higiene Legal entre Coautores, Músicos y Productores',
          en: '4. The Split Sheet Agreement: Legal Hygiene Among Co-Writers & Producers',
        },
        paragraphs: {
          es: [
            'El 70% de las disputas judiciales y bloqueos de canciones exitosas en bandas y escenas urbanas ocurre entre amigos que grabaron juntos en un home studio sin firmar una hoja de reparto ("Split Sheet") el mismo día de la sesión. Cuando una canción despega o recibe una oferta de sincronización para Netflix o publicidad por USD $10.000 ($9.600.000 CLP), ninguna agencia pagará un centavo si los porcentajes no están firmados por el 100% de los involucrados ("Chain of Title" limpia).',
            'Un Split Sheet ejecutivo separa con claridad dos columnas que suman cada una exactamente 100%: (A) Porcentaje de Composición / Obra Editorial (quienes escribieron letra, melodía o estructura armónica fundamental) y (B) Porcentaje de Regalías del Máster / Puntos de Productor (ej. acordar si al productor musical se le pagó un honorario fijo de $250.000–$600.000 CLP más 3%–5% de puntos de regalía, o si trabajó a riesgo compartido 50/50 sobre el máster).',
          ],
          en: [
            'Over 70% of costly catalog freezes and indie band disputes erupt among friends who wrote a song together in a bedroom studio without signing a Split Sheet at the end of the session. When a track goes viral or lands a $10,000 USD ($9,600,000 CLP) Netflix or commercial sync offer, music supervisors immediately walk away if 100% of writers and master owners cannot produce a clean, signed Chain of Title.',
            'An executive Split Sheet cleanly separates two distinct columns, each totaling strictly 100%: (A) Publishing / Composition Share (contributors to lyrics, top-line melody, or core songwriting) and (B) Master Royalty Share / Producer Points (documenting whether the producer received a flat fee of $300–$650 USD plus 3%–5% master points, or co-invested as a 50/50 master partner).',
          ],
        },
      },
    ],
    commonMistakes: {
      es: [
        'Asumir que un adelanto de $5.000.000 CLP es ganancia regalada y gastarlo en consumo personal en lugar de producción estratégica, ignorando que es deuda recuperable contra tu propio %.',
        'Dejar para "cuando la canción se pegue" la conversación de porcentajes con el productor musical o beatmaker.',
        'Aceptar contratos de arrendamiento no exclusivo de beats ("MP3 Lease" de USD $29 en internet) creyendo que otorgan propiedad exclusiva e ilimitada del máster sin leer los topes de reproducciones.',
      ],
      en: [
        'Treating a $5,000 USD label advance as free bonus cash rather than recoupable debt deducted strictly against your minority royalty percentage.',
        'Postponing the percentage conversation with co-writers or beatmakers until "after the song blows up."',
        'Purchasing a $29 USD non-exclusive online "Beat Lease" without reading its stream caps (e.g., 50,000 stream limit) or Content ID restrictions.',
      ],
    },
    actionableSteps: {
      es: [
        'Simula en el Laboratorio Práctico (columna derecha) distintos escenarios de Adelanto y % de Regalía para visualizar exactamente cuántos millones de streams exige el recoupment.',
        'Completa los colaboradores de tu próximo lanzamiento en el Generador de Split Sheet verificando que Composición y Máster sumen cada uno 100%.',
        'Imprime o exporta en PDF tu Split Sheet desde Marketing & Legal Studio y haz que todos los coautores lo firmen con RUT e IPI antes de subir el single a la distribuidora.',
      ],
      en: [
        'Model different Advance and Royalty % scenarios in the right-hand Practical Lab to visualize exact stream thresholds needed for recoupment.',
        'Enter all song collaborators in the Split Sheet Generator, verifying that both Publishing and Master columns total strictly 100%.',
        'Export your Split Sheet PDF via Marketing & Legal Studio and collect signed IDs and IPI numbers before uploading your release.',
      ],
    },
    quiz: [
      {
        id: 1,
        question: {
          es: 'En un contrato discográfico tradicional, ¿de qué bolsa de dinero se recupera ("recoup") el adelanto entregado al artista?',
          en: 'Under a standard traditional record deal, from which pool of money is the artist’s advance recouped?',
        },
        options: {
          es: [
            'Del 100% de los ingresos brutos totales desde el primer peso generado.',
            'Exclusivamente de la fracción porcentual de regalías que le corresponde al artista (ej. de su 20%), no del 80% que retiene el sello.',
            'De fondos estatales no reembolsables.',
            'El adelanto nunca se recupera ni se descuenta de futuras liquidaciones.',
          ],
          en: [
            'From 100% of gross revenue starting from the very first dollar.',
            'Exclusively out of the artist’s minority royalty share (e.g., their 20%), never out of the label’s 80% share.',
            'From non-repayable government arts grants.',
            'Advances are signing gifts that are never deducted from future royalties.',
          ],
        },
        correctIndex: 1,
        explanation: {
          es: 'El recoupment opera contra la cuenta de regalías del artista ("artist royalty share"). Por eso con un 20% de regalía el catálogo debe generar 5 veces el monto de la deuda recuperable para alcanzar punto de equilibrio.',
          en: 'Recoupment comes strictly off the artist’s royalty fraction. At a 20% royalty rate, the catalog must generate 5x the recoupable balance in gross revenue before the artist becomes recouped.',
        },
      },
      {
        id: 2,
        question: {
          es: 'Cálculo práctico: Si recibes una deuda total recuperable (adelanto + costos) de $6.000.000 CLP con una regalía del 20%, ¿cuánto ingreso bruto debe facturar el máster para que recuperes ("recoup") tu cuenta al 100%?',
          en: 'Practical math: If your total recoupable balance (advance + costs) is $6,000 USD at a 20% artist royalty rate, how much gross master revenue must be generated for your account to fully recoup?',
        },
        options: {
          es: [
            '$6.000.000 CLP brutos.',
            '$30.000.000 CLP brutos ($6.000.000 dividido por 0,20).',
            '$1.200.000 CLP brutos.',
            '$12.000.000 CLP brutos.',
          ],
          en: [
            '$6,000 USD gross.',
            '$30,000 USD gross ($6,000 divided by 0.20).',
            '$1,200 USD gross.',
            '$12,000 USD gross.',
          ],
        },
        correctIndex: 1,
        explanation: {
          es: 'El 20% de $30.000.000 es exactamente $6.000.000. Recién a partir del peso $30.000.001 de facturación neta del sello comienzas a cobrar regalías líquidas.',
          en: '20% of $30,000 equals $6,000. Only after gross receipts surpass $30,000 does the artist begin receiving net cash royalty checks.',
        },
      },
      {
        id: 3,
        question: {
          es: '¿Qué distingue específicamente a un "Contrato 360°" frente a un contrato discográfico clásico?',
          en: 'What specifically distinguishes a "360° Deal" from a traditional recording-only contract?',
        },
        options: {
          es: [
            'Que el contrato dura exactamente 360 días corridos.',
            'Que el sello participa porcentualmente no solo de la música grabada, sino también de ingresos colaterales del artista como shows en vivo, merchandising, patrocinios de marcas y/o editorial.',
            'Que obliga a grabar todos los videoclips con cámaras de realidad virtual en 360 grados.',
            'Que entrega el 100% de las ganancias de conciertos y másters al artista sin comisiones.',
          ],
          en: [
            'The contract term lasts exactly 360 calendar days.',
            'The label takes a percentage not only of recorded music, but also of ancillary artist revenue streams such as live touring, merchandise, brand sponsorships, and/or publishing.',
            'It mandates filming all music videos in 360-degree virtual reality.',
            'It grants 100% of master and touring profits to the artist with zero commission.',
          ],
        },
        correctIndex: 1,
        explanation: {
          es: 'Los acuerdos 360° buscan capturar valor de todas las líneas de negocio de la marca artística; solo tienen sentido si el sello aporta capital real e infraestructura comprobable para hacer crecer esos rubros.',
          en: '360° deals capture percentages across multiple artist verticals; they are only justifiable when the label invests substantial capital and active infrastructure to grow those exact verticals.',
        },
      },
      {
        id: 4,
        question: {
          es: 'Si una canción no alcanza a recuperar el adelanto discográfico durante su vida comercial (queda "unrecouped"), ¿qué ocurre por regla general salvo incumplimiento de entrega del artista?',
          en: 'If a released album fails to recoup its advance commercially (remains "unrecouped") despite the artist fulfilling all delivery obligations, what is the standard legal rule?',
        },
        options: {
          es: [
            'El sello embarga la vivienda familiar del cantante.',
            'El adelanto es recuperable únicamente contra futuras regalías ("recoupable, non-returnable"): el artista no devuelve dinero de su bolsillo, pero tampoco cobra regalías mientras subsista saldo negativo.',
            'La deuda pasa automáticamente a los músicos sesionistas contratados.',
            'Spotify asume el pago de la diferencia al sello.',
          ],
          en: [
            'The label seizes the vocalist’s personal residence.',
            'Advances are "recoupable, not returnable": the artist does not repay cash out of pocket, though they receive zero ongoing royalties until the negative balance is cleared.',
            'The debt transfers automatically to hired session musicians.',
            'Spotify reimburses the label for the shortfall.',
          ],
        },
        correctIndex: 1,
        explanation: {
          es: 'El riesgo comercial lo corre el sello sobre las regalías futuras (salvo si el artista incumple y no entrega el disco prometido, caso en que sí pueden exigir devolución). Pero cuidado con la colateralización cruzada con discos siguientes.',
          en: 'Provided the artist delivers the contracted masters, unrecouped advances are absorbed against royalty statements rather than personal debt—though cross-collateralization can carry that deficit onto future albums.',
        },
      },
      {
        id: 5,
        question: {
          es: '¿Qué peligro encierra la cláusula de "Colateralización Cruzada" ("Cross-Collateralization") entre un contrato discográfico y un contrato editorial del mismo grupo empresarial?',
          en: 'Why is a "Cross-Collateralization" clause linking a recording contract and a publishing contract dangerous for a songwriter-artist?',
        },
        options: {
          es: [
            'Mejora la calidad de masterización del disco.',
            'Permite a la compañía usar tus regalías de compositor (publishing) para pagar la deuda no recuperada de grabación o marketing del máster, dejándote sin ingresos por ambas vías.',
            'Duplica automáticamente el presupuesto de promoción en radio.',
            'Elimina la comisión de distribución digital.',
          ],
          en: [
            'It improves audio mastering fidelity.',
            'It allows the company to seize your songwriting/publishing royalties to pay off unrecouped master recording/marketing debt, starving both income streams.',
            'It automatically doubles radio promotion budgets.',
            'It waives digital distribution fees.',
          ],
        },
        correctIndex: 1,
        explanation: {
          es: 'Regla de oro de negociación musical: jamás permitir colateralización cruzada entre derechos fonográficos (máster) y derechos autorales (publishing). Deben mantenerse en compartimentos estancos.',
          en: 'Golden rule of music law: never permit cross-collateralization between master recording accounts and music publishing accounts; keep the two copyrights strictly walled off.',
        },
      },
      {
        id: 6,
        question: {
          es: '¿Por qué un Contrato de Licencia Temporal (ej. a 7 años) suele proteger mucho mejor el patrimonio futuro del artista que una Cesión a Perpetuidad?',
          en: 'Why does a Fixed-Term License Deal (e.g., 7-year license) protect an artist’s long-term wealth far better than a Perpetual Assignment?',
        },
        options: {
          es: [
            'Porque exime de declarar impuestos sobre las ventas.',
            'Porque al vencer el plazo pactado la titularidad y explotación del 100% del máster revierte íntegra al artista, permitiéndole vivir de su catálogo histórico durante décadas.',
            'Porque impide que la canción se suba a plataformas de streaming.',
            'Porque obliga al sello a no cobrar ningún porcentaje durante los 7 años.',
          ],
          en: [
            'Because it exempts the artist from income taxes.',
            'Because once the license term expires, 100% master rights revert back to the artist, preserving decades of future catalog equity and sync control.',
            'Because it blocks the song from appearing on streaming platforms.',
            'Because the label takes 0% during the 7-year term.',
          ],
        },
        correctIndex: 1,
        explanation: {
          es: 'El catálogo musical es como un bien raíz que genera renta durante toda la vida del autor y décadas posteriores; recuperar tus másters tras 5–10 años construye patrimonio de retiro real.',
          en: 'Music catalog functions like income-producing real estate across decades; regaining full master ownership after a 5–10 year license builds lasting career equity.',
        },
      },
      {
        id: 7,
        question: {
          es: '¿Cuándo debe redactarse y firmarse el "Split Sheet" entre los coautores y productores de una canción?',
          en: 'When should a "Split Sheet" be drafted and signed by a song’s co-writers and producers?',
        },
        options: {
          es: [
            'Solo si la canción supera el millón de reproducciones en Spotify.',
            'Inmediatamente al finalizar la composición/producción y SIEMPRE antes de distribuir públicamente el lanzamiento.',
            'Cinco años después del estreno cuando prescriban los reclamos.',
            'Nunca entre amigos porque demuestra desconfianza.',
          ],
          en: [
            'Only if the song surpasses one million streams on Spotify.',
            'Immediately upon completing the writing/production session and ALWAYS prior to public release.',
            'Five years after release day.',
            'Never among friends, as written agreements ruin creative vibes.',
          ],
        },
        correctIndex: 1,
        explanation: {
          es: 'Acordar porcentajes cuando todos están contentos en el estudio toma 10 minutos; discutirlos cuando hay dinero o una oferta de sincronización sobre la mesa destruye bandas y congela pagos.',
          en: 'Agreeing on splits right after a creative session takes 10 minutes; arguing over percentages once money or a sync offer arrives fractures bands and freezes payouts.',
        },
      },
      {
        id: 8,
        question: {
          es: 'En un Split Sheet profesional completo, ¿qué validación matemática básica debe cumplirse sin excepción?',
          en: 'On a properly executed Split Sheet, what basic mathematical rule must be satisfied without exception?',
        },
        options: {
          es: [
            'La suma de porcentajes puede llegar a 140% si hubo muchos músicos.',
            'Tanto la columna de Composición (Obra Editorial) como la columna de Máster (Fonograma) deben sumar cada una exactamente 100,00%.',
            'Todos los participantes deben recibir obligatoriamente el mismo porcentaje sin importar su aporte.',
            'El productor siempre recibe 0% en ambas columnas por ley.',
          ],
          en: [
            'Total splits can add up to 140% when many musicians participate.',
            'Both the Publishing/Composition column and the Master Share column must each total strictly 100.00%.',
            'Every person in the room must legally receive an identical equal fraction.',
            'Music producers are barred by law from holding any percentage.',
          ],
        },
        correctIndex: 1,
        explanation: {
          es: 'Si en SCD o sociedades internacionales se declaran participaciones cuya suma supera el 100% ("conflicto de sobre-reclamo" u "overclaim"), las sociedades congelan el pago completo hasta que las partes rectifiquen.',
          en: 'If conflicting split filings exceed 100% ("overclaim dispute") at PROs/distributors, royalties are placed in escrow freeze until all parties sign an amended 100% split.',
        },
      },
      {
        id: 9,
        question: {
          es: '¿Para qué sirve exigir una cláusula de "Compromiso de Lanzamiento" ("Release Commitment") al firmar con un sello?',
          en: 'Why must an artist insist on a "Release Commitment" clause when signing with a record label?',
        },
        options: {
          es: [
            'Para obligar a Spotify a poner la canción en el número 1.',
            'Para garantizar que si el sello cambia de directiva o prioridades y no publica tu disco dentro de un plazo fijo (ej. 4–6 meses tras la entrega), puedas terminar el contrato y liberar tus grabaciones.',
            'Para prohibir que la canción suene en radios regionales.',
            'Para fijar el precio de las entradas de conciertos.',
          ],
          en: [
            'To force Spotify to chart the song at #1.',
            'To ensure that if label staff turns over or shelves your delivered project beyond a set window (e.g., 4–6 months), you can terminate the deal and reclaim your masters.',
            'To ban regional radio stations from playing the single.',
            'To set concert ticket prices.',
          ],
        },
        correctIndex: 1,
        explanation: {
          es: 'Sin cláusula de Release Commitment, cientos de artistas han quedado atrapados años en un "limbo contractual" donde tienen prohibido sacar música por su cuenta pero el sello tampoco publica su álbum.',
          en: 'Without a Release Commitment clause, artists risk years of "label limbo"—legally barred from releasing music elsewhere while the label leaves their finished album on the shelf.',
        },
      },
      {
        id: 10,
        question: {
          es: '¿Qué precaución legal debes tener al comprar o descargar un "Beat Lease" no exclusivo en internet para lanzar una canción comercial?',
          en: 'What legal precaution is critical when licensing a non-exclusive online "Beat Lease" for a commercial song release?',
        },
        options: {
          es: [
            'Ninguna, cualquier archivo descargado pasa a ser 100% exclusivo automáticamente.',
            'Revisar el límite máximo de reproducciones permitidas por la licencia, la prohibición de activar Content ID automático (que bloquearía a otros compradores legítimos) y el % editorial reservado por el beatmaker.',
            'Cambiarle el título al instrumental y declararte autor del 100% de la música sin acreditar al productor.',
            'Subirlo únicamente en calidad mono.',
          ],
          en: [
            'None—downloading any beat online grants 100% unlimited exclusive ownership.',
            'Verify the license tier’s stream cap, the ban on enabling YouTube Content ID (which falsely strikes other valid licensees), and the producer’s mandatory publishing split.',
            'Rename the instrumental and claim 100% sole songwriting credit without crediting the beatmaker.',
            'Upload the final track strictly in mono.',
          ],
        },
        correctIndex: 1,
        explanation: {
          es: 'Activar Content ID sobre un beat arrendado no exclusivo infringe el contrato y genera reclamos cruzados; además, si superas el tope de streams del lease básico debes renovar o negociar licencia ilimitada.',
          en: 'Enabling Content ID on a non-exclusive leased beat violates license terms and triggers copyright disputes; furthermore, surpassing basic lease stream caps requires upgrading the license.',
        },
      },
    ],
  },
  {
    id: 6,
    level: 2,
    levelLabel: {
      es: 'NIVEL II • DERECHOS, SELLOS Y LANZAMIENTO',
      en: 'LEVEL II • RIGHTS, LABELS & RELEASE',
    },
    shortTitle: {
      es: 'Spotify for Artists y Lanzamiento 360°',
      en: 'Spotify for Artists & 360° Release Rollout',
    },
    title: {
      es: 'Ingeniería de Lanzamiento 360°, Spotify for Artists y Motores Algorítmicos',
      en: '360° Release Engineering, Spotify for Artists & Algorithmic Growth Engines',
    },
    subtitle: {
      es: 'Cronograma inverso T-28 a T+28, pitch editorial efectivo, estrategia Waterfall y métricas que activan Discover Weekly.',
      en: 'Reverse T-28 to T+28 countdown, winning editorial pitches, Waterfall strategy, and metrics that trigger Discover Weekly.',
    },
    labTitle: {
      es: 'Cronograma Automático de Lanzamiento',
      en: 'Automated Release Countdown Planner',
    },
    labDescription: {
      es: 'Ingresa tu fecha de estreno y obtén las fechas exactas de subida, pitch editorial, pre-save y post-lanzamiento.',
      en: 'Select your release date to auto-calculate exact deadlines for ingestion, editorial pitch, pre-save, and post-launch.',
    },
    sections: [
      {
        id: '6-1',
        heading: {
          es: '1. Cronograma Inverso Profesional (T-28 a T+28 Días): El Fin de los Lanzamientos Improvisados',
          en: '1. Reverse Release Architecture (T-28 to T+28 Days): Ending Rushed Drops',
        },
        paragraphs: {
          es: [
            'Subir una canción el martes esperando que salga el viernes de esa misma semana sabotea el 80% de su potencial comercial. La cadena profesional de distribución y curaduría exige un cronograma inverso mínimo de 4 semanas (T-28 días) antes de la fecha oficial de estreno (preferentemente viernes a las 00:00 hrs para alinearse con el ciclo global "New Music Friday" / "Novedades Viernes").',
            'En T-28 días subes el máster WAV 24-bit y metadatos a tu distribuidora para asegurar que supere el control de calidad e ingrese a los servidores de Spotify, Apple Music y Amazon sin urgencias. Una vez que el lanzamiento aparece como "Próximo / Upcoming" en tu panel de Spotify for Artists (idealmente en T-21 días o al menos con más de 7 días corridos de anticipación obligatoria), envías el Pitch Editorial. Entre T-14 y T-1 días ejecutas narrativa de expectativa y preventa/pre-save, reservando el 70% de tu energía y presupuesto publicitario desde el Día D hacia T+28 días (cuando la canción ya se puede escuchar de inmediato sin fricción).',
          ],
          en: [
            'Uploading a single on Tuesday hoping to release it that Friday sabotages 80% of its commercial upside. Professional ingestion and curation require at minimum a 4-week reverse timeline (T-28 days) ahead of release Friday (aligned with the global "New Music Friday" editorial cycle).',
            'At T-28 days, deliver your 24-bit WAV and clean metadata to your distributor so it clears QC and populates inside Spotify for Artists as an "Upcoming" release. At T-21 days (and strictly more than 7 full days prior to release), submit your Editorial Pitch. From T-14 to T-1, deploy narrative teasers and pre-saves for superfans, while reserving 70%+ of your marketing energy and ad budget for Day 0 through T+28—when listeners can stream immediately with zero friction.',
          ],
        },
        table: {
          caption: {
            es: 'Hitos Críticos del Cronograma de Lanzamiento 360°',
            en: 'Critical Milestones of a 360° Release Rollout',
          },
          headers: {
            es: ['Ventana Temporal', 'Hito Operativo Principal', 'Impacto Algorítmico / Comercial'],
            en: ['Timeline Window', 'Primary Operational Milestone', 'Algorithmic / Commercial Impact'],
          },
          rows: {
            es: [
              ['T-28 Días', 'Subida final a distribuidora (WAV, arte, créditos, letras)', 'Garantiza entrega limpia a DSPs y generación de URI/ISRC'],
              ['T-21 Días (mín. >7d)', 'Envío de Pitch en Spotify for Artists + Amazon/Apple', 'Habilita evaluación editorial y garantiza inclusión en Release Radar de seguidores'],
              ['T-14 a T-7 Días', 'Teasers de gancho en redes + envío de EPK embargado a prensa', 'Valida qué ángulo visual retiene mejor antes de invertir pauta'],
              ['Día 0 a T+28 Días', 'Estreno, Canvas, Meta Ads, Live Session y empuje continuo', 'Concentra Save Rate e intención para detonar Radio y Discover Weekly'],
            ],
            en: [
              ['T-28 Days', 'Final distributor upload (WAV, art, credits, lyrics)', 'Guarantees clean DSP ingestion and pre-release URI availability'],
              ['T-21 Days (min >7d)', 'Submit Pitch in Spotify for Artists + Amazon Music', 'Unlocks human editorial review & guarantees follower Release Radar placement'],
              ['T-14 to T-7 Days', 'Short-form hook testing + embargoed EPK press outreach', 'Identifies highest-retention video hook prior to deploying ad spend'],
              ['Day 0 to T+28 Days', 'Release day, Canvas, Meta Ads, Live Session & sustained push', 'Concentrates Save Rate & active streams to unlock Radio & Discover Weekly'],
            ],
          },
        },
      },
      {
        id: '6-2',
        heading: {
          es: '2. Cómo Redactar un Pitch Editorial Ganador en Spotify for Artists',
          en: '2. Writing a Winning Editorial Pitch in Spotify for Artists',
        },
        paragraphs: {
          es: [
            'El formulario de Pitch de Spotify for Artists tiene dos funciones simultáneas: primero, sus etiquetas estructuradas (hasta 3 subgéneros, ánimo/mood, instrumentos, cultura e idioma) alimentan directamente el clasificador algorítmico inicial y aseguran que la pista entre el viernes de estreno en el **Release Radar** de todos tus seguidores; segundo, la descripción de hasta 500 caracteres es leída por editores humanos regionales (ej. el equipo editorial Cono Sur / Andino / México).',
            'En esos 500 caracteres nunca escribas súplicas emocionales ("por favor escúchenme, trabajé muy duro"). Redacta una ficha ejecutiva de 4 datos concretos: (1) Coordenada sonora exacta y 2 referentes ("Indie pop melancólico con bajos post-punk en la línea de Javiera Mena y The Cure, producido junto a [Nombre]"); (2) Historia concisa en 1 línea; (3) Hitos previos cuantificables ("+45k oyentes orgánicos, show agotado en Sala SCD"); y (4) Plan de marketing real que respalda el single ("Campaña Meta Ads de $300.000 CLP en Chile/México, sesión en vivo T+10 y prensa confirmada"). Los editores aman apoyar canciones que traerán su propio tráfico externo a la plataforma.',
          ],
          en: [
            'Spotify for Artists’ pitch tool performs two vital jobs simultaneously: first, its structured metadata tags (up to 3 genres, moods, instruments, cultural tags, and language) directly seed initial algorithmic classification and guarantee Friday placement inside every follower’s **Release Radar**; second, its 500-character description is reviewed by regional human editors.',
            'Never waste those 500 characters on vague emotional pleas ("please give us a chance, we worked so hard"). Structure a crisp 4-point executive brief: (1) Exact sonic coordinates + 2–3 reference artists + notable producer credit; (2) 1-line narrative hook; (3) Verifiable prior traction; and (4) Concrete marketing spend & rollout plan ("Backed by $350 USD Meta Ads campaign across Chile/Mexico, live session at T+10, and confirmed press premiere"). Editors prioritize tracks bringing active external traffic onto the platform.',
          ],
        },
      },
      {
        id: '6-3',
        heading: {
          es: '3. Métricas que Detonan el Algoritmo: Save Rate, Ratio Streams/Oyente y Tasa de Salto',
          en: '3. Algorithmic Trigger Metrics: Save Rate, Stream-to-Listener Ratio & Skip Rate',
        },
        paragraphs: {
          es: [
            'Muchos músicos creen que entrar a una playlist editorial es la meta final, cuando las verdaderas máquinas de escala sostenida son las listas personalizadas algorítmicas: **Release Radar** (se actualiza cada viernes), **Radio de Canción / Autoplay** (se activa de forma continua) y **Discover Weekly** (se actualiza los lunes para usuarios que nunca te habían escuchado).',
            '¿Qué métricas vigila el algoritmo durante los primeros 7 a 21 días para decidir si expande tu canción a decenas de miles de extraños? Tres indicadores reina: (1) **Tasa de Guardado y Agregado a Playlists (Save + Playlist Add Rate)**: idealmente superior al 8%–15% de los oyentes únicos (si de cada 100 oyentes, 12 le dan al botón "+" o la meten en su playlist personal, es señal de oro); (2) **Ratio Reproducciones por Oyente (Streams per Listener)**: idealmente > 2,0 a 2,8 en el mes (demuestra repetición voluntaria); y (3) **Baja Tasa de Salto antes de los 30 segundos (Skip Rate < 30s)** —recordando que una reproducción menor a 30 segundos ni siquiera computa como stream válido—.',
          ],
          en: [
            'Many artists treat editorial playlists as the finish line, whereas long-term sustained scale comes from personalized algorithmic engines: **Release Radar** (refreshed Fridays), **Song Radio / Autoplay** (continuous), and **Discover Weekly** (refreshed Mondays for brand-new listeners).',
            'Which behavioral ratios govern whether the algorithm promotes your track during days 1–21? Three core metrics dominate: (1) **Save + Playlist Add Rate**: ideally exceeding 8%–15%+ of unique listeners; (2) **Streams-per-Listener Ratio**: ideally > 2.0 to 2.8 over 28 days (proving voluntary repeat value); and (3) **Low Sub-30-Second Skip Rate**—remembering that any play abandoned before 0:30 does not even count as a monetized stream.',
          ],
        },
        financialBox: {
          title: {
            es: 'La Estrategia "Waterfall" (Cascada de Singles) para Multiplicar Reproducciones',
            en: 'The "Waterfall" Release Strategy for Compounding Catalog Streams',
          },
          content: {
            es: 'En lugar de desaparecer 10 meses para lanzar un álbum de golpe, la estrategia Waterfall lanza Single 1; 6 semanas después lanza Single 2 como un "EP de 2 pistas" (donde la pista 1 es el Single 2 nuevo y la pista 2 es el Single 1 usando su MISMO código ISRC); 6 semanas después lanza Single 3 (con pistas 3, 2 y 1). Así, cada oyente que termina el nuevo single reproduce automáticamente por Autoplay interno tus singles anteriores, aumentando hasta un 35%–50% el volumen acumulado antes del álbum final.',
            en: 'Instead of going silent for 10 months to drop an album all at once, the Waterfall strategy drops Single 1; 6 weeks later drops Single 2 packaged as a 2-track bundle (Track 1 = new Single 2, Track 2 = Single 1 reusing its EXACT original ISRC); 6 weeks later drops Single 3 (containing Singles 3, 2, and 1). Every listener finishing the new single seamlessly auto-plays prior singles, compounding stream velocity by 35%–50% ahead of the full EP/album.',
          },
        },
      },
      {
        id: '6-4',
        heading: {
          es: '4. La Verdad sobre las Campañas de Pre-Save y el Empuje Post-Lanzamiento',
          en: '4. The Truth About Pre-Save Campaigns and Post-Release Momentum',
        },
        paragraphs: {
          es: [
            'Existe el mito antiguo de que "acumular pre-saves garantiza entrar en playlists editoriales". Eso es falso: los editores humanos no eligen canciones por contadores externos de pre-save. Además, pedir a un desconocido en anuncios pagados que autorice permisos OAuth de una app externa para escuchar una canción que aún no sale desperdicia hasta el 75% de tu presupuesto por alta fricción.',
            '¿Cuándo SÍ usar Pre-Save? Úsalo de forma orgánica y gratuita entre tus seguidores más fieles (ofreciendo a cambio escuchar un adelanto acústico exclusivo o entrar a una lista VIP de correo). Pero guarda el 100% de tu inversión publicitaria pagada para el viernes de estreno en adelante, cuando hacer clic abre la canción sonando al instante.',
          ],
          en: [
            'An outdated industry myth claims that "stacking pre-saves guarantees editorial playlisting." That is false: human editors do not pick songs based on third-party pre-save widgets. Moreover, spending paid ad money asking cold strangers to authorize OAuth permissions for an unreleased song wastes up to 75% of budget due to extreme friction.',
            'When SHOULD you use Pre-Saves? Deploy them organically at zero ad cost strictly for existing superfans (offering an exclusive demo preview or VIP email perk in exchange), while reserving 100% of paid media spend for Day 0 onward—when clicking plays the released track instantly.',
          ],
        },
      },
    ],
    commonMistakes: {
      es: [
        'Subir el single con 4 días de margen, perdiendo el requisito mínimo estricto de >7 días de anticipación para el Pitch de Spotify for Artists y quedando fuera del Release Radar inicial.',
        'Gastar todo el presupuesto de marketing antes del estreno en campañas de Pre-Save con audiencias frías y quedarse con $0 pesos el día que la canción por fin sale.',
        'Dejar el perfil de Spotify vacío sin Canvas vertical de 8 segundos, sin letras sincronizadas (Musixmatch), sin "Artist Pick" fijado ni enlaces de conciertos/merch.',
      ],
      en: [
        'Uploading a single only 4 days before Friday, missing Spotify’s strict >7-day pitch deadline and losing Day-1 Release Radar delivery.',
        'Burning the entire marketing budget pre-release on cold-audience Pre-Save ads and having $0 left once the track is actually streamable.',
        'Leaving the Spotify profile bare—missing an 8-second looping Canvas, synced Musixmatch lyrics, Artist Pick banner, and tour/merch integrations.',
      ],
    },
    actionableSteps: {
      es: [
        'Ingresa la fecha tentativa de tu próximo single en el Cronograma Automático del Laboratorio Práctico y bloquea en tu calendario los hitos T-28, T-21 y T-14.',
        'Prepara desde hoy tu texto de Pitch Editorial de máximo 500 caracteres incluyendo subgénero, referentes, productor y plan de promoción concreto.',
        'Verifica tu cuenta de artista en Musixmatch Pro para subir y sincronizar línea por línea la letra de tu lanzamiento.',
      ],
      en: [
        'Enter your upcoming release date into this chapter’s Automated Countdown Lab and calendar-block your T-28, T-21, and T-14 deadlines.',
        'Draft your 500-character Editorial Pitch highlighting sonic coordinates, producer credits, prior milestones, and concrete marketing plans.',
        'Verify your artist account on Musixmatch to upload and time-sync lyrics ahead of release day.',
      ],
    },
    quiz: [
      {
        id: 1,
        question: {
          es: '¿Cuál es el plazo mínimo estricto exigido por Spotify for Artists antes del estreno para asegurar que tu Pitch Editorial sea elegible y la canción entre al Release Radar de tus seguidores en la semana 1?',
          en: 'What is Spotify for Artists’ strict minimum deadline prior to release day to qualify for editorial pitching and guarantee Week-1 Release Radar delivery to followers?',
        },
        options: {
          es: [
            'Basta con enviarlo 2 horas antes de la medianoche del viernes.',
            'Mínimo más de 7 días corridos antes del estreno (recomendándose profesionalmente enviar el pitch en T-21 días y subir a distribuidora en T-28).',
            'Se envía una semana después de que la canción ya salió.',
            'Solo se permite hacer pitch una vez al año en enero.',
          ],
          en: [
            'Submitting 2 hours before midnight on Thursday is sufficient.',
            'At least 7+ full days prior to release (with industry best practice uploading at T-28 and pitching at T-21 days).',
            'Pitching opens one week after the song is already live.',
            'Pitching is restricted to once per calendar year in January.',
          ],
        },
        correctIndex: 1,
        explanation: {
          es: 'Enviar el pitch con al menos 7 días completos (idealmente 3 semanas) garantiza la inclusión automática en el Release Radar de todos tus seguidores y da margen real de revisión a los editores.',
          en: 'Pitching at least 7+ days ahead guarantees automatic Week-1 Release Radar delivery to your followers and gives regional human curators time to listen.',
        },
      },
      {
        id: 2,
        question: {
          es: '¿Cuántas canciones inéditas al mismo tiempo te permite postular ("pitchear") Spotify for Artists por cada perfil de artista?',
          en: 'How many unreleased songs can an artist actively have pitched at one time inside Spotify for Artists?',
        },
        options: {
          es: [
            'Hasta 25 canciones simultáneas.',
            'Solo 1 canción inédita activa a la vez: hasta que ese lanzamiento no se publique, no puedes enviar el pitch del siguiente.',
            '10 canciones por semana.',
            'Ninguna si eres artista independiente sin sello.',
          ],
          en: [
            'Up to 25 unreleased tracks simultaneously.',
            'Only 1 active unreleased track at a time—you cannot submit a new pitch until the currently pitched release goes live.',
            '10 tracks per week.',
            'Zero unless signed to a major label.',
          ],
        },
        correctIndex: 1,
        explanation: {
          es: 'Spotify solo admite un pitch activo por artista a la vez; por ello debes dejar al menos 3–4 semanas de separación entre lanzamientos para poder hacer pitch limpio de cada nuevo single.',
          en: 'Spotify permits only one active pitch at a time per artist profile, which is why Waterfall singles are spaced at least 4–6 weeks apart.',
        },
      },
      {
        id: 3,
        question: {
          es: '¿Qué duración mínima continua debe escuchar un usuario para que Spotify contabilice oficialmente 1 reproducción ("stream") válida?',
          en: 'What minimum continuous playback duration must occur before Spotify officially counts 1 valid stream?',
        },
        options: {
          es: [
            '3 segundos.',
            '30 segundos.',
            'La canción completa hasta el último segundo de silencio.',
            '10 segundos.',
          ],
          en: [
            '3 seconds.',
            '30 seconds.',
            '100% of the song through the final second.',
            '10 seconds.',
          ],
        },
        correctIndex: 1,
        explanation: {
          es: 'El umbral técnico de monetización y conteo en Spotify es de 30 segundos; si la canción tiene una introducción aburrida y la gente la salta al segundo 18, genera 0 streams y penaliza el algoritmo por "Skip Rate" alto.',
          en: 'Spotify’s monetization and stream-count threshold is 30 seconds; slow intros that trigger skips at 0:18 yield zero streams while penalizing algorithmic Skip Rate.',
        },
      },
      {
        id: 4,
        question: {
          es: '¿En qué consiste exactamente la estrategia de lanzamiento "Waterfall" (Cascada)?',
          en: 'How does the "Waterfall" release strategy work mechanically?',
        },
        options: {
          es: [
            'Subir 12 canciones el mismo día sin promoción previa.',
            'Agrupar progresivamente cada nuevo single junto con los singles anteriores del mismo ciclo reutilizando sus códigos ISRC originales, de modo que cada estreno arrastre reproducciones hacia los temas previos.',
            'Borrar todas las canciones antiguas del perfil antes de sacar un nuevo single.',
            'Publicar la canción primero en CD físico y un año después en plataformas digitales.',
          ],
          en: [
            'Dropping 12 unpromoted songs on the exact same Tuesday.',
            'Progressively bundling each new single alongside prior singles from the same cycle using their exact original ISRCs, so every new release compounds streams onto earlier tracks.',
            'Deleting your entire back catalog prior to every new single.',
            'Releasing exclusively on physical CD for a full year before streaming.',
          ],
        },
        correctIndex: 1,
        explanation: {
          es: 'Al vincular los ISRCs previos como pistas secundarias del nuevo lanzamiento multi-track, cuando termina la pista 1 comienza de inmediato la pista 2, multiplicando el ratio de streams por oyente.',
          en: 'Bundling prior singles (with identical ISRCs) behind each new single causes listeners finishing Track 1 to seamlessly stream Tracks 2 and 3, boosting Streams-per-Listener.',
        },
      },
      {
        id: 5,
        question: {
          es: '¿Cuál de los siguientes textos representa un argumento profesional efectivo dentro de los 500 caracteres del Pitch Editorial?',
          en: 'Which of the following elements belongs inside a high-converting 500-character Spotify Editorial Pitch?',
        },
        options: {
          es: [
            '"Por favor pónganme en una playlist grande, es mi sueño desde niño y necesito pagar mis cuentas."',
            'Coordenadas sonoras precisas + referentes reales + créditos clave + hitos recientes verificables + plan concreto de inversión publicitaria, prensa y shows para el lanzamiento.',
            'Pegar la letra completa del primer verso ocupando los 500 caracteres.',
            'Escribir insultos contra otros géneros musicales para llamar la atención.',
          ],
          en: [
            '"Please put me on New Music Friday, it has been my childhood dream and I really need the money."',
            'Precise sonic coordinates + reference artists + key producer credits + verifiable momentum + concrete ad spend, PR, and live rollout plans.',
            'Pasting the song’s chorus lyrics to fill all 500 characters.',
            'Complaining about the algorithm in all-caps.',
          ],
        },
        correctIndex: 1,
        explanation: {
          es: 'Los curadores editoriales buscan contexto musical rápido para saber en qué lista encaja la pista y evidencia de que el artista empujará tráfico activo hacia esa canción.',
          en: 'Editorial curators look for instant sonic placement clues alongside proof that the artist is actively driving outside marketing momentum to the track.',
        },
      },
      {
        id: 6,
        question: {
          es: '¿Qué indicador conductual pesa con mayor fuerza positiva para activar recomendaciones en Radio, Autoplay y Discover Weekly?',
          en: 'Which listener behavior metric carries the strongest positive weight for triggering Song Radio, Autoplay, and Discover Weekly?',
        },
        options: {
          es: [
            'La resolución en megapíxeles de la foto de portada.',
            'Una alta Tasa de Guardado ("Save Rate") y agregado a playlists personales de los usuarios (>8%–15%), combinada con repetición de escucha y baja tasa de salto.',
            'La cantidad de palabras que tiene el título de la canción.',
            'Subir el volumen de masterización a +3 dB saturando el audio.',
          ],
          en: [
            'The megapixel file size of the cover photo.',
            'A strong Save Rate and user-playlist add rate (>8%–15%), paired with high repeat listening and low <30s skip rate.',
            'The word count of the song title.',
            'Clipping the master audio above +3 dB.',
          ],
        },
        correctIndex: 1,
        explanation: {
          es: 'Que un usuario guarde la canción en su biblioteca o la sume a su playlist personal le indica al sistema que desea volver a escucharla en el futuro, detonando expansión algorítmica.',
          en: 'Library saves and user-playlist adds signal durable listener satisfaction, instructing Spotify’s recommendation engine to test the track with broader lookalike cohorts.',
        },
      },
      {
        id: 7,
        question: {
          es: '¿Por qué es un error estratégico gastar presupuesto de anuncios pagados (Meta Ads) en campañas de Pre-Save dirigidas a público frío que no te conoce?',
          en: 'Why is spending paid Meta Ads budget on cold-audience Pre-Save campaigns a major strategic error?',
        },
        options: {
          es: [
            'Porque Meta prohíbe anunciar música antes del viernes.',
            'Porque exige autorizar permisos OAuth sin poder escuchar la canción aún, generando altísima pérdida por fricción frente a anunciar desde el Día 0 cuando el clic reproduce el tema al instante.',
            'Porque los pre-saves restan oyentes mensuales.',
            'Porque las distribuidoras cobran USD $100 por cada enlace de pre-save.',
          ],
          en: [
            'Because Meta bans music ads Monday through Thursday.',
            'Because asking strangers to grant OAuth permissions for an unplayable song creates massive drop-off friction compared to spending budget Day 0 onward when clicks play music immediately.',
            'Because pre-saves subtract monthly listeners.',
            'Because distributors charge $100 USD per pre-save click.',
          ],
        },
        correctIndex: 1,
        explanation: {
          es: 'Con público frío cada paso adicional destruye la conversión. El presupuesto pagado rinde entre 3 y 5 veces más cuando la canción ya está publicada y disponible al primer clic.',
          en: 'Every extra click or OAuth login destroys cold-traffic conversion; paid ad budgets generate 3x–5x higher ROI once the track is live and immediately playable.',
        },
      },
      {
        id: 8,
        question: {
          es: '¿Qué elemento visual en bucle vertical (9:16, de 3 a 8 segundos) en Spotify mejora el tiempo de permanencia en pantalla y los compartidos hacia Instagram Stories?',
          en: 'Which looping 3-to-8-second vertical (9:16) visual asset inside Spotify boosts on-screen engagement and Instagram Story shares?',
        },
        options: {
          es: [
            'Spotify Canvas.',
            'Banner de cabecera de Facebook.',
            'Archivo PDF del libreto digital.',
            'Ícono de verificación azul.',
          ],
          en: [
            'Spotify Canvas.',
            'Desktop header banner.',
            'PDF liner notes.',
            'Blue verification checkmark.',
          ],
        },
        correctIndex: 0,
        explanation: {
          es: 'Según datos oficiales de Spotify for Artists, incluir un Canvas coherente aumenta significativamente los compartidos de la canción en historias de Instagram (incluyendo el enlace directo de escucha).',
          en: 'According to Spotify for Artists data, tracks featuring a cohesive Canvas generate significantly higher Instagram Story shares with clickable deep links.',
        },
      },
      {
        id: 9,
        question: {
          es: '¿Se puede hacer Pitch Editorial en Spotify for Artists de una canción que YA había sido publicada anteriormente como single cuando la incluyes en tu álbum?',
          en: 'Can you submit a Spotify Editorial Pitch for an already-released single when re-bundling it onto an upcoming album?',
        },
        options: {
          es: [
            'Sí, puedes volver a pitchear la misma canción infinitas veces.',
            'No: solo se pueden postular pistas 100% inéditas en la plataforma; al lanzar el álbum debes elegir como foco del pitch una de las canciones nuevas no publicadas antes ("Focus Track").',
            'Solo si le cambias el código ISRC perdiendo sus reproducciones.',
            'Sí, pagando una tarifa extra a Spotify.',
          ],
          en: [
            'Yes, previously released singles can be re-pitched unlimited times.',
            'No: only previously unreleased tracks qualify for pitching; when dropping an album, you must select one brand-new unreleased track as your pitched "Focus Track."',
            'Only if you wipe out its streams with a fake new ISRC.',
            'Yes, by paying an extra fee inside Spotify.',
          ],
        },
        correctIndex: 1,
        explanation: {
          es: 'Por eso al cerrar un ciclo de singles con un EP o Álbum siempre debes reservar al menos un "Focus Track" potente e inédito para aprovechar el Pitch Editorial del álbum.',
          en: 'Because previously released tracks cannot be re-pitched, always hold back at least one strong unreleased "Focus Track" to anchor your EP or album editorial pitch.',
        },
      },
      {
        id: 10,
        question: {
          es: '¿Por qué las semanas T+1 a T+4 posteriores al viernes de estreno son decisivas para la vida útil de un lanzamiento?',
          en: 'Why are weeks T+1 through T+4 AFTER release Friday decisive for a song’s long-term trajectory?',
        },
        options: {
          es: [
            'Porque una canción desaparece de los servidores si no suma 100.000 streams el primer viernes.',
            'Porque los algoritmos como Discover Weekly y Radio evalúan la consistencia sostenida de guardados y retención semana tras semana; sostener contenido, sesiones en vivo y anuncios en T+7 a T+28 consolida esa curva.',
            'Porque las distribuidoras solo contabilizan streams durante los primeros 30 días.',
            'Porque está prohibido publicar videos después del día de estreno.',
          ],
          en: [
            'Because tracks are deleted from servers if they miss 100,000 Day-1 streams.',
            'Because engines like Discover Weekly and Radio reward sustained week-over-week save consistency; maintaining content, live sessions, and ads across T+7 to T+28 compounds algorithmic lift.',
            'Because distributors stop counting royalties after Day 30.',
            'Because posting videos after release Friday is prohibited.',
          ],
        },
        correctIndex: 1,
        explanation: {
          es: 'Un pico artificial el día 1 seguido de caída vertical a cero el día 3 frena el algoritmo; en cambio, una pendiente constante o creciente durante 4 semanas activa olas sucesivas de recomendación.',
          en: 'A Day-1 spike followed by a cliff-drop stalls algorithmic momentum, whereas steady or rising engagement across weeks 1–4 unlocks compounding Discover Weekly waves.',
        },
      },
    ],
  },
];
