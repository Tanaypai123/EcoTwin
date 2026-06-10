/**
 * Renders a labeled form control with validation feedback.
 * @param {{ id: string, label: string, type?: string, value: string | number, onChange: (value: string) => void, error?: string, min?: number, max?: number, step?: string, helperText?: string, options?: Array<{ label: string, value: string }> }} props
 * @returns {import('react').JSX.Element}
 */
export function CarbonFormField({
  id,
  label,
  type = 'number',
  value,
  onChange,
  error = '',
  min,
  max,
  step = 'any',
  helperText = '',
  options = []
}) {
  const describedBy = [helperText ? `${id}-help` : '', error ? `${id}-error` : ''].filter(Boolean).join(' ') || undefined;

  return (
    <div className="field">
      <label className="field__label" htmlFor={id}>{label}</label>
      {type === 'select' ? (
        <select
          id={id}
          className="field__control"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          aria-label={label}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>{option.label}</option>
          ))}
        </select>
      ) : (
        <input
          id={id}
          className="field__control"
          type={type}
          value={value}
          min={min}
          max={max}
          step={step}
          onChange={(event) => onChange(event.target.value)}
          inputMode="decimal"
          aria-label={label}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
        />
      )}
      {helperText ? <p id={`${id}-help`} className="field__help">{helperText}</p> : null}
      {error ? <p id={`${id}-error`} className="field__error" role="alert">{error}</p> : null}
    </div>
  );
}
