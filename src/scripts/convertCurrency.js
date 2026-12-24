export function displayFiltersTablet() {
  const display = document.querySelector(".display-filter-tablet");
  display.addEventListener("click", () => {
    const filterOpt = document.querySelectorAll(".filter-tablet");
    filterOpt.forEach((item) => {
      if (item.classList.contains("displayFilter")) {
        item.classList.remove("displayFilter");
      } else {
        item.classList.add("displayFilter");
      }
    });
  });
}

//React
let exchangeRates = null;
let exchangeRatesPromise = null;
//React
export async function initializeCurrency() {
  if (exchangeRates) return exchangeRates;
  //Reuse ongoing request instead of fetching again
  if (exchangeRatesPromise) return exchangeRatesPromise;
  exchangeRatesPromise = fetchExchangeRates();
  try {
    exchangeRates = await exchangeRatesPromise;
    return exchangeRates;
  } finally {
    exchangeRatesPromise = null;
  }
}
//React
export async function fetchExchangeRates() {
  try {
    const res = await fetch(
      "https://api.frankfurter.dev/v2/rates?base=USD&quotes=EUR,GBP,JPY",
    );
    if (!res.ok) {
      throw new Error("Failed to fetch exchange rates");
    }
    const data = await res.json();
    const rates = Object.fromEntries(
      data.map((item) => [item.quote, item.rate]),
    );

    const finalRates = {
      USD: 1,
      ...rates,
    };
    return finalRates;
  } catch (error) {
    console.warn("Error fetching exchange rates:", error);
    return null;
  }
}
//React
export function getExchangeRates() {
  return exchangeRates;
}
//React
export function convertCurrency(amount, currency, rates) {
  if (!rates) return amount;
  const rate = rates[currency];
  if (rate === undefined) {
    throw new Error(`Exchange rate for ${currency} not found`);
  }

  return amount * rate;
}
//For whole number with decimals format
/* export function formatCurrency(amount, currency, locale) {
  const parts = new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
  }).formatToParts(amount);

  return parts
    .map((part) => {
      if (part.type === "fraction" || part.type === "decimal") {
        return `<small>${part.value}</small>`;
      }
      return part.value;
    })
    .join("");
} */
//React
export function formatCurrency(amount, currency, locale) {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
  }).formatToParts(amount);
}
//React
//For whole number format only
export function formatWholeCurrency(amount, currency, locale) {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
    minimumFractionDigits: 0,
  }).format(amount);
}
/* export function updatePriceDisplay() {
  const language = localStorage.getItem("language") || "en";
  const rates = getExchangeRates();
  if (!rates) {
    console.warn(
      "fetch ExchangeRates returned null. Cannot update price display.",
    );
    return;
  }
  const currency = language === "ja" ? "JPY" : "USD";
  const locale = language === "ja" ? "ja-JP" : "en-US";

  document.querySelectorAll("[data-original-price]").forEach((elem) => {
    const originalPrice = Number(elem.dataset.originalPrice);
    const converted = convertCurrency(originalPrice, currency, rates);
    elem.innerHTML = formatCurrency(converted, currency, locale);
  });
} */
