const amountInput = document.getElementById("amount");
const fromCurrency = document.getElementById("fromCurrency");
const toCurrency = document.getElementById("toCurrency");
const convertBtn = document.getElementById("convertBtn");
const resultText = document.getElementById("result");

const API_URL = "https://api.exchangerate.host/latest";

// Populate currency dropdowns
async function loadCurrencies() {
    try {
        const response = await fetch(API_URL);
        const data = await response.json();
        const currencies = Object.keys(data.rates);

        currencies.forEach(currency => {
            const option1 = document.createElement("option");
            const option2 = document.createElement("option");

            option1.value = option2.value = currency;
            option1.textContent = option2.textContent = currency;

            fromCurrency.appendChild(option1);
            toCurrency.appendChild(option2);
        });

        fromCurrency.value = "USD";
        toCurrency.value = "EUR";
    } catch (error) {
        resultText.textContent = "Failed to load currencies.";
    }
}

// Convert currency
async function convertCurrency() {
    const amount = amountInput.value;

    if (!amount || amount <= 0) {
        resultText.textContent = "Please enter a valid amount.";
        return;
    }

    try {
        const response = await fetch(
            `${API_URL}?base=${fromCurrency.value}&symbols=${toCurrency.value}`
        );
        const data = await response.json();
        const rate = data.rates[toCurrency.value];
        const convertedAmount = (amount * rate).toFixed(2);

        resultText.textContent = `${amount} ${fromCurrency.value} = ${convertedAmount} ${toCurrency.value}`;
    } catch (error) {
        resultText.textContent = "Error converting currency.";
    }
}

convertBtn.addEventListener("click", convertCurrency);

// Load currencies on page load
loadCurrencies();
