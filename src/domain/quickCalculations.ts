import type { QuickInput, QuickResult } from '../types/calculator';

const safeDivide = (numerator: number, denominator: number): number => (denominator === 0 ? 0 : numerator / denominator);

const determineDecision = (values: {
  estimatedNetResult: number;
  roiOwnCapital: number;
  paybackYears: number | null;
  breakEvenGapPercent: number;
}): QuickResult['decision'] => {
  const isStrong =
    values.estimatedNetResult > 0 &&
    values.roiOwnCapital >= 0.12 &&
    (values.paybackYears !== null && values.paybackYears <= 8) &&
    values.breakEvenGapPercent >= 0.15;

  if (isStrong) {
    return {
      status: 'apta',
      message: 'La inversión parece interesante como primer filtro.',
    };
  }

  const isWeak =
    values.estimatedNetResult <= 0 ||
    values.roiOwnCapital < 0.04 ||
    (values.paybackYears !== null && values.paybackYears > 14) ||
    values.breakEvenGapPercent <= 0.03;

  if (isWeak) {
    return {
      status: 'no_apta',
      message: 'La operación no parece atractiva con los datos actuales.',
    };
  }

  return {
    status: 'dudosa',
    message: 'La operación requiere revisión detallada.',
  };
};

export const calculateQuickAnalysis = (input: QuickInput): QuickResult => {
  const totalProductionKg = input.areaM2 * input.estimatedKgPerM2;
  const marketableProductionKg = totalProductionKg * (1 - input.lossPercent / 100);
  const grossRevenue = marketableProductionKg * input.estimatedSalePricePerKg;
  const totalVariableCosts = marketableProductionKg * input.variableCostPerKg;
  const grossMargin = grossRevenue - totalVariableCosts;
  const resultBeforeFinancing = grossMargin - input.annualFixedCosts;
  const estimatedNetResult = resultBeforeFinancing - input.annualFinancingCost;
  const totalInvestment = input.purchasePrice + input.renovationInvestment + input.campaignStartupCost;
  const totalCosts = totalVariableCosts + input.annualFixedCosts + input.annualFinancingCost;

  const roiOwnCapital = safeDivide(estimatedNetResult, input.ownCapital);
  const roiTotalInvestment = safeDivide(estimatedNetResult, totalInvestment);
  const breakEvenPricePerKg = safeDivide(totalCosts, marketableProductionKg);
  const minBreakEvenProductionKgPerM2 = safeDivide(totalCosts, input.estimatedSalePricePerKg * input.areaM2);
  const paybackYears = estimatedNetResult > 0 ? totalInvestment / estimatedNetResult : null;
  const basicAnnualCashFlow = estimatedNetResult;
  const breakEvenGapPercent = safeDivide(input.estimatedSalePricePerKg - breakEvenPricePerKg, input.estimatedSalePricePerKg);

  return {
    totalProductionKg,
    marketableProductionKg,
    grossRevenue,
    totalVariableCosts,
    grossMargin,
    resultBeforeFinancing,
    estimatedNetResult,
    roiOwnCapital,
    roiTotalInvestment,
    breakEvenPricePerKg,
    minBreakEvenProductionKgPerM2,
    paybackYears,
    basicAnnualCashFlow,
    totalInvestment,
    totalCosts,
    decision: determineDecision({
      estimatedNetResult,
      roiOwnCapital,
      paybackYears,
      breakEvenGapPercent,
    }),
  };
};
