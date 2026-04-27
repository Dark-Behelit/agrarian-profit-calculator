interface MetricProps {
  label: string;
  value: string;
  emphasis?: boolean;
}

export const Metric = ({ label, value, emphasis = false }: MetricProps) => (
  <div className={`rounded-xl border p-3 ${emphasis ? 'border-brand-200 bg-brand-50' : 'border-slate-200 bg-slate-50'}`}>
    <p className="text-xs font-medium uppercase tracking-wide text-slate-500">{label}</p>
    <p className={`mt-1 text-lg font-semibold ${emphasis ? 'text-brand-700' : 'text-slate-900'}`}>{value}</p>
  </div>
);
