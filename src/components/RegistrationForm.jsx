import { useState, useRef } from "react";
import { isFormValid } from "../validation";
import { useFormState } from "../hooks/useFormState";
import { useAsyncValidation } from "../hooks/useAsyncValidation";
import { useSubmit } from "../hooks/useSubmit";
import FormField from "./FormField";
import PasswordStrength from "./PasswordStrength";
import SubmitButton from "./SubmitButton";
import StatusBanner from "./StatusBanner";

export default function RegistrationForm() {
  const {
    values,
    errors,
    touched,
    handleChange,
    handleBlur: formHandleBlur,
    touchAll,
  } = useFormState();

  const [usernameChecking,   setUsernameChecking]   = useState(false);
  const [usernameAsyncError, setUsernameAsyncError] = useState(null);
  const [usernameAvailable,  setUsernameAvailable]  = useState(false);
  const [srMessage,          setSrMessage]          = useState("");

  const {
    submitting,
    submitError,
    submitSuccess,
    retryCount,
    handleSubmit: submitToApi,
  } = useSubmit();

  const fieldRefs = useRef({});

  useAsyncValidation(
    values.username,
    values,
    setUsernameChecking,
    setUsernameAsyncError,
    setUsernameAvailable
  );

  const formReady = isFormValid(values, errors, touched, {
    checking: usernameChecking,
    error:    usernameAsyncError,
  });

  function announce(message) {
    setSrMessage("");
    requestAnimationFrame(() => setSrMessage(message));
  }

  function focusFirstError(allErrors) {
    const order = ["fullName", "email", "username", "password", "confirmPassword"];
    for (const name of order) {
      if (allErrors[name]) {
        fieldRefs.current[name]?.focus();
        break;
      }
    }
  }

  function handleBlur(e) {
    const error = formHandleBlur(e);
    if (error) announce(error);
  }

  function handleSubmit(e) {
    e.preventDefault();

    const { allErrors, hasAnyError } = touchAll();

    if (hasAnyError || usernameAsyncError || usernameChecking) {
      focusFirstError(allErrors);
      announce("Please fix the errors in the form before submitting");
      return;
    }

    announce("Submitting your registration…");
    submitToApi(values);
  }

  return (
    <div className="page">
      <div className="card">
        <div className="card-header">
          <h1>Create account</h1>
          <p className="subheading">All fields are required</p>
        </div>

        <StatusBanner
          submitSuccess={submitSuccess}
          submitError={submitError}
          submitting={submitting}
          retryCount={retryCount}
          onRetry={() => submitToApi(values)}
        />

        <form onSubmit={handleSubmit} noValidate className="form">
          <FormField
            ref={(el) => (fieldRefs.current["fullName"] = el)}
            id="fullName" label="Full name"
            value={values.fullName} onChange={handleChange} onBlur={handleBlur}
            error={errors.fullName} touched={touched.fullName}
          />
          <FormField
            ref={(el) => (fieldRefs.current["email"] = el)}
            id="email" label="Email address" type="email" autoComplete="email"
            value={values.email} onChange={handleChange} onBlur={handleBlur}
            error={errors.email} touched={touched.email}
          />
          <FormField
            ref={(el) => (fieldRefs.current["username"] = el)}
            id="username" label="Username" autoComplete="username"
            value={values.username} onChange={handleChange} onBlur={handleBlur}
            error={errors.username} touched={touched.username}
            checking={usernameChecking} asyncError={usernameAsyncError}
            available={usernameAvailable}
            hint="3–20 characters, letters and numbers only"
          />
          <FormField
            ref={(el) => (fieldRefs.current["password"] = el)}
            id="password" label="Password" type="password" autoComplete="new-password"
            value={values.password} onChange={handleChange} onBlur={handleBlur}
            error={errors.password} touched={touched.password}
            hint="Min 8 characters, 1 uppercase, 1 number"
          />
          <PasswordStrength password={values.password} />
          <FormField
            ref={(el) => (fieldRefs.current["confirmPassword"] = el)}
            id="confirmPassword" label="Confirm password" type="password" autoComplete="new-password"
            value={values.confirmPassword} onChange={handleChange} onBlur={handleBlur}
            error={errors.confirmPassword} touched={touched.confirmPassword}
          />

          <div role="status" aria-live="polite" aria-atomic="true" className="sr-only">
            {srMessage}
          </div>

          <SubmitButton
            disabled={!formReady}
            submitting={submitting}
            retryCount={retryCount}
          />
        </form>
      </div>
    </div>
  );
}