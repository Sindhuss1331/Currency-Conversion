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
            v-for="(currency, code) in currencies"
            :key="code"
            :value="code"
          >
            {{ code }} - {{ currency.name }}
          </option>
        </select>
        <span>to</span>
        <select v-model="toCurrency" class="border rounded px-3 py-2">
          <option
            v-for="(currency, code) in currencies"
            :key="code"
            :value="code"
          >
            {{ code }} - {{ currency.name }}
          </option>
        </select>
        <button
          @click="handleConvert"
          class="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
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

<script>
import { getCurrencies, convertCurrency, getRates } from "./api";

export default {
  name: "App",
  data() {
    return {
      currencies: {},
      fromCurrency: "USD",
      toCurrency: "AUD",
      amount: 100,
      conversionResult: null,
      baseCurrency: "USD",
      rates: {},
      filterText: "",
    };
  },
  mounted() {
    this.loadData();
  },
  computed: {
    filteredRates() {
      if (!this.filterText) return this.rates;
      const text = this.filterText.toLowerCase();
      return Object.fromEntries(
        Object.entries(this.rates).filter(
          ([code, rate]) =>
            code.toLowerCase().includes(text) || rate.toString().includes(text)
        )
      );
    },
  },
  methods: {
    async handleConvert() {
      try {
        console.log("Clicked Convert 🚀");
        console.log(
          "FROM:",
          this.fromCurrency,
          "TO:",
          this.toCurrency,
          "AMOUNT:",
          this.amount
        );

        this.conversionResult = await convertCurrency(
          this.fromCurrency,
          this.toCurrency,
          this.amount
        );

        console.log("Conversion result:", this.conversionResult);
      } catch (err) {
        console.error("Conversion failed:", err);
      }
    },
    async loadData() {
      this.currencies = await getCurrencies();
      this.rates = await getRates(this.baseCurrency);
    },
  },
};
</script>
