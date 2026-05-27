import { validateField, validateAll, hasErrors } from "./syncValidators";

// ─── isFormValid ───────────────────────────────────────────────────────────────
// Bütün validation vəziyyətlərini birləşdirib formun submit-ə hazır
// olub-olmadığını qaytarır.
//
// @param {object} values        - form dəyərləri
// @param {object} errors        - sync xətaları
// @param {object} touched       - toxunulmuş fieldlər
// @param {object} asyncStatus   - { checking: bool, error: string|null }
// @returns {boolean}

export function isFormValid(values, errors, touched, asyncStatus) {
  if (!Object.values(touched).every(Boolean)) return false;
  if (hasErrors(errors))                       return false;
  if (asyncStatus.checking)                    return false;
  if (asyncStatus.error)                       return false;
  return true;
}

// Re-export — istifadəçi hər şeyi bu fayldan import edə bilsin
export { validateField, validateAll, hasErrors };