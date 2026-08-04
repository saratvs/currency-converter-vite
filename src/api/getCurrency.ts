export async function getCurrency(currency: string = "AED") {
  const apiKey = import.meta.env.VITE_API_KEY;
  const response = await fetch(
    `https://v6.exchangerate-api.com/v6/${apiKey}/latest/${currency}`,
  );

  if (!response.ok) {
    throw new Error(`HTTP Error: ${response.status}`);
  }

  const data = await response.json();

  console.log("currency : ", data);
  return data;
}
