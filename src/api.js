const API_KEY =
  import.meta.env.VITE_API_KEY || "1SMxQumaAcC996SUXGsnlBPW44t2RR82";
const BASE_URL = "https://api.currencybeacon.com/v1";

export async function getCurrencies() {
  const res = await fetch(`${BASE_URL}/currencies?api_key=${API_KEY}`);
  const data = await res.json();

  return Object.entries(data.response).map(([code, info]) => ({
    code,
    name: info.name,
  }));
}

export async function convertCurrency(from, to, amount) {
  const res = await fetch(
    `${BASE_URL}/convert?api_key=${API_KEY}&from=${from}&to=${to}&amount=${amount}`
  );
  const data = await res.json();

  return data.response.value.toFixed(2);
}

export async function getRates(base) {
  const res = await fetch(`${BASE_URL}/latest?api_key=${API_KEY}&base=${base}`);
  const data = await res.json();

  return data.response.rates;
}
