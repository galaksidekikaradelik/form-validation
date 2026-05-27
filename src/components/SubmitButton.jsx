export default function SubmitButton({ disabled, submitting, retryCount }) {
  let label = "Create account";

  if (submitting) {
    label = retryCount > 0
      ? `Retrying (${retryCount}/3)…`
      : "Creating account…";
  }

  return (
    <button
      type="submit"
      disabled={disabled || submitting}
      className={`submit-btn ${disabled || submitting ? "submit-btn--disabled" : ""}`}
    >
      {label}
    </button>
  );
}