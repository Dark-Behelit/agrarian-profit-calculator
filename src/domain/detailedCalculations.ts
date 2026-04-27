import { calculateQuickAnalysis } from './quickCalculations';
import type { DetailedAnalysis, ScenarioName } from '../types/calculator';

const sumRecord = (record: Record<string, number>): number => Object.values(record).reduce((acc, value) => acc + value, 0);

export const calculateDetailedScenario = (analysis: DetailedAnalysis, scenario: ScenarioName) => {
  const scenarioConfig = analysis.scenarios[scenario];
  const initialInvestmentTotal = sumRecord(analysis.initialInvestment);
  const startupTotal = sumRecord(analysis.campaignStartup);
  const fixedCostsTotal = sumRecord(analysis.annualFixedCosts);
  const variableBaseTotal = sumRecord(analysis.variableCosts);

  const variablePerKg = variableBaseTotal / Math.max(analysis.usefulAreaM2 * scenarioConfig.kgPerM2, 1);

  return calculateQuickAnalysis({
    name: analysis.name,
    cropType: analysis.cropType,
    areaM2: analysis.usefulAreaM2,
    purchasePrice: analysis.financing.initialEntry,
    renovationInvestment: initialInvestmentTotal,
    campaignStartupCost: startupTotal,
    annualFixedCosts: fixedCostsTotal,
    estimatedKgPerM2: scenarioConfig.kgPerM2,
    estimatedSalePricePerKg: scenarioConfig.pricePerKg,
    lossPercent: analysis.lossPercent,
    variableCostPerKg: variablePerKg,
    ownCapital: analysis.financing.initialEntry + startupTotal,
    annualFinancingCost: analysis.financing.annualInstallment,
  });
};
