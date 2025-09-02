<template>
  <div class="min-h-screen bg-gray-50 p-6">
    <h1 class="text-2xl font-bold mb-6 text-center">🌍 Currency Converter</h1>

    <section class="mb-12 bg-white shadow rounded-xl p-6">
      <h2 class="text-xl font-bold mb-4">Currency Converter</h2>
      <div class="flex flex-wrap gap-4 items-center mb-4">
        <input
          type="number"
          v-model="amount"
          placeholder="Amount"
          class="border rounded px-3 py-2 w-32"
        />
        <select v-model="fromCurrency" class="border rounded px-3 py-2">
          <option
            v-for="currency in currencies"
            :key="currency.code"
            :value="currency.code"
          >
            {{ currency.code }} - {{ currency.name }}
          </option>
        </select>
        <span>to</span>
        <select v-model="toCurrency" class="border rounded px-3 py-2">
          <option
            v-for="currency in currencies"
            :key="currency.code"
            :value="currency.code"
          >
            {{ currency.code }} - {{ currency.name }}
          </option>
        </select>
        <button
          :disabled="
            !amount || !fromCurrency || !toCurrency || currencies.length === 0
          "
          @click="handleConvert"
          class="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Convert
        </button>
      </div>
      <div v-if="conversionResult" class="text-lg font-semibold">
        {{ amount }} {{ fromCurrency }} = {{ conversionResult }}
        {{ toCurrency }}
      </div>
    </section>

    <section class="bg-white shadow rounded-xl p-6">
      <h2 class="text-xl font-bold mb-4">
        Latest Exchange Rates (Base: {{ baseCurrency }})
      </h2>
      <input
        type="text"
        v-model="filterText"
        placeholder="Filter by currency or rate"
        class="border rounded px-3 py-2 mb-4 w-full"
      />
      <table class="w-full border-collapse border">
        <thead>
          <tr class="bg-gray-100">
            <th class="border px-4 py-2 text-left">Currency</th>
            <th class="border px-4 py-2 text-left">Rate</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(rate, code) in filteredRates" :key="code">
            <td class="border px-4 py-2">{{ code }}</td>
            <td class="border px-4 py-2">{{ rate }}</td>
          </tr>
        </tbody>
      </table>
    </section>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import { getCurrencies, convertCurrency, getRates } from "./api";

const currencies = ref([]);
const fromCurrency = ref("USD");
const toCurrency = ref("AUD");
const amount = ref(100);
const conversionResult = ref(null);
const baseCurrency = ref("USD");
const rates = ref({});
const filterText = ref("");

const filteredRates = computed(() => {
  if (!filterText.value) return rates.value;

  const text = filterText.value.toLowerCase();
  return Object.fromEntries(
    Object.entries(rates.value).filter(
      ([code, rate]) =>
        code.toLowerCase().includes(text) || rate.toString().includes(text)
    )
  );
});

const handleConvert = async () => {
  conversionResult.value = null;
  const amountValue = parseFloat(amount.value);

  if (
    !fromCurrency.value ||
    !toCurrency.value ||
    isNaN(amountValue) ||
    amountValue <= 0
  ) {
    conversionResult.value = "Please enter a valid amount and currencies.";
    return;
  }

  try {
    const result = await convertCurrency(
      fromCurrency.value,
      toCurrency.value,
      amountValue
    );
    conversionResult.value = result;
  } catch (error) {
    console.error("Conversion failed:", error);
    conversionResult.value = "Conversion failed. Please try again.";
  }
};

const loadData = async () => {
  try {
    const fetchedCurrencies = await getCurrencies();
    currencies.value = fetchedCurrencies;

    fromCurrency.value = "";
    toCurrency.value = "";

    rates.value = await getRates(baseCurrency.value);
  } catch (error) {
    console.error("Error loading data:", error);
    currencies.value = [];
    rates.value = {};
  }
};

onMounted(() => {
  loadData();
});
</script>
