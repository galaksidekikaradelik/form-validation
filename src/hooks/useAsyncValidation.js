import { useEffect, useRef, useCallback } from "react";
import { checkUsernameAvailable } from "../validation/asyncValidators";
import { validateField } from "../validation/syncValidators";
import { debounce } from "../utils/debounce";

export function useAsyncValidation(
  username,
  allValues,
  setChecking,
  setUsernameAsyncError,
  setUsernameAvailable
) {
  const activeRef      = useRef(false);
  const debouncedRef   = useRef(null);

  const check = useCallback(async (uname) => {
    if (!activeRef.current) return;
    try {
      const result = await checkUsernameAvailable(uname);
      if (!activeRef.current) return;
      setUsernameAsyncError(result.available ? null : result.message);
      setUsernameAvailable(result.available);
    } catch {
      if (!activeRef.current) return;
      setUsernameAsyncError("Could not verify username — please try again");
      setUsernameAvailable(false);
    } finally {
      if (activeRef.current) setChecking(false);
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    debouncedRef.current = debounce(check, 600);
  }, [check]);

  useEffect(() => {
    const syncError = validateField("username", username, allValues);
    if (!username || syncError) {
      setChecking(false);
      setUsernameAsyncError(null);
      setUsernameAvailable(false);
      return;
    }

    setChecking(true);
    setUsernameAsyncError(null);
    setUsernameAvailable(false);
    activeRef.current = true;

    debouncedRef.current?.(username);

    return () => {
      activeRef.current = false;
      setChecking(false);
      setUsernameAvailable(false);
    };
  }, [username]); // eslint-disable-line react-hooks/exhaustive-deps
}