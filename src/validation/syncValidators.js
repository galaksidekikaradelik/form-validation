import { rules } from "./rules";

export function validateField(fieldName, value, allValues = {}) {
  const fieldRules = rules[fieldName];
  if (!fieldRules) return null;

  for (const rule of fieldRules) {
    if (!rule.test(value, allValues)) {
      return rule.message;
    }
  }

  return null;
}

export function validateAll(values) {
  return Object.keys(values).reduce((acc, fieldName) => {
    acc[fieldName] = validateField(fieldName, values[fieldName], values);
    return acc;
  }, {});
}

export function hasErrors(errors) {
  return Object.values(errors).some((e) => e !== null);
}