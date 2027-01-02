import "./checkoutFirstSection.css";
import { languages } from "../../scripts/translation.js";
import CurrencyDisplay from "../../util/updateCurrecyDisplay.jsx";
import { translateColors } from "../../scripts/translation.js";
import { useMemo, useState, useEffect, useRef } from "react";
import SummaryTotals from "../../util/summaryTotals.jsx";
import PaypalButton from "../../util/PaypalButton.jsx";

function CheckoutFirstSection({
  selectedLanguage,
  newCart,
  renderCosts,
  settings,
  products,
  tempStorage,
  setActiveModal,
}) {
  const isFree = useMemo(() => {
    const difference =
      Number(settings[0]?.difference) - Number(renderCosts?.subtotal);
    return Math.max(0, difference);
  }, [settings, renderCosts.subtotal]);

  //diable form if cart not yet rendered
  const isCartReady = products.length > 0 && newCart.length > 0;

  //get paymenth method
  const [isPaypal, setPaypal] = useState("");
  const [isSetPayment, setPayment] = useState(false);
  const selectPaymentMethod = (payment) => {
    if (payment === "paypal") {
      setPayment(payment);
      setPaypal("paypal");
    } else {
      setPayment(payment);
      setPaypal("COD");
    }
  };
  //get customer info
  const initialForm = {
    name: "",
    email: "",
    phone: "",
    address: "",
  };
  const [isInput, setIsInput] = useState(initialForm);
  const inputHandler = (e) => {
    const { name, value } = e.target;
    setIsInput((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  //check if all inputs are filled
  const filled = useMemo(() => {
    const allFilled = Object.values(isInput).every(
      (value) => value.trim() !== "",
    );
    return allFilled;
  }, [isInput]);

  //create a ref to store live form and payment data
  const formDataRef = useRef({
    customer: isInput,
    paymentMethod: isSetPayment,
  });

  //update ref whenever state changes
  const formRef = useRef(null);
  useEffect(() => {
    formDataRef.current = {
      customer: isInput,
      paymentMethod: isSetPayment,
    };
  }, [isInput, isSetPayment]);

  //summarize user cart
  const cartData = tempStorage.map((storageItem) => {
    const product = products.find(
      (item) => String(item.No) === String(storageItem.No),
    );
    return { ...storageItem, product };
  });

  //create cart summary for paypal button
  const cart = cartData.map((item) => ({
    id: item.No,
    article: item.product?.article,
    color: item.color,
    size: item.size ? item.size : "N/A",
    articlePrice: Number(item.product?.price),
    quantity: Number(item.quantity),
    priceTotal: Number(item.product?.price) * Number(item.quantity),
  }));

  //store user, cart, and payment data to be passed to paypal button
  const dataParams = {
    cart: cart,
    customer: isInput,
    paymentMethod: isPaypal,
  };

  //COD payment handler
  const SERVER_URL = import.meta.env.VITE_SERVER_URL;
  const [codLoading, setCodLoading] = useState(false);
  const createCODOrder = async () => {
    try {
      setCodLoading(true);
      const orderDetails = dataParams;
      const response = await fetch(`${SERVER_URL}/api/orders/cod`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(orderDetails),
      });
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(
          errorData.error || languages[selectedLanguage]?.codFail,
        );
      }
      //receive the passed data from server.js
      const result = await response.json();
      if (result.success) {
        setActiveModal("payment-success");
      }
      setCodLoading(false);
      return result;
    } catch (error) {
      console.error("Failed to place COD order:", error);
      setCodLoading(false);
      throw error; //Throw back the error to be handled in the calling function
    }
  };
  return (
    <>
      <section className="checkout-first-sec">
        <aside className="order-summary">
          <h2 id="order-summary-title">
            {languages[selectedLanguage]?.checkoutOrderSummary}
          </h2>
          <span className="checkout-quantity"></span>
          <div className="checkout-product-list-loader"></div>
          <ul className="cart-items">
            {newCart.map((item, index) => (
              <li key={index}>
                <img
                  src={
                    item.articleImg
                      ? item.articleImg
                      : `./images/shop/secondSection/${item?.articleImg}.webp`
                  }
                  alt={item.articleName}
                  className="checkout-image"
                />
                <div>
                  <div className="checkout-product-price">
                    <p className="checkout-product">
                      {selectedLanguage === "en"
                        ? item.article
                        : item.articleJA}
                    </p>
                    <p className="checkout-price">
                      {
                        <CurrencyDisplay
                          amount={Number(item.price) * Number(item.quantity)}
                          language={selectedLanguage}
                          false
                        />
                      }
                    </p>
                  </div>
                  <p className="checkout-color">
                    {translateColors(item.color, selectedLanguage)}
                  </p>
                  <div className="checkout-size-count">
                    <span className="checkout-size">{item.size}</span> x
                    <span className="checkout-count">{item.quantity}</span>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <div className="checkout-totals">
            <SummaryTotals
              selectedLanguage={selectedLanguage}
              subTotal={renderCosts.subtotal}
              delFee={renderCosts.displayDelFee}
              taxFee={renderCosts.displayTax}
              grandTotal={renderCosts.displayTotal}
            />
          </div>
          <div className="free-shipping-cont summary-footer">
            <img
              src="./images/cart/secondSection/delivery-fast.svg"
              alt="shipping-icon"
            />
            <div>
              <p className="freeShip">
                {selectedLanguage === "en" ? (
                  <>
                    {languages[selectedLanguage].checkoutFreeShip1} {""}
                    <CurrencyDisplay
                      amount={Number(settings[0]?.difference)}
                      language={selectedLanguage}
                      wholeNumber={false}
                    />
                  </>
                ) : (
                  <>
                    <CurrencyDisplay
                      amount={Number(settings[0]?.difference)}
                      language={selectedLanguage}
                      wholeNumber={false}
                    />
                    {""} {languages[selectedLanguage]?.checkoutFreeShip1}
                  </>
                )}
              </p>
              <p className="difference">
                {languages[selectedLanguage]?.checkoutCheckFree1} {""}
                <CurrencyDisplay
                  amount={Number(isFree)}
                  language={selectedLanguage}
                  wholeNumber={false}
                />{" "}
                {""}
                {languages[selectedLanguage]?.checkoutCheckFree2}
              </p>
            </div>
          </div>
          <div className="summary-footer">
            <img
              src="./images/cart/secondSection/secure-shield.svg"
              alt="shield-icon"
            />
            <div>
              <p>{languages[selectedLanguage]?.checkoutSecure}</p>
              <p>{languages[selectedLanguage]?.checkoutSecureText}</p>
            </div>
          </div>
          <div className="summary-footer">
            <img
              src="./images/cart/secondSection/delivery-fast.svg"
              alt="shipping-icon"
            />
            <div>
              <p>{languages[selectedLanguage]?.checkoutFast}</p>
              <p>{languages[selectedLanguage]?.checkoutFastText}</p>
            </div>
          </div>
          <div className="summary-footer">
            <img
              src="./images/cart/secondSection/email.svg"
              alt="shipping-icon"
            />
            <div>
              <p>{languages[selectedLanguage]?.checkoutSupport}</p>
              <p>{languages[selectedLanguage]?.checkoutSupportText}</p>
            </div>
          </div>
        </aside>

        <div
          className={`checkout-right-con ${isCartReady ? "" : "disableForm"}`}
        >
          <h3>{languages[selectedLanguage]?.checkoutTitle}</h3>
          <p>{languages[selectedLanguage]?.checkoutTitleText}</p>
          <form>
            <div className="user-details-con">
              <div className="form-header">
                <div>
                  <img
                    src="./images/checkout/location-pin.svg"
                    alt="location-icon"
                  />
                  <h4>{languages[selectedLanguage]?.checkoutAddress}</h4>
                </div>
                <p>{languages[selectedLanguage]?.checkoutAddressInfo}</p>
              </div>
              <div className="user-input-con">
                <div className="name-email">
                  <div>
                    <label>{languages[selectedLanguage]?.checkoutName}</label>
                    <input
                      type="text"
                      id="full-name"
                      className="paypal-init"
                      name="name"
                      value={isInput.name}
                      onChange={inputHandler}
                      required
                    />
                  </div>
                  <div>
                    <label>{languages[selectedLanguage]?.checkoutEmail}</label>
                    <input
                      type="email"
                      id="email"
                      className="paypal-init"
                      name="email"
                      value={isInput.email}
                      onChange={inputHandler}
                      required
                    />
                  </div>
                </div>
                <div className="contact-address">
                  <div>
                    <label>
                      {languages[selectedLanguage]?.checkoutContact}
                    </label>
                    <input
                      type="text"
                      id="contact-number"
                      className="paypal-init"
                      name="phone"
                      value={isInput.phone}
                      onChange={inputHandler}
                      required
                    />
                  </div>
                  <div>
                    <label>{languages[selectedLanguage]?.checkoutShip}</label>
                    <input
                      type="text"
                      id="shipping-address"
                      className="paypal-init"
                      name="address"
                      value={isInput.address}
                      onChange={inputHandler}
                      required
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className={`user-payment-con ${!filled ? "disableForm" : ""}`}>
              <div className="form-header">
                <div>
                  <img src="./images/checkout/card.svg" alt="card-icon" />
                  <h4>{languages[selectedLanguage]?.checkoutPayment}</h4>
                </div>
                <p>{languages[selectedLanguage]?.checkoutPaymentText}</p>
              </div>
              <div id="payment-message" className="payment-message"></div>
              <div className="paypal-selection">
                <label className="payment-option">
                  <input
                    type="radio"
                    name="paymentMethod"
                    id="paypal"
                    value="paypal"
                    onChange={() => selectPaymentMethod(filled ? "paypal" : "")}
                  />
                  <span>{languages[selectedLanguage]?.checkoutCredit}</span>
                  <div className="payment-card-con">
                    <img src="./images/checkout/paypal.svg" alt="paypal" />
                    <img src="./images/checkout/visa.svg" alt="visa" />
                    <img
                      src="./images/checkout/mastercard.svg"
                      alt="mastercard"
                    />
                  </div>
                </label>
                <div
                  className={
                    filled && isSetPayment === "paypal"
                      ? "paypal-btn-con showPaypalBtn"
                      : "paypal-btn-con"
                  }
                >
                  <PaypalButton
                    selectedLanguage={selectedLanguage}
                    formDataRef={formDataRef}
                    dataParams={dataParams}
                    setActiveModal={setActiveModal}
                  />
                  <p id="result-message"></p>
                </div>
              </div>
              <div className="cod-selection">
                <label className="payment-option">
                  <input
                    type="radio"
                    name="paymentMethod"
                    id="cashOnDelivery"
                    value="cash-on-delivery"
                    onChange={() => selectPaymentMethod(filled ? "COD" : "")}
                  />
                  <span>{languages[selectedLanguage]?.checkoutCOD}</span>
                  <div className="payment-card-con">
                    <img src="./images/checkout/money-cash.svg" alt="cash" />
                  </div>
                </label>
                <div
                  className={
                    filled && isSetPayment === "COD"
                      ? "cod-btn-con showCodBtn"
                      : "cod-btn-con"
                  }
                >
                  <button
                    id="place-order-btn"
                    className="cod-btn"
                    type="button"
                    onClick={createCODOrder}
                  >
                    {codLoading ? (
                      <>
                        <span className="btn-spinner"></span>
                        Processing...
                      </>
                    ) : (
                      languages[selectedLanguage]?.checkoutPlaceOrder
                    )}
                  </button>
                </div>
              </div>
            </div>
          </form>
        </div>
      </section>
    </>
  );
}

export default CheckoutFirstSection;
