const API_KEY = import.meta.env.VITE_API_KEY || "";
const BASE_URL = "https://api.currencybeacon.com/v1";

const mockCurrencies = {
  USD: { name: "US Dollar" },
  AUD: { name: "Australian Dollar" },
  EUR: { name: "Euro" },
  INR: { name: "Indian Rupee" },
};

const mockRates = {
  USD: 1,
  AUD: 1.55,
  EUR: 0.92,
  INR: 83.1,
};

export async function getCurrencies() {
  if (!API_KEY) return mockCurrencies;

  const res = await fetch(`${BASE_URL}/currencies?api_key=${API_KEY}`);
  const data = await res.json();

  console.log("Currencies API response:", data);

  if (data?.response) {
    const currenciesArray = Object.values(data.response);
    return Object.fromEntries(
      currenciesArray.map((c) => [c.code, { name: c.name }])
    );
  }

  return mockCurrencies;
}

export async function convertCurrency(from, to, amount) {
  if (!API_KEY) return (amount * (mockRates[to] / mockRates[from])).toFixed(2);

  const res = await fetch(
    `${BASE_URL}/convert?api_key=${API_KEY}&from=${from}&to=${to}&amount=${amount}`
  );
  const data = await res.json();
  console.log("Convert API response:", data);

  if (data?.response?.value) {
    return data.response.value.toFixed(2);
  } else if (data?.response?.conversion_result) {
    return data.response.conversion_result.toFixed(2);
  } else {
    return "Error: Invalid API response";
  }
}

export async function getRates(base = "USD") {
  if (!API_KEY) return mockRates;

  const res = await fetch(`${BASE_URL}/latest?api_key=${API_KEY}&base=${base}`);
  const data = await res.json();
  return data.response.rates;
}
