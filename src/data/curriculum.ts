import { ChapterData, Language } from '../types';
import { CHAPTERS_LEVEL_1 } from './chaptersLevel1';
import { CHAPTERS_LEVEL_2 } from './chaptersLevel2';
import { CHAPTERS_LEVEL_3 } from './chaptersLevel3';

export const ALL_CHAPTERS: ChapterData[] = [
  ...CHAPTERS_LEVEL_1,
  ...CHAPTERS_LEVEL_2,
  ...CHAPTERS_LEVEL_3,
];

export const UI_STRINGS = {
  es: {
    appTitle: 'Rumie Music Marketing Lab',
    appSubtitle: 'Certificación en Marketing Musical y Desarrollo Artístico',
    tabCourse: 'Curso Certificado (9 Capítulos)',
    tabStudio: 'Marketing & Legal Studio',
    tabGlossary: 'Glosario & Recursos',
    certRouteLabel: 'RUTA DE CERTIFICACIÓN OFICIAL • INSTITUTO DE LAS ARTES DE CHILE',
    studentLabel: 'Alumno',
    configureProfile: 'Datos Alumno',
    trialBadge: 'Modo Prueba 3 Días',
    chaptersApproved: 'Capítulos Aprobados',
    questionsPassed: 'Preguntas Superadas',
    viewCertificateBtn: 'Ver Certificado Oficial',
    syllabusTitle: 'PLAN DE ESTUDIOS (9 CAPÍTULOS)',
    level1: 'NIVEL I • MARCA Y AUDIENCIA',
    level2: 'NIVEL II • DERECHOS, SELLOS Y LANZAMIENTO',
    level3: 'NIVEL III • ADS, PRENSA Y CARRERA',
    chapterPrefix: 'CAPÍTULO',
    moduleApproved: '✓ Aprobado (10/10)',
    modulePending: 'Requiere 10/10 para Certificación Oficial',
    sidebarApproved: '✓ Aprobado (10/10)',
    sidebarPending: 'Evaluación pendiente',
    quickGlossaryBtn: 'Consultar Glosario Rápido',
    keyConceptsTitle: 'Conceptos Clave de este Capítulo',
    keyConceptsHint: 'Haz clic en cualquier término para ver su definición y ejemplo:',
    subTabLesson: 'Lección Interactiva',
    subTabQuiz: 'Evaluación (10 Preguntas)',
    commonMistakesTitle: 'Errores Frecuentes en la Industria',
    actionableStepsTitle: 'Pasos Accionables Inmediatos',
    readyForQuizTitle: '¿Listo para certificar este capítulo?',
    readyForQuizDesc:
      'Responde correctamente las 10 preguntas de selección múltiple (10/10) para dejar acreditado este módulo hacia tu Certificado Oficial (9/9).',
    startQuizBtn: 'Rendir Evaluación del Capítulo (10 Preguntas) →',
    practicalLabBadge: 'LABORATORIO PRÁCTICO',
    expandLabBtn: 'Ampliar',
    closeModalBtn: 'Cerrar',
    autoSavedNote: 'Guardado automático en tu navegador',
    trialModalTitle: 'Módulo Exclusivo de Licencia Perpetua',
    trialModalDesc:
      'Actualmente te encuentras en el período de Prueba Gratuita de 3 días con acceso completo al Capítulo 1 y su Laboratorio. Activa tu Licencia Perpetua en el Portal Académico del Instituto de las Artes de Chile para desbloquear los Capítulos 2 al 9, las 90 evaluaciones oficiales y la emisión de tu Certificado Oficial NCh 2728.',
    trialModalUnderstood: 'Entendido, volver al Capítulo 1',
  },
  en: {
    appTitle: 'Rumie Music Marketing Lab',
    appSubtitle: 'Certification in Music Marketing & Artist Development',
    tabCourse: 'Certified Course (9 Chapters)',
    tabStudio: 'Marketing & Legal Studio',
    tabGlossary: 'Glossary & Resources',
    certRouteLabel: 'OFFICIAL CERTIFICATION PATH • INSTITUTO DE LAS ARTES DE CHILE',
    studentLabel: 'Student',
    configureProfile: 'Student Info',
    trialBadge: '3-Day Free Trial',
    chaptersApproved: 'Chapters Approved',
    questionsPassed: 'Questions Passed',
    viewCertificateBtn: 'View Official Certificate',
    syllabusTitle: 'CURRICULUM (9 CHAPTERS)',
    level1: 'LEVEL I • BRAND & AUDIENCE',
    level2: 'LEVEL II • RIGHTS, LABELS & RELEASE',
    level3: 'LEVEL III • ADS, PRESS & CAREER',
    chapterPrefix: 'CHAPTER',
    moduleApproved: '✓ Passed (10/10)',
    modulePending: 'Requires 10/10 for Official Certification',
    sidebarApproved: '✓ Passed (10/10)',
    sidebarPending: 'Assessment pending',
    quickGlossaryBtn: 'Quick Glossary Lookup',
    keyConceptsTitle: 'Key Concepts in This Chapter',
    keyConceptsHint: 'Click any term to view its plain definition and practical example:',
    subTabLesson: 'Interactive Lesson',
    subTabQuiz: 'Assessment (10 Questions)',
    commonMistakesTitle: 'Frequent Industry Pitfalls',
    actionableStepsTitle: 'Immediate Actionable Steps',
    readyForQuizTitle: 'Ready to certify this chapter?',
    readyForQuizDesc:
      'Score 10 out of 10 on the multiple-choice assessment to accredit this module toward your Official Certificate (9/9).',
    startQuizBtn: 'Start Chapter Assessment (10 Questions) →',
    practicalLabBadge: 'PRACTICAL LAB',
    expandLabBtn: 'Expand',
    closeModalBtn: 'Close',
    autoSavedNote: 'Auto-saved locally to your profile',
    trialModalTitle: 'Perpetual License Exclusive Module',
    trialModalDesc:
      'You are currently exploring the 3-Day Free Trial with full access to Chapter 1 and its Interactive Lab. Activate your Perpetual License via the Instituto de las Artes de Chile Academic Portal to unlock Chapters 2–9, all 90 assessments, and your Official NCh 2728 Certificate.',
    trialModalUnderstood: 'Understood, return to Chapter 1',
  },
};

export function tText(obj: { es: string; en: string }, lang: Language): string {
  return obj[lang];
}
