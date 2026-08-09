import type { SupportedCodesResponse } from "../types/api";

export async function getSupportedCodes() {
  const apiKey = import.meta.env.VITE_API_KEY;
  const response = await fetch(
    `https://v6.exchangerate-api.com/v6/${apiKey}/codes`,
  );

  const data: SupportedCodesResponse = await response.json();

  // console.log("supportedCodes : ", data);

  return data.supported_codes;
}
