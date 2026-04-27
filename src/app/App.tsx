import { useState } from 'react';
import { GuideScreen } from '../features/guide/GuideScreen';
import { QuickCalculatorScreen } from '../features/quick/QuickCalculatorScreen';
import { DetailedAnalysisScreen } from '../features/detailed/DetailedAnalysisScreen';

type Screen = 'guia' | 'rapida' | 'detallada';

const tabs: Array<{ key: Screen; label: string }> = [
  { key: 'guia', label: 'Guía / Inicio' },
  { key: 'rapida', label: 'Calculadora rápida' },
  { key: 'detallada', label: 'Análisis detallado' },
];

export const App = () => {
  const [screen, setScreen] = useState<Screen>('rapida');

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3 md:flex-row md:items-center md:justify-between md:px-6">
          <div>
            <h1 className="text-lg font-bold text-slate-900 md:text-xl">Agrarian Profit Calculator</h1>
            <p className="text-sm text-slate-500">Filtro rápido + análisis detallado para invernaderos</p>
          </div>
          <nav className="flex gap-2 overflow-x-auto pb-1">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setScreen(tab.key)}
                className={`whitespace-nowrap rounded-xl px-3 py-2 text-sm font-semibold transition ${
                  screen === tab.key ? 'bg-brand-500 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-4 md:px-6 md:py-6">
        {screen === 'guia' && <GuideScreen />}
        {screen === 'rapida' && <QuickCalculatorScreen />}
        {screen === 'detallada' && <DetailedAnalysisScreen />}
      </main>
    </div>
  );
};
