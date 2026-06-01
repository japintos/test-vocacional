# Test Vocacional RIASEC — Portal Académico de Misiones

Aplicación interactiva de orientación vocacional basada en el **modelo Holland (RIASEC)**, desarrollada con React, TypeScript y Vite.

## Descripción

Test vocacional con tres pantallas principales:

1. **Inicio** — Presentación del test y botón para comenzar.
2. **Preguntas** — 36 ítems Likert + 3 escenarios situacionales, con orden aleatorio.
3. **Resultados** — Perfil RIASEC, código Holland, confianza del resultado y top 5 carreras.

## Modelo psicométrico

- **6 dimensiones RIASEC:** Realista, Investigador, Artístico, Social, Emprendedor, Convencional.
- **3 categorías con pesos:** Intereses (40%), Habilidades (35%), Valores (25%).
- **Ítems inversos** para detectar inconsistencias.
- **Matching por similitud coseno** contra perfiles multidimensionales de carrera.
- **Intervalo de confianza** según consistencia y variabilidad de respuestas.

## Tecnologías

- **React + Tailwind CSS** — interfaz moderna y responsive
- **Zustand** — estado global del test
- **Recharts** — gráfico radar RIASEC
- **Framer Motion** — animaciones suaves

## Componentes

| Componente | Descripción |
|---|---|
| `TestIntro` | Pantalla inicial |
| `QuestionCard` | Preguntas Likert con íconos |
| `SituationalCard` | Preguntas de escenario |
| `ProgressBar` | Barra de progreso |
| `ProfileSummary` | Código Holland y confianza |
| `ResultsChart` | Gráfico radar de 6 dimensiones |
| `CareerSuggestion` | Tarjetas con rango de compatibilidad |

## Carreras incluidas

Ingeniería, Medicina, Psicología, Diseño, Administración, Educación, Derecho y Contador Público.

## Desarrollo

```bash
npm install
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`.

## Producción

```bash
npm run build
npm run preview
```

## Estructura del proyecto

```
src/
├── components/     # Componentes de la interfaz
├── store/          # Estado global (Zustand)
├── data/           # Preguntas y carreras
├── utils/          # Scoring RIASEC y matching
└── types/          # Tipos TypeScript
```
