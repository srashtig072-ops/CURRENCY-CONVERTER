
const BASE_URL = "https://latest.currency-api.pages.dev/v1/currencies";

const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const msg = document.querySelector(".msg");

// Creating currency dropdown options

for (let select of dropdowns) {

    for (let currCode in countryList) {

        let newOption = document.createElement("option");

        newOption.innerText = currCode;
        newOption.value = currCode;

        if (select.name === "from" && currCode === "USD") {
            newOption.selected = true;

        } else if (select.name === "to" && currCode === "INR") {
            newOption.selected = true;
        }

        select.append(newOption);
    }

    select.addEventListener("change", (evt) => {
        updateFlag(evt.target);
    });
}

// Update exchange rate

const updateExchangeRate = async () => {

    let amount = document.querySelector(".amount input");
    let amtVal = Number(amount.value);

    if (amount.value === "" || amtVal < 1) {
        amtVal = 1;
        amount.value = "1";
    }

    const from = fromCurr.value.toLowerCase();
    const to = toCurr.value.toLowerCase();

    const URL = `${BASE_URL}/${from}.json`;

    try {

        let response = await fetch(URL);

        if (!response.ok) {
            throw new Error("API request failed");
        }

        let data = await response.json();

        let rate = data[from][to];

        if (rate === undefined) {
            throw new Error("Exchange rate not found");
        }

        let finalAmount = amtVal * rate;

        msg.innerText =
            `${amtVal} ${fromCurr.value} = ${finalAmount.toFixed(2)} ${toCurr.value}`;

    } catch (error) {

        msg.innerText = "Unable to fetch exchange rate!";
        console.log("Error:", error);
    }
};

// Update country flag

const updateFlag = (element) => {

    let currCode = element.value;

    let countryCode = countryList[currCode];

    let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;

    let img = element.parentElement.querySelector("img");

    img.src = newSrc;
};

// Button click event

btn.addEventListener("click", (evt) => {

    evt.preventDefault();

    updateExchangeRate();
});

// Automatically update when page loads

window.addEventListener("load", () => {

    updateExchangeRate();

});
