import CheckoutFirstSection from "./CheckoutFirstSection";

function Checkout({ selectedLanguage, newCart }) {
  return (
    <>
      <CheckoutFirstSection
        selectedLanguage={selectedLanguage}
        newCart={newCart}
      />
    </>
  );
}

export default Checkout;
