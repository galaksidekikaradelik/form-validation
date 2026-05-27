import { useState } from "react";
import { validateField, validateAll, hasErrors } from "../validation";

const FIELDS = ["fullName", "email", "username", "password", "confirmPassword"];

const initialState = FIELDS.reduce((acc, f) => ({ ...acc, [f]: "" }), {});
const initialBool  = FIELDS.reduce((acc, f) => ({ ...acc, [f]: false }), {});
const initialNull  = FIELDS.reduce((acc, f) => ({ ...acc, [f]: null }), {});

export function useFormState() {
  const [values,  setValues]  = useState(initialState);
  const [errors,  setErrors]  = useState(initialNull);
  const [touched, setTouched] = useState(initialBool);

  function handleChange(e) {
    const { name, value } = e.target;
    const newValues = { ...values, [name]: value };
    setValues(newValues);

    if (touched[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: validateField(name, value, newValues),
      }));
    }

    if (name === "password" && touched.confirmPassword) {
      setErrors((prev) => ({
        ...prev,
        confirmPassword: validateField("confirmPassword", newValues.confirmPassword, newValues),
      }));
    }
  }

  function handleBlur(e) {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const error = validateField(name, value, values);
    setErrors((prev) => ({ ...prev, [name]: error }));
    return error;
  }

  function touchAll() {
    const allTouched = FIELDS.reduce((acc, f) => ({ ...acc, [f]: true }), {});
    setTouched(allTouched);
    const allErrors = validateAll(values);
    setErrors(allErrors);
    return { allErrors, hasAnyError: hasErrors(allErrors) };
  }

  return {
    values,
    errors,
    touched,
    handleChange,
    handleBlur,
    touchAll,
  };
}