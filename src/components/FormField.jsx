import { forwardRef } from "react";

const FormField = forwardRef(function FormField(
  {
    id,
    label,
    type = "text",
    value,
    onChange,
    onBlur,
    error,
    touched,
    checking  = false,
    asyncError = null,
    available  = false,
    autoComplete,
    hint,
  },
  ref
) {
  const hasError = touched && (error || asyncError);
  const isValid  = touched && !error && !asyncError && !checking && value.length > 0;

  return (
    <div className="field">
      <div className="label-row">
        <label htmlFor={id}>{label}</label>
        {checking && (
          <span className="badge-checking" aria-live="polite">checking…</span>
        )}
        {available && !checking && (
          <span className="badge-available" aria-live="polite">✓ Available</span>
        )}
        {isValid && !checking && !available && (
          <span className="badge-valid" aria-label="valid">✓</span>
        )}
      </div>

      <input
        ref={ref}
        id={id}
        name={id}
        type={type}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        autoComplete={autoComplete}
        aria-describedby={hasError ? `${id}-error` : hint ? `${id}-hint` : undefined}
        aria-invalid={hasError ? "true" : "false"}
        className={`input ${hasError ? "input--error" : ""} ${isValid ? "input--valid" : ""}`}
      />

      {hint && !hasError && (
        <p id={`${id}-hint`} className="hint">{hint}</p>
      )}

      {hasError && (
        <p id={`${id}-error`} role="alert" aria-live="assertive" className="field-error">
          {error || asyncError}
        </p>
      )}
    </div>
  );
});

export default FormField;