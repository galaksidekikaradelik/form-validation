export const rules = {
  fullName: [
    { test: (v) => v.trim().length > 0,   message: "Full name is required" },
    { test: (v) => v.trim().length >= 2,  message: "Full name must be at least 2 characters" },
    { test: (v) => v.trim().length <= 60, message: "Full name must be 60 characters or fewer" },
  ],

  email: [
    { test: (v) => v.trim().length > 0,                            message: "Email address is required" },
    { test: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()),   message: "Enter a valid email address" },
  ],

  username: [
    { test: (v) => v.trim().length > 0,                message: "Username is required" },
    { test: (v) => v.trim().length >= 3,               message: "Username must be at least 3 characters" },
    { test: (v) => v.trim().length <= 20,              message: "Username must be 20 characters or fewer" },
    { test: (v) => /^[a-zA-Z0-9_]+$/.test(v.trim()),  message: "Username can only contain letters, numbers, and underscores" },
  ],

  password: [
    { test: (v) => v.length > 0,        message: "Password is required" },
    { test: (v) => v.length >= 8,       message: "Password must be at least 8 characters" },
    { test: (v) => /[A-Z]/.test(v),     message: "Password must contain at least one uppercase letter" },
    { test: (v) => /[0-9]/.test(v),     message: "Password must contain at least one number" },
  ],

  confirmPassword: [
    { test: (v) => v.length > 0,              message: "Please confirm your password" },
    { test: (v, all) => v === all.password,   message: "Passwords do not match" },
  ],
};

export function addRule(fieldName, rule) {
  if (!rules[fieldName]) rules[fieldName] = [];
  rules[fieldName].push(rule);
}

export function setRules(fieldName, newRules) {
  rules[fieldName] = newRules;
}