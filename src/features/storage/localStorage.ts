import type { DetailedAnalysis } from '../../types/calculator';

const STORAGE_KEY = 'agrarian-analyses-v1';

export const saveAnalysis = (analysis: DetailedAnalysis): void => {
  const current = listAnalyses();
  const withoutCurrent = current.filter((item) => item.id !== analysis.id);
  const next = [{ ...analysis, savedAt: new Date().toISOString() }, ...withoutCurrent];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
};

export const listAnalyses = (): DetailedAnalysis[] => {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return [];
  }

  try {
    return JSON.parse(raw) as DetailedAnalysis[];
  } catch {
    return [];
  }
};

export const duplicateAnalysis = (analysis: DetailedAnalysis): DetailedAnalysis => ({
  ...analysis,
  id: crypto.randomUUID(),
  name: `${analysis.name} (copia)`,
  savedAt: new Date().toISOString(),
});
