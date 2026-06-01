import type { Career } from '../types'

export const careers: Career[] = [
  {
    id: 'ingenieria',
    name: 'Ingeniería',
    description:
      'Resolución de problemas técnicos, innovación y desarrollo de sistemas y estructuras.',
    profile: { R: 0.75, I: 0.9, A: 0.25, S: 0.3, E: 0.5, C: 0.65 },
    icon: 'Cog',
    color: '#c8102e',
    field: 'Ciencias exactas',
  },
  {
    id: 'medicina',
    name: 'Medicina',
    description:
      'Diagnóstico, tratamiento y prevención de enfermedades con enfoque humano y científico.',
    profile: { R: 0.55, I: 0.85, A: 0.2, S: 0.9, E: 0.35, C: 0.7 },
    icon: 'Stethoscope',
    color: '#00843d',
    field: 'Salud',
  },
  {
    id: 'psicologia',
    name: 'Psicología',
    description:
      'Estudio del comportamiento humano, salud mental y acompañamiento terapéutico.',
    profile: { R: 0.15, I: 0.65, A: 0.45, S: 0.95, E: 0.35, C: 0.45 },
    icon: 'HeartHandshake',
    color: '#7c3aed',
    field: 'Ciencias sociales',
  },
  {
    id: 'diseno',
    name: 'Diseño',
    description:
      'Comunicación visual, estética e innovación en productos, espacios y medios digitales.',
    profile: { R: 0.35, I: 0.4, A: 0.95, S: 0.5, E: 0.6, C: 0.3 },
    icon: 'PenTool',
    color: '#0066b3',
    field: 'Arte y diseño',
  },
  {
    id: 'administracion',
    name: 'Administración de Empresas',
    description:
      'Gestión organizacional, liderazgo, estrategia comercial y toma de decisiones.',
    profile: { R: 0.25, I: 0.45, A: 0.25, S: 0.6, E: 0.9, C: 0.8 },
    icon: 'Briefcase',
    color: '#d97706',
    field: 'Economía y gestión',
  },
  {
    id: 'educacion',
    name: 'Educación',
    description:
      'Formación de personas, pedagogía y desarrollo del aprendizaje en distintos niveles.',
    profile: { R: 0.2, I: 0.5, A: 0.55, S: 0.95, E: 0.5, C: 0.6 },
    icon: 'GraduationCap',
    color: '#059669',
    field: 'Humanidades',
  },
  {
    id: 'derecho',
    name: 'Derecho',
    description:
      'Interpretación de leyes, defensa de derechos y resolución de conflictos jurídicos.',
    profile: { R: 0.2, I: 0.6, A: 0.3, S: 0.7, E: 0.8, C: 0.75 },
    icon: 'Scale',
    color: '#1e40af',
    field: 'Ciencias jurídicas',
  },
  {
    id: 'contador',
    name: 'Contador Público',
    description:
      'Análisis financiero, auditoría, fiscalización y gestión contable de organizaciones.',
    profile: { R: 0.2, I: 0.55, A: 0.1, S: 0.35, E: 0.45, C: 0.95 },
    icon: 'Calculator',
    color: '#0369a1',
    field: 'Economía y gestión',
  },
]
