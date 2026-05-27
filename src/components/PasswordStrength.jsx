export default function PasswordStrength({ password }) {
  if (!password) return null;

  const score = getScore(password);
  const { label, color, width } = levels[score];

  return (
    <div className="strength-wrapper">
      <div className="strength-bar-track">
        <div
          className="strength-bar-fill"
          style={{ width, background: color, transition: "width 0.3s, background 0.3s" }}
        />
      </div>
      <span className="strength-label" style={{ color }}>
        {label}
      </span>
    </div>
  );
}

function getScore(password) {
  let score = 0;
  if (password.length >= 8)           score++;
  if (password.length >= 12)          score++;
  if (/[A-Z]/.test(password))         score++;
  if (/[0-9]/.test(password))         score++;
  if (/[^a-zA-Z0-9]/.test(password))  score++;
  if (score <= 1) return 0;
  if (score <= 3) return 1;
  return 2;
}

const levels = [
  { label: "Weak",   color: "#e24b4a", width: "33%"  },
  { label: "Medium", color: "#ef9f27", width: "66%"  },
  { label: "Strong", color: "#639922", width: "100%" },
];