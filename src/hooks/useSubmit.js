import { useState, useCallback } from "react";
import { submitRegistration, ERROR_TYPES } from "../utils/simulateApi";

const MAX_RETRIES = 3;
const RETRY_DELAY = 1000;
const RETRYABLE    = new Set([ERROR_TYPES.NETWORK, ERROR_TYPES.SERVER]);

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function useSubmit() {
  const [submitting,    setSubmitting]    = useState(false);
  const [submitError,   setSubmitError]   = useState(null);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [retryCount,    setRetryCount]    = useState(0);

  const reset = useCallback(() => {
    setSubmitting(false);
    setSubmitError(null);
    setSubmitSuccess(false);
    setRetryCount(0);
  }, []);

  const handleSubmit = useCallback(async (values) => {
    setSubmitting(true);
    setSubmitError(null);
    setSubmitSuccess(false);
    setRetryCount(0);

    let attempt = 0;

    while (attempt < MAX_RETRIES) {
      try {
        await submitRegistration(values);
        setSubmitSuccess(true);
        setSubmitting(false);
        setRetryCount(0);
        return;

      } catch (err) {
        const isRetryable     = RETRYABLE.has(err?.type);
        const hasAttemptsLeft = attempt + 1 < MAX_RETRIES;

        if (isRetryable && hasAttemptsLeft) {
          attempt++;
          setRetryCount(attempt);
          setSubmitError(err.message);
          await sleep(RETRY_DELAY);
        } else {
          setSubmitError(
            isRetryable
              ? `Failed after ${MAX_RETRIES} attempts — ${err.message}`
              : err.message ?? "An unexpected error occurred"
          );
          setSubmitting(false);
          setRetryCount(0);
          return;
        }
      }
    }
  }, []);

  return { submitting, submitError, submitSuccess, retryCount, handleSubmit, reset };
}