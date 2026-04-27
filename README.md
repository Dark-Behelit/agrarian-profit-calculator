# agrarian-profit-calculator

Aplicación multiplataforma (PC y móvil) para filtrar y analizar rentabilidad de inversiones agrarias en invernaderos.

## Stack

- React + Vite + TypeScript
- Tailwind CSS
- Arquitectura modular por dominio/features
- Persistencia local con `localStorage`

## Estructura

```txt
agrarian-profit-calculator/
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.ts
├── tsconfig.json
├── tsconfig.node.json
├── vite.config.ts
└── src/
    ├── app/
    │   └── App.tsx
    ├── components/
    │   ├── Card.tsx
    │   ├── Field.tsx
    │   └── Metric.tsx
    ├── data/
    │   └── defaults.ts
    ├── domain/
    │   ├── detailedCalculations.ts
    │   └── quickCalculations.ts
    ├── features/
    │   ├── detailed/
    │   │   └── DetailedAnalysisScreen.tsx
    │   ├── guide/
    │   │   └── GuideScreen.tsx
    │   ├── quick/
    │   │   └── QuickCalculatorScreen.tsx
    │   └── storage/
    │       └── localStorage.ts
    ├── types/
    │   └── calculator.ts
    ├── utils/
    │   └── format.ts
    ├── main.tsx
    └── styles.css
```

## Cómo arrancar

```bash
npm install
npm run dev
```

Abrir en navegador `http://localhost:5173`.

## Dónde está la lógica de cálculo

- **Cálculo rápido (MVP prioritario):** `src/domain/quickCalculations.ts`
- **Escenarios del análisis detallado:** `src/domain/detailedCalculations.ts`

Las fórmulas implementan producción, ingresos, márgenes, neto, ROI, equilibrio y payback.

## Cambiar valores por defecto

- Valores iniciales de la calculadora rápida: `src/data/defaults.ts` (`quickExample`).
- Plantilla inicial del análisis detallado: `src/data/defaults.ts` (`detailedExample`).

## Añadir nuevos indicadores

1. Añadir fórmula en `src/domain/quickCalculations.ts` (o en `detailedCalculations.ts` si aplica a escenarios).
2. Extender tipos en `src/types/calculator.ts`.
3. Mostrar en UI con `Metric` en:
   - `src/features/quick/QuickCalculatorScreen.tsx`, o
   - `src/features/detailed/DetailedAnalysisScreen.tsx`.

## Funcionalidades MVP entregadas

- Guía ligera de uso + leyenda visual.
- Calculadora rápida completa en una sola pantalla.
- Resultados en tiempo real y semáforo (apta/dudosa/no apta).
- Análisis detallado por bloques con escenarios pesimista/base/optimista.
- Guardar, listar, duplicar y reabrir análisis desde `localStorage`.
- Base preparada para futura comparación entre fincas (persistencia y estructura de análisis desacoplada).
