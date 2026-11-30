type Option<T extends string> = { value: T; label: string };

export function SegmentedControl<T extends string>({ value, options, onChange, label }: {
  value: T; options: Option<T>[]; onChange: (value: T) => void; label: string;
}) {
  return (
    <div role="group" aria-label={label} className="inline-flex rounded-full bg-surface-secondary p-1">
      {options.map(option => (
        <button key={option.value} type="button" aria-pressed={value === option.value} onClick={() => onChange(option.value)}
          className={`min-h-10 min-w-11 rounded-full px-3 text-sm font-semibold transition-colors ${value === option.value ? 'bg-surface text-ink shadow-sm' : 'text-ink-muted hover:text-ink'}`}>
          {option.label}
        </button>
      ))}
    </div>
  );
}
