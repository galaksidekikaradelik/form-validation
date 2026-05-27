export default function StatusBanner({ submitSuccess, submitError, submitting, retryCount, onRetry }) {
  if (!submitSuccess && !submitError) return null;

  if (submitSuccess) {
    return (
      <div role="status" aria-live="polite" className="banner banner--success">
        Account created successfully!
      </div>
    );
  }

  return (
    <div role="alert" aria-live="assertive" className="banner banner--error">
      <span>
        {submitError}
        {retryCount > 0 && (
          <span className="retry-label"> (attempt {retryCount + 1} / 3)</span>
        )}
      </span>
      {!submitting && (
        <button
          type="button"
          className="retry-btn"
          onClick={onRetry}
        >
          Try again
        </button>
      )}
    </div>
  );
}