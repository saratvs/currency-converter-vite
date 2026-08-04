export async function getSupportedCodes() {
  const apiKey = import.meta.env.VITE_API_KEY;
  const response = await fetch(
    `https://v6.exchangerate-api.com/v6/${apiKey}/codes`,
  );

  if (!response.ok) {
    throw new Error(`HTTP Error: ${response.status}`);
  }

  const data = await response.json();

  console.log("supported codes : ", data.supported_codes);
}
