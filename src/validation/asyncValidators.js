const TAKEN_USERNAMES = ["admin", "root", "user", "test", "claude", "moderator"];

export function checkUsernameAvailable(username) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < 0.1) {
        reject(new Error("Network error: could not check username availability"));
        return;
      }

      const taken = TAKEN_USERNAMES.includes(username.toLowerCase().trim());
      resolve({
        available: !taken,
        message: taken ? `"${username}" is already taken` : null,
      });
    }, 800);
  });
}