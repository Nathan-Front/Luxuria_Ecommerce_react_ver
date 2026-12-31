import React from "react";

function PaymentSuccessUI({ selectedLanguage, closeModalHandler }) {
  return (
    <div className="payment-success">
      <button
        type="button"
        className="close-success"
        onClick={closeModalHandler}
        aria-label="Close payment confirmation"
      >
        &times;
      </button>
      <span>✓</span>
      <h3>Payment Successful!</h3>
      <p>Thank you for your purchase.</p>
    </div>
  );
}

export default PaymentSuccessUI;
