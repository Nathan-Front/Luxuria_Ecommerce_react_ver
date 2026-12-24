import {
  formatCurrency,
  convertCurrency,
  getExchangeRates,
  initializeCurrency,
} from "../scripts/convertCurrency.js";
import { useState, useEffect } from "react";

function CurrencyDisplay({ amount, language, wholeNumber = false }) {
  const [exchangeRates, setExchangeRates] = useState(() => getExchangeRates());
  useEffect(() => {
    let active = true;
    const loadRates = async () => {
      const rates = await initializeCurrency();
      if (active) {
        setExchangeRates(rates);
      }
    };
    loadRates();
    return () => {
      active = false;
    };
  }, []);

  if (!exchangeRates) return <span>...</span>;
  const currency = language === "ja" ? "JPY" : "USD";
  const locale = language === "ja" ? "ja-JP" : "en-US";
  const converted = convertCurrency(Number(amount), currency, exchangeRates);
  const finalAmount = wholeNumber ? Math.round(converted) : converted;
  const parts = formatCurrency(finalAmount, currency, locale);

  return (
    <>
      {parts.map((part, index) => {
        if (part.type === "fraction" || part.type === "decimal") {
          if (wholeNumber) return null;
          return <small key={index}>{part.value}</small>;
        }

        return <span key={index}>{part.value}</span>;
      })}
    </>
  );
}
export default CurrencyDisplay;
