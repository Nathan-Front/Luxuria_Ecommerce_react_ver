import {
  formatCurrency,
  convertCurrency,
  getExchangeRates,
} from "../scripts/convertCurrency.js";

function CurrencyDisplay({ amount, language, wholeNumber = false }) {
  const rates = getExchangeRates();
  if (!rates) return null;
  const currency = language === "ja" ? "JPY" : "USD";
  const locale = language === "ja" ? "ja-JP" : "en-US";
  const converted = convertCurrency(Number(amount), currency, rates);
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
