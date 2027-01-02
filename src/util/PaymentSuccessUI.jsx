import { languages } from "../scripts/translation.js";

function PaymentSuccessUI({
  activeModal,
  selectedLanguage,
  closeModalHandler,
}) {
  return (
    <div
      className={`${selectedLanguage === "en" ? "payment-success" : "payment-success-ja"} ${
        activeModal ? "successModalActive" : ""
      }`}
    >
      <button
        type="button"
        className="close-success"
        onClick={closeModalHandler}
        aria-label="Close payment confirmation"
      >
        &times;
      </button>
      <span>✓</span>
      <h3>{languages[selectedLanguage]?.successfulPayment}</h3>
      <p>{languages[selectedLanguage]?.successfulPaymentText}</p>
    </div>
  );
}

export default PaymentSuccessUI;
