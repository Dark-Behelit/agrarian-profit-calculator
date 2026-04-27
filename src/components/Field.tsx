interface FieldProps {
  label: string;
  value: string | number;
  onChange: (value: string) => void;
  type?: 'text' | 'number';
  step?: string;
}

export const Field = ({ label, value, onChange, type = 'number', step = 'any' }: FieldProps) => (
  <div className="space-y-1">
    <label>{label}</label>
    <input
      value={value}
      type={type}
      step={step}
      onChange={(event) => onChange(event.target.value)}
      className="text-slate-800"
    />
  </div>
);
