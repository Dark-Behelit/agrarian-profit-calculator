import type { DetailedAnalysis, QuickInput } from '../types/calculator';

export const quickExample: QuickInput = {
  name: 'Finca El Mirador',
  cropType: 'Tomate rama',
  areaM2: 12000,
  purchasePrice: 180000,
  renovationInvestment: 75000,
  campaignStartupCost: 38000,
  annualFixedCosts: 95000,
  estimatedKgPerM2: 21,
  estimatedSalePricePerKg: 1.35,
  lossPercent: 8,
  variableCostPerKg: 0.46,
  ownCapital: 170000,
  annualFinancingCost: 22000,
};

const createCategory = (entries: string[], seed: number): Record<string, number> =>
  Object.fromEntries(entries.map((entry, index) => [entry, Math.round(seed * (1 + index * 0.2))]));

export const detailedExample = (): DetailedAnalysis => ({
  id: crypto.randomUUID(),
  name: 'Análisis tomate base',
  location: 'Almería',
  cropType: 'Tomate rama',
  totalAreaM2: 14000,
  usefulAreaM2: 12000,
  operationType: 'prestamo',
  financing: {
    initialEntry: 60000,
    termYears: 12,
    interestPercent: 4.25,
    annualInstallment: 21000,
    finalPurchaseValue: 0,
    rentAppliedToPurchase: 0,
  },
  initialInvestment: createCategory(
    ['estructura', 'plastico', 'riego', 'automatizacion', 'cabezal', 'balsa', 'electricidad', 'almacen', 'accesos', 'legalizacion', 'maquinaria', 'imprevistos'],
    9500,
  ),
  campaignStartup: createCategory(
    ['semillas', 'sustratos', 'fertilizacion', 'fitosanitarios', 'tutores', 'mano_obra_preparacion', 'adelanto_sueldos', 'agua_inicial', 'otros'],
    3800,
  ),
  annualFixedCosts: createCategory(
    ['seguros', 'ibi_impuestos', 'mantenimiento', 'electricidad_fija', 'agua_fija', 'asesoria', 'seguridad_social', 'sueldo_propietario', 'amortizacion', 'otros'],
    6200,
  ),
  variableCosts: createCategory(
    ['recoleccion', 'transporte', 'envases', 'comisiones', 'agua_variable', 'mano_obra_eventual', 'tratamientos_extra', 'destrio', 'otros'],
    4100,
  ),
  scenarios: {
    pesimista: { kgPerM2: 17, pricePerKg: 1.1 },
    base: { kgPerM2: 21, pricePerKg: 1.35 },
    optimista: { kgPerM2: 24, pricePerKg: 1.6 },
  },
  lossPercent: 8,
  savedAt: new Date().toISOString(),
});
