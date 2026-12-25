import { languages } from "../scripts/translation.js";
import CurrencyDisplay from "./updateCurrecyDisplay.jsx";
function SummaryTotals({
  selectedLanguage,
  subTotal,
  delFee,
  taxFee,
  grandTotal,
}) {
  return (
    <>
      <p>
        <span>{languages[selectedLanguage]?.summarySubTotal}</span>
        <span className="summary-subtotal">
          <CurrencyDisplay
            amount={subTotal}
            language={selectedLanguage}
            wholeNumber={false}
          />
        </span>
      </p>

      <p>
        <span>{languages[selectedLanguage]?.summaryDeliveryFee}:</span>
        <span className="summary-del-fee">
          <CurrencyDisplay
            amount={delFee}
            language={selectedLanguage}
            wholeNumber={true}
          />
        </span>
      </p>

      <p>
        <span>{languages[selectedLanguage]?.summaryEstimatedTax}:</span>
        <span className="summary-tax">
          <CurrencyDisplay
            amount={taxFee}
            language={selectedLanguage}
            wholeNumber={false}
          />
        </span>
      </p>

      <p>
        <span>{languages[selectedLanguage]?.summaryTotal}</span>
        <span className="summary-total">
          <CurrencyDisplay
            amount={grandTotal}
            language={selectedLanguage}
            wholeNumber={false}
          />
        </span>
      </p>
    </>
  );
}

export default SummaryTotals;
