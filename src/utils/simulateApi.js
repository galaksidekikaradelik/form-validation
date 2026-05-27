export const ERROR_TYPES = {
  NETWORK:  "NETWORK",
  SERVER:   "SERVER",
  CONFLICT: "CONFLICT",
};

export function submitRegistration() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const r = Math.random();

      if (r < 0.25) {
        reject({
          type: ERROR_TYPES.NETWORK,
          message: "Network error — check your connection and try again",
        });
        return;
      }

      if (r < 0.30) {
        reject({
          type: ERROR_TYPES.SERVER,
          message: "Server error — please try again in a moment",
        });
        return;
      }

      resolve({ success: true });
    }, 1200);
  });
}