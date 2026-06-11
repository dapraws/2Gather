import type { ClaimPayload } from "../types";

export const SHEET_ENDPOINT =
  "https://script.google.com/macros/s/AKfycby7yRXf8-kpKDNBhfjOTdgpVZqv0Ivu4MyU-babliYA2qetIYdDUNwd_tuTQIAhmFQn/exec";

export async function submitToGoogleSheets(payload: ClaimPayload) {
  if (!SHEET_ENDPOINT || SHEET_ENDPOINT.includes("YOUR_SCRIPT_ID")) {
    await new Promise((resolve) => setTimeout(resolve, 900));
    return { ok: true, skipped: true };
  }

  try {
    await fetch(SHEET_ENDPOINT, {
      method: "POST",
      mode: "no-cors",
      headers: {
        "Content-Type": "text/plain",
      },
      body: JSON.stringify(payload),
    });

    return { ok: true };
  } catch (error) {
    throw new Error("Failed to submit to Google Sheets.");
  }
}
