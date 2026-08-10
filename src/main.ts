import "./styles/styles.css";
import { getCurrency } from "./api/getCurrency";
import { getSupportedCodes } from "./api/getSupportedCodes";
import type { Code } from "./types/api";
import { getPairConversion } from "./api/getPairConversion";
import { formatNumber } from "./utils/formatNumber";

let supportedCodes: Code[];
let baseCurrency: string | undefined;
let targetCurrency: string | undefined;
let finalConversion: number;

let resultDisplay: HTMLDivElement;

const main = document.querySelector<HTMLDivElement>("main");
const baseSelect = document.querySelector<HTMLSelectElement>("#fromCurrency");
const targetSelect = document.querySelector<HTMLSelectElement>("#toCurrency");
const amountInput = document.querySelector<HTMLInputElement>("#amount");
const convertBtn = document.querySelector<HTMLButtonElement>("#convert");

convertBtn?.addEventListener("click", async () => {
  finalConversion = 0;
  resultDisplay?.remove();

  if (amountInput?.value === "") {
    amountInput.value = "1";
  }
  if (!baseCurrency || !targetCurrency) {
    alert("Make sure you've selected your preferred currencies");
  }
  finalConversion = await getPairConversion(
    baseCurrency!,
    targetCurrency!,
    Number(amountInput?.value),
  );
  resultDisplay = document.createElement("div");
  main?.append(resultDisplay);
  resultDisplay?.insertAdjacentHTML(
    "beforeend",
    `<div class="result">${Number(amountInput?.value)} ${baseCurrency} is equal to ${formatNumber(finalConversion)} ${targetCurrency}</div>`,
  );
});

targetSelect?.addEventListener("change", () => {
  targetCurrency = getSelectedValue(targetSelect);
  console.log("target currency : ", targetCurrency);
});

//#region determine exchange rate
baseSelect?.addEventListener("change", () => {
  baseCurrency = getSelectedValue(baseSelect);
  fetchTargetCodes();
});
//#endregion

//#region fetch all target codes right after selecting one base code
async function fetchTargetCodes() {
  if (targetSelect) {
    targetSelect.disabled = false;
  }
  const baseExchange = await getCurrency(baseSelect?.value);

  Object.entries(baseExchange).forEach(([code, rate]) => {
    const targetCode = document.createElement("option");
    targetCode.value = code;
    targetCode.textContent = `${code} - ${rate}`;

    targetSelect?.append(targetCode);
  });
}
//#endregion

//#region Show list of all currency codes
initialize();
async function initialize() {
  if (targetSelect) {
    targetSelect.disabled = true;
  }
  supportedCodes = await getSupportedCodes();

  supportedCodes.map(([code, name]) => {
    const option = document.createElement("option");

    option.value = code;
    option.textContent = `${code} - ${name}`;

    baseSelect?.append(option);

    // fromCurrency?.insertAdjacentHTML(
    //   "beforeend",
    //   `<option value=${code[0]}>${code[0]} - ${code[1]}</option>`,
    // );
  });
}
//#endregion

function getSelectedValue(select: HTMLSelectElement) {
  if (!select) return;
  const selectedOption =
    select.querySelector<HTMLOptionElement>("option:checked");

  return selectedOption?.value;
}
