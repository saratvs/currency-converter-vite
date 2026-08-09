export async function getPairConversion(
  baseCode: string,
  targetCode: string,
  amount: number,
) {
  const apiKey = import.meta.env.VITE_API_KEY;
  const response = await fetch(
    `https://v6.exchangerate-api.com/v6/${apiKey}/pair/${baseCode}/${targetCode}/${amount}`,
  );
  const data = await response.json();

  console.log("getPairConversion : ", data.conversion_result);
  return data.conversion_result;
}
