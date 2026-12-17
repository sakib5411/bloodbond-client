/** Public API base URL. Never put secrets in NEXT_PUBLIC_* variables. */
export const API_URL =
  process.env.NEXT_PUBLIC_API_URL ||
  (process.env.NODE_ENV === "production"
    ? "https://bloodbond-server.onrender.com"
    : "http://localhost:5000");
