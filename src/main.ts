import "./styles/styles.css";
import { getCurrency } from "./api/getCurrency";
import { getSupportedCodes } from "./api/getSupportedCodes";

//test
//test
//test
//test
//test
//test
//test
//test
//test
//test
//test

const container = document.querySelector<HTMLElement>("header");
const button = document.createElement("button");
button.innerText = "Click";
container?.appendChild(button);
button.addEventListener("click", async () => {
  getCurrency();
  getSupportedCodes();
});
