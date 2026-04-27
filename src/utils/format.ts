export const currency = (value: number): string =>
  new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(value);

export const number = (value: number, decimals = 0): string =>
  new Intl.NumberFormat('es-ES', { minimumFractionDigits: decimals, maximumFractionDigits: decimals }).format(value);

export const percent = (value: number): string => `${number(value * 100, 1)}%`;
