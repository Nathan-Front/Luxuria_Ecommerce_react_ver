import CheckoutFirstSection from "./CheckoutFirstSection";

function Checkout({
  selectedLanguage,
  newCart,
  renderCosts,
  settings,
  products,
  tempStorage = { tempStorage },
}) {
  return (
    <>
      <CheckoutFirstSection
        selectedLanguage={selectedLanguage}
        newCart={newCart}
        renderCosts={renderCosts}
        settings={settings}
        products={products}
        tempStorage={tempStorage}
      />
    </>
  );
}

export default Checkout;
