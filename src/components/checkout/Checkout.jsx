import CheckoutFirstSection from "./CheckoutFirstSection";

function Checkout({ selectedLanguage, newCart, renderCosts, settings }) {
  return (
    <>
      <CheckoutFirstSection
        selectedLanguage={selectedLanguage}
        newCart={newCart}
        renderCosts={renderCosts}
        settings={settings}
      />
    </>
  );
}

export default Checkout;
