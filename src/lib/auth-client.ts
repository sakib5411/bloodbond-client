"use client";

import { createAuthClient } from "better-auth/react";
import { jwtClient } from "better-auth/client/plugins";
import { API_URL } from "./config";

export { API_URL };

/** The JWT plugin supplies bearer tokens for the Express API. */
export const authClient = createAuthClient({
  baseURL: API_URL,
  plugins: [jwtClient()],
});
