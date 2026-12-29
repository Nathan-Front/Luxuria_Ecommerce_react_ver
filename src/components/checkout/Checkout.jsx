import CheckoutFirstSection from "./CheckoutFirstSection";

function Checkout({
  selectedLanguage,
  newCart,
  renderCosts,
  settings,
  products,
}) {
  return (
    <>
      <CheckoutFirstSection
        selectedLanguage={selectedLanguage}
        newCart={newCart}
        renderCosts={renderCosts}
        settings={settings}
        products={products}
      />
    </>
  );
}

export default Checkout;
