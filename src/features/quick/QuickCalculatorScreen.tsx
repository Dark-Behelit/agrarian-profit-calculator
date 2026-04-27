import { useMemo, useState } from 'react';
import { quickExample } from '../../data/defaults';
import { calculateQuickAnalysis } from '../../domain/quickCalculations';
import { Card } from '../../components/Card';
import { Field } from '../../components/Field';
import { Metric } from '../../components/Metric';
import type { QuickInput } from '../../types/calculator';
import { currency, number, percent } from '../../utils/format';

const parseNum = (value: string): number => {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
};

const decisionStyles = {
  apta: 'border-emerald-200 bg-emerald-50 text-emerald-700',
  dudosa: 'border-amber-200 bg-amber-50 text-amber-700',
  no_apta: 'border-red-200 bg-red-50 text-red-700',
};

export const QuickCalculatorScreen = () => {
  const [input, setInput] = useState<QuickInput>(quickExample);
  const result = useMemo(() => calculateQuickAnalysis(input), [input]);

  const setString = <K extends keyof QuickInput>(key: K, value: string) => {
    setInput((prev) => ({ ...prev, [key]: value }));
  };

  const setNumber = <K extends keyof QuickInput>(key: K, value: string) => {
    setInput((prev) => ({ ...prev, [key]: parseNum(value) }));
  };

  return (
    <div className="space-y-4">
      <Card
        title="Calculadora rápida"
        subtitle="Vista única para filtrar oportunidades de inversión agraria."
        rightAction={
          <div className="flex gap-2">
            <button className="rounded-xl border border-slate-300 px-3 py-2 text-sm font-semibold" onClick={() => setInput(quickExample)}>
              Cargar ejemplo
            </button>
            <button
              className="rounded-xl border border-slate-300 px-3 py-2 text-sm font-semibold"
              onClick={() => setInput({ ...quickExample, name: '', cropType: '' })}
            >
              Reset
            </button>
          </div>
        }
      >
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          <Field label="Nombre o referencia" type="text" value={input.name} onChange={(value) => setString('name', value)} />
          <Field label="Tipo de cultivo" type="text" value={input.cropType} onChange={(value) => setString('cropType', value)} />
          <Field label="m² cultivo" value={input.areaM2} onChange={(value) => setNumber('areaM2', value)} />
          <Field label="Precio compra finca (€)" value={input.purchasePrice} onChange={(value) => setNumber('purchasePrice', value)} />
          <Field label="Inversión reforma (€)" value={input.renovationInvestment} onChange={(value) => setNumber('renovationInvestment', value)} />
          <Field label="Arranque campaña (€)" value={input.campaignStartupCost} onChange={(value) => setNumber('campaignStartupCost', value)} />
          <Field label="Costes fijos anuales (€)" value={input.annualFixedCosts} onChange={(value) => setNumber('annualFixedCosts', value)} />
          <Field label="Producción estimada kg/m²" value={input.estimatedKgPerM2} onChange={(value) => setNumber('estimatedKgPerM2', value)} />
          <Field label="Precio venta €/kg" value={input.estimatedSalePricePerKg} onChange={(value) => setNumber('estimatedSalePricePerKg', value)} />
          <Field label="Destrío / pérdida (%)" value={input.lossPercent} onChange={(value) => setNumber('lossPercent', value)} />
          <Field label="Coste variable €/kg" value={input.variableCostPerKg} onChange={(value) => setNumber('variableCostPerKg', value)} />
          <Field label="Capital propio (€)" value={input.ownCapital} onChange={(value) => setNumber('ownCapital', value)} />
          <Field label="Coste financiero anual (€)" value={input.annualFinancingCost} onChange={(value) => setNumber('annualFinancingCost', value)} />
        </div>
      </Card>

      <Card title="Resultados en tiempo real" subtitle="Actualizados automáticamente al cambiar cualquier campo.">
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          <Metric label="Producción total estimada" value={`${number(result.totalProductionKg)} kg`} />
          <Metric label="Producción comercializable" value={`${number(result.marketableProductionKg)} kg`} />
          <Metric label="Ingresos brutos" value={currency(result.grossRevenue)} emphasis />
          <Metric label="Costes variables" value={currency(result.totalVariableCosts)} />
          <Metric label="Margen bruto" value={currency(result.grossMargin)} emphasis />
          <Metric label="Resultado antes financiación" value={currency(result.resultBeforeFinancing)} />
          <Metric label="Resultado neto estimado" value={currency(result.estimatedNetResult)} emphasis />
          <Metric label="Rentabilidad capital" value={percent(result.roiOwnCapital)} />
          <Metric label="Rentabilidad inversión" value={percent(result.roiTotalInvestment)} />
          <Metric label="Precio equilibrio" value={`${number(result.breakEvenPricePerKg, 2)} €/kg`} />
          <Metric label="Producción mínima equilibrio" value={`${number(result.minBreakEvenProductionKgPerM2, 2)} kg/m²`} />
          <Metric label="Payback" value={result.paybackYears ? `${number(result.paybackYears, 1)} años` : 'No recuperable'} />
          <Metric label="Flujo caja anual" value={currency(result.basicAnnualCashFlow)} />
        </div>
      </Card>

      <Card title="Semáforo de decisión">
        <div className={`rounded-2xl border p-4 ${decisionStyles[result.decision.status]}`}>
          <p className="text-lg font-bold">
            {result.decision.status === 'apta' ? 'Apta' : result.decision.status === 'dudosa' ? 'Dudosa' : 'No apta'}
          </p>
          <p className="text-sm">{result.decision.message}</p>
        </div>
      </Card>
    </div>
  );
};
