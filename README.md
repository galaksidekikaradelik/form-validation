# Complex Form with Robust Client-Side Validation

A production-grade multi-field React form featuring synchronous and asynchronous validation, inline error messages, debounced async checks, submit gating, retry logic, and full accessibility support — built from scratch with no form libraries.

---

## Project Structure

```
form-validation/
├── src/
│   ├── App.jsx                  # Root component, mounts the form
│   │
│   ├── components/
│   │   ├── RegistrationForm.jsx # Main form shell, manages all state
│   │   ├── FormField.jsx        # Reusable input + error message wrapper
│   │   ├── SubmitButton.jsx     # Disabled/loading/retry-aware button
│   │   └── StatusBanner.jsx     # Global success / error banner
│   │   └── PasswordStrength.jsx     # Global success / error banner
│   │
│   ├── hooks/
│   │   ├── useFormState.js      # useState for values, errors, touched
│   │   ├── useAsyncValidation.js# useEffect + debounce for username check
│   │   └── useSubmit.js         # Submit handler, retry logic, network sim
│   │
│   ├── validation/
│   │   ├── rules.js             # Configurable rules map (required, regex…)
│   │   ├── syncValidators.js    # Pure functions: validateField(name, value)
│   │   ├── asyncValidators.js   # checkUsernameAvailable() — simulated API
│   │   └── index.js             # isFormValid(values, errors, asyncStatus)
│   │
│   └── utils/
│       ├── debounce.js          # Plain debounce utility (no lodash)
│       └── simulateApi.js       # Fake submit + random failure simulation
│
├── public/
│   └── index.html
│
└── README.md
```

---

## Build Steps

| Step | File(s) touched | What we build |
|------|-----------------|---------------|
| 1 | `RegistrationForm.jsx`, `FormField.jsx` | Scaffold, all `useState` hooks, base UI |
| 2 | `syncValidators.js`, `rules.js` | `validateField()` — required, minLength, regex |
| 3 | `asyncValidators.js`, `useAsyncValidation.js` | Username check + 600 ms debounce + spinner |
| 4 | `useSubmit.js`, `simulateApi.js`, `StatusBanner.jsx` | Submit gate, API sim, network error handling |
| 5 | `useSubmit.js` (extended) | Retry up to 3× on transient failures |
| 6 | All components (aria attrs) | `aria-live` errors, focus management, configurable rules |

---

## Fields

| Field | Sync rules | Async check |
|-------|-----------|-------------|
| Full name | Required, min 2 chars | — |
| Email | Required, valid email regex | — |
| Username | Required, 3–20 chars, alphanumeric | Uniqueness (simulated, 600 ms debounce) |
| Password | Required, min 8 chars, 1 number, 1 uppercase | — |
| Confirm password | Must match password | — |

---

## Key Concepts

### Synchronous validation (`validation/syncValidators.js`)
Each field has a rule config in `rules.js`. `validateField(name, value, allValues)` runs all matching rules and returns the first error string or `null`.

```js
// rules.js (simplified)
export const rules = {
  email: [
    { test: v => v.length > 0,          message: 'Email is required' },
    { test: v => /\S+@\S+\.\S+/.test(v), message: 'Enter a valid email' },
  ],
  // ...
};
```

### Async validation (`hooks/useAsyncValidation.js`)
A `useEffect` watches the `username` value. After a 600 ms debounce it calls `checkUsernameAvailable()`, which uses `setTimeout` to simulate a network round-trip and randomly marks names as taken.

```
user types → debounce 600 ms → setChecking(true) → setTimeout 800 ms
  → resolve → setAsyncError(null) | setAsyncError('Username taken')
```

### Submit gating (`validation/index.js`)
`isFormValid()` returns `true` only when:
- All sync errors are `null`
- No async check is in-flight (`checking === false`)
- No async error exists
- All fields have been touched (or a submit attempt has been made)

### Retry logic (`hooks/useSubmit.js`)
On submission, `simulateApi()` has a 30 % chance of throwing a network error. `useSubmit` catches this and retries up to **3 times** with a 1 s delay between attempts. The UI shows `Retrying (2/3)…` during retries.

### Accessibility
- Each error `<span>` has `role="alert"` so screen readers announce it immediately.
- A visually-hidden `aria-live="polite"` region announces global status changes.
- On failed submission the first invalid field receives programmatic focus.

---

## Running the project

```bash
npm install
npm start        # http://localhost:3000
```

No external form or validation libraries are used. Dependencies: React 18, plain CSS.
