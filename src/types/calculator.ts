export type DecisionStatus = 'apta' | 'dudosa' | 'no_apta';

export interface QuickInput {
  name: string;
  cropType: string;
  areaM2: number;
  purchasePrice: number;
  renovationInvestment: number;
  campaignStartupCost: number;
  annualFixedCosts: number;
  estimatedKgPerM2: number;
  estimatedSalePricePerKg: number;
  lossPercent: number;
  variableCostPerKg: number;
  ownCapital: number;
  annualFinancingCost: number;
}

export interface QuickResult {
  totalProductionKg: number;
  marketableProductionKg: number;
  grossRevenue: number;
  totalVariableCosts: number;
  grossMargin: number;
  resultBeforeFinancing: number;
  estimatedNetResult: number;
  roiOwnCapital: number;
  roiTotalInvestment: number;
  breakEvenPricePerKg: number;
  minBreakEvenProductionKgPerM2: number;
  paybackYears: number | null;
  basicAnnualCashFlow: number;
  totalInvestment: number;
  totalCosts: number;
  decision: {
    status: DecisionStatus;
    message: string;
  };
}

export type ScenarioName = 'pesimista' | 'base' | 'optimista';

export interface ScenarioValues {
  kgPerM2: number;
  pricePerKg: number;
}

export interface DetailedAnalysis {
  id: string;
  name: string;
  location: string;
  cropType: string;
  totalAreaM2: number;
  usefulAreaM2: number;
  operationType: 'contado' | 'prestamo' | 'alquiler' | 'alquiler_compra' | 'aplazado';
  financing: {
    initialEntry: number;
    termYears: number;
    interestPercent: number;
    annualInstallment: number;
    finalPurchaseValue: number;
    rentAppliedToPurchase: number;
  };
  initialInvestment: Record<string, number>;
  campaignStartup: Record<string, number>;
  annualFixedCosts: Record<string, number>;
  variableCosts: Record<string, number>;
  scenarios: Record<ScenarioName, ScenarioValues>;
  lossPercent: number;
  savedAt: string;
}
