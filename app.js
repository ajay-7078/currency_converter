const BASE_URL = `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies`;

const dropdowns = document.querySelectorAll(".currency-box select");
const btn = document.querySelector(".convert-btn");
const swapBtn = document.querySelector(".swap-btn");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const rateDisplay = document.querySelector(".rate");
const convertedDisplay = document.querySelector(".converted");
const amountInput = document.querySelector("#amount");

for (let select of dropdowns) {
  for (currCode in countryList) {
    let newOption = document.createElement("option");
    newOption.innerText = currCode;
    newOption.value = currCode;
    if (select.name === "from" && currCode === "USD") {
      newOption.selected = "selected";
    } else if (select.name === "to" && currCode === "INR") {
      newOption.selected = "selected";
    }
    select.append(newOption);
  }

  select.addEventListener("change", (evt) => {
    updateFlag(evt.target);
  });
}

const updateExchangeRate = async () => {
  let amtVal = parseFloat(amountInput.value);
  if (isNaN(amtVal) || amtVal < 0) {
    amtVal = 1;
    amountInput.value = "1";
  }

  try {
    const URL = `${BASE_URL}/${fromCurr.value.toLowerCase()}.json`;
    let response = await fetch(URL);
    let data = await response.json();
    let rate = data[fromCurr.value.toLowerCase()][toCurr.value.toLowerCase()];

    let finalAmount = (amtVal * rate).toFixed(2);
    rateDisplay.innerText = `1 ${fromCurr.value} = ${rate.toFixed(4)} ${toCurr.value}`;
    convertedDisplay.innerText = `${amtVal} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`;
  } catch (error) {
    rateDisplay.innerText = "Error fetching rate";
    convertedDisplay.innerText = "Please try again";
  }
};

const updateFlag = (element) => {
  let currCode = element.value;
  let countryCode = countryList[currCode];
  let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
  let img = element.parentElement.querySelector("img");
  img.src = newSrc;
};

const swapCurrencies = () => {
  const tempCurr = fromCurr.value;
  const tempFlag = fromCurr.parentElement.querySelector("img").src;

  fromCurr.value = toCurr.value;
  toCurr.value = tempCurr;

  fromCurr.parentElement.querySelector("img").src = toCurr.parentElement.querySelector("img").src;
  toCurr.parentElement.querySelector("img").src = tempFlag;

  updateExchangeRate();
};

btn.addEventListener("click", (evt) => {
  evt.preventDefault();
  updateExchangeRate();
});

swapBtn.addEventListener("click", swapCurrencies);

amountInput.addEventListener("input", updateExchangeRate);

window.addEventListener("load", () => {
  updateExchangeRate();
});