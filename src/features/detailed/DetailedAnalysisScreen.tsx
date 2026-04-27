import { useMemo, useState } from 'react';
import { detailedExample } from '../../data/defaults';
import { calculateDetailedScenario } from '../../domain/detailedCalculations';
import { Card } from '../../components/Card';
import { Field } from '../../components/Field';
import { Metric } from '../../components/Metric';
import { duplicateAnalysis, listAnalyses, saveAnalysis } from '../storage/localStorage';
import type { DetailedAnalysis, ScenarioName } from '../../types/calculator';
import { currency, number, percent } from '../../utils/format';

const parseNum = (value: string): number => {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
};

const renderRecordFields = (
  title: string,
  record: Record<string, number>,
  onChange: (key: string, value: number) => void,
) => (
  <Card title={title}>
    <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
      {Object.entries(record).map(([key, value]) => (
        <Field key={key} label={key.replaceAll('_', ' ')} value={value} onChange={(next) => onChange(key, parseNum(next))} />
      ))}
    </div>
  </Card>
);

export const DetailedAnalysisScreen = () => {
  const [analysis, setAnalysis] = useState<DetailedAnalysis>(detailedExample());
  const [saved, setSaved] = useState<DetailedAnalysis[]>(() => listAnalyses());

  const scenarios: ScenarioName[] = ['pesimista', 'base', 'optimista'];
  const scenarioResults = useMemo(
    () => Object.fromEntries(scenarios.map((scenario) => [scenario, calculateDetailedScenario(analysis, scenario)])),
    [analysis],
  );

  const updateScenario = (scenario: ScenarioName, field: 'kgPerM2' | 'pricePerKg', value: number) => {
    setAnalysis((prev) => ({
      ...prev,
      scenarios: {
        ...prev.scenarios,
        [scenario]: { ...prev.scenarios[scenario], [field]: value },
      },
    }));
  };

  const onSave = () => {
    saveAnalysis(analysis);
    setSaved(listAnalyses());
  };

  const onDuplicate = (item: DetailedAnalysis) => {
    const duplicated = duplicateAnalysis(item);
    saveAnalysis(duplicated);
    setSaved(listAnalyses());
  };

  return (
    <div className="space-y-4">
      <Card
        title="Análisis detallado"
        subtitle="Escenarios pesimista, base y optimista para validar la operación."
        rightAction={
          <div className="flex gap-2">
            <button onClick={() => setAnalysis(detailedExample())} className="rounded-xl border border-slate-300 px-3 py-2 text-sm font-semibold">
              Cargar ejemplo
            </button>
            <button onClick={onSave} className="rounded-xl bg-brand-500 px-3 py-2 text-sm font-semibold text-white">
              Guardar en local
            </button>
          </div>
        }
      >
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          <Field label="Finca" type="text" value={analysis.name} onChange={(value) => setAnalysis((p) => ({ ...p, name: value }))} />
          <Field label="Ubicación" type="text" value={analysis.location} onChange={(value) => setAnalysis((p) => ({ ...p, location: value }))} />
          <Field label="Cultivo" type="text" value={analysis.cropType} onChange={(value) => setAnalysis((p) => ({ ...p, cropType: value }))} />
          <Field label="Superficie total m²" value={analysis.totalAreaM2} onChange={(value) => setAnalysis((p) => ({ ...p, totalAreaM2: parseNum(value) }))} />
          <Field label="Superficie útil m²" value={analysis.usefulAreaM2} onChange={(value) => setAnalysis((p) => ({ ...p, usefulAreaM2: parseNum(value) }))} />
          <div className="space-y-1">
            <label>Operación</label>
            <select
              value={analysis.operationType}
              onChange={(event) => setAnalysis((p) => ({ ...p, operationType: event.target.value as DetailedAnalysis['operationType'] }))}
            >
              <option value="contado">Compra al contado</option>
              <option value="prestamo">Compra con préstamo</option>
              <option value="alquiler">Alquiler</option>
              <option value="alquiler_compra">Alquiler con opción a compra</option>
              <option value="aplazado">Pago aplazado</option>
            </select>
          </div>
        </div>
      </Card>

      <Card title="Operación de compra o acceso">
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          <Field label="Entrada inicial" value={analysis.financing.initialEntry} onChange={(value) => setAnalysis((p) => ({ ...p, financing: { ...p.financing, initialEntry: parseNum(value) } }))} />
          <Field label="Plazo (años)" value={analysis.financing.termYears} onChange={(value) => setAnalysis((p) => ({ ...p, financing: { ...p.financing, termYears: parseNum(value) } }))} />
          <Field label="Interés (%)" value={analysis.financing.interestPercent} onChange={(value) => setAnalysis((p) => ({ ...p, financing: { ...p.financing, interestPercent: parseNum(value) } }))} />
          {(analysis.operationType === 'prestamo' || analysis.operationType === 'aplazado') && (
            <Field label="Cuota anual" value={analysis.financing.annualInstallment} onChange={(value) => setAnalysis((p) => ({ ...p, financing: { ...p.financing, annualInstallment: parseNum(value) } }))} />
          )}
          {analysis.operationType === 'alquiler_compra' && (
            <>
              <Field label="Valor final compra" value={analysis.financing.finalPurchaseValue} onChange={(value) => setAnalysis((p) => ({ ...p, financing: { ...p.financing, finalPurchaseValue: parseNum(value) } }))} />
              <Field label="Alquiler imputable" value={analysis.financing.rentAppliedToPurchase} onChange={(value) => setAnalysis((p) => ({ ...p, financing: { ...p.financing, rentAppliedToPurchase: parseNum(value) } }))} />
            </>
          )}
        </div>
      </Card>

      {renderRecordFields('Inversión inicial', analysis.initialInvestment, (key, value) =>
        setAnalysis((prev) => ({ ...prev, initialInvestment: { ...prev.initialInvestment, [key]: value } })),
      )}
      {renderRecordFields('Arranque de campaña', analysis.campaignStartup, (key, value) =>
        setAnalysis((prev) => ({ ...prev, campaignStartup: { ...prev.campaignStartup, [key]: value } })),
      )}
      {renderRecordFields('Costes fijos anuales', analysis.annualFixedCosts, (key, value) =>
        setAnalysis((prev) => ({ ...prev, annualFixedCosts: { ...prev.annualFixedCosts, [key]: value } })),
      )}
      {renderRecordFields('Costes variables', analysis.variableCosts, (key, value) =>
        setAnalysis((prev) => ({ ...prev, variableCosts: { ...prev.variableCosts, [key]: value } })),
      )}

      <Card title="Producción e ingresos por escenarios">
        <div className="grid gap-3 md:grid-cols-3">
          {scenarios.map((scenario) => (
            <div key={scenario} className="rounded-xl border border-slate-200 p-3">
              <h3 className="mb-2 text-sm font-bold uppercase tracking-wide text-slate-700">{scenario}</h3>
              <div className="space-y-2">
                <Field label="kg/m²" value={analysis.scenarios[scenario].kgPerM2} onChange={(value) => updateScenario(scenario, 'kgPerM2', parseNum(value))} />
                <Field label="precio €/kg" value={analysis.scenarios[scenario].pricePerKg} onChange={(value) => updateScenario(scenario, 'pricePerKg', parseNum(value))} />
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Card title="Resultados detallados comparados">
        <div className="grid gap-3 md:grid-cols-3">
          {scenarios.map((scenario) => {
            const result = scenarioResults[scenario];
            return (
              <div key={scenario} className="space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-3">
                <p className="text-sm font-bold uppercase tracking-wide text-slate-700">{scenario}</p>
                <Metric label="Ingresos" value={currency(result.grossRevenue)} />
                <Metric label="Costes" value={currency(result.totalCosts)} />
                <Metric label="Beneficio neto" value={currency(result.estimatedNetResult)} emphasis />
                <Metric label="Rentabilidad" value={percent(result.roiOwnCapital)} />
                <Metric label="Payback" value={result.paybackYears ? `${number(result.paybackYears, 1)} años` : 'No recuperable'} />
                <Metric label="Punto equilibrio" value={`${number(result.breakEvenPricePerKg, 2)} €/kg`} />
                <Metric label="Flujo caja" value={currency(result.basicAnnualCashFlow)} />
              </div>
            );
          })}
        </div>
      </Card>

      <Card title="Análisis guardados en localStorage" subtitle="Preparado para futura comparación multi-finca.">
        <div className="space-y-2">
          {saved.length === 0 && <p className="text-sm text-slate-500">No hay análisis guardados todavía.</p>}
          {saved.map((item) => (
            <div key={item.id} className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 p-3">
              <div>
                <p className="font-semibold text-slate-900">{item.name}</p>
                <p className="text-xs text-slate-500">Guardado: {new Date(item.savedAt).toLocaleString('es-ES')}</p>
              </div>
              <div className="flex gap-2">
                <button className="rounded-lg border border-slate-300 px-3 py-2 text-sm" onClick={() => setAnalysis(item)}>
                  Reabrir
                </button>
                <button className="rounded-lg border border-slate-300 px-3 py-2 text-sm" onClick={() => onDuplicate(item)}>
                  Duplicar
                </button>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};
