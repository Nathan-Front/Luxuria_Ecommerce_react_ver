import CheckoutFirstSection from "./CheckoutFirstSection";

function Checkout({
  selectedLanguage,
  newCart,
  renderCosts,
  settings,
  products,
  tempStorage,
  setActiveModal,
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
        setActiveModal={setActiveModal}
      />
    </>
  );
}

export default Checkout;
