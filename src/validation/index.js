import { validateField, validateAll, hasErrors } from "./syncValidators";

export function isFormValid(values, errors, touched, asyncStatus) {
  if (!Object.values(touched).every(Boolean)) return false;
  if (hasErrors(errors))                       return false;
  if (asyncStatus.checking)                    return false;
  if (asyncStatus.error)                       return false;
  return true;
}

export { validateField, validateAll, hasErrors };
