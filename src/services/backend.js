import { WEB_APP_URL } from "../config/env.js";

export async function postAction(action, payload = {}) {
  if (!WEB_APP_URL) {
    throw new Error("Missing VITE_WEB_APP_URL");
  }

  const response = await fetch(WEB_APP_URL, {
    method: "POST",
    body: JSON.stringify({ action, ...payload }),
  });

  return response.json();
}

export function getDashboardData() {
  return postAction("getDashboardData");
}
