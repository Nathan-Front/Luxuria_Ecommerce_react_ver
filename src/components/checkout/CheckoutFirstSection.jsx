import "./checkoutFirstSection.css";
import { languages } from "../../scripts/translation.js";
import CurrencyDisplay from "../../util/updateCurrecyDisplay.jsx";
import { translateColors } from "../../scripts/translation.js";
import { useMemo } from "react";

function CheckoutFirstSection({
  selectedLanguage,
  newCart,
  renderCosts,
  settings,
}) {
  const isFree = useMemo(() => {
    console.log(settings[0].difference);
    console.log(renderCosts.subtotal);
    const difference =
      Number(settings[0].difference) - Number(renderCosts.subtotal);
    return Math.max(0, difference);
  }, [settings, renderCosts.subtotal]);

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
            <p>
              <span>{languages[selectedLanguage]?.checkoutSubTotal}</span>
              <span className="checkout-subtotal">
                <CurrencyDisplay
                  amount={renderCosts.subtotal}
                  language={selectedLanguage}
                  wholeNumber={false}
                />
              </span>
            </p>
            <p>
              <span>{languages[selectedLanguage]?.checkoutDelFee}</span>
              <span className="checkout-del-fee">
                <CurrencyDisplay
                  amount={renderCosts.displayDelFee}
                  language={selectedLanguage}
                  wholeNumber={true}
                />
              </span>
            </p>
            <p>
              <span>{languages[selectedLanguage]?.checkoutTax}</span>
              <span className="checkout-tax">
                <CurrencyDisplay
                  amount={renderCosts.displayTax}
                  language={selectedLanguage}
                  wholeNumber={false}
                />
              </span>
            </p>
            <p>
              <span>{languages[selectedLanguage]?.checkoutGrand}</span>
              <span className="checkout-total">
                <CurrencyDisplay
                  amount={renderCosts.displayTotal}
                  language={selectedLanguage}
                  wholeNumber={false}
                />
              </span>
            </p>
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
                    {""} {languages.ja.checkoutFreeShip1}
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

        <div className="checkout-right-con">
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
                      required
                    />
                  </div>
                  <div>
                    <label>{languages[selectedLanguage]?.checkoutEmail}</label>
                    <input
                      type="email"
                      id="email"
                      className="paypal-init"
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
                      required
                    />
                  </div>
                  <div>
                    <label>{languages[selectedLanguage?.checkoutShip]}</label>
                    <input
                      type="text"
                      id="shipping-address"
                      className="paypal-init"
                      required
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="user-payment-con">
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
                <div className="paypal-btn-con">
                  <div id="paypal-button-container"></div>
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
                  />
                  <span>{languages[selectedLanguage]?.checkoutCOD}</span>
                  <div className="payment-card-con">
                    <img src="./images/checkout/money-cash.svg" alt="cash" />
                  </div>
                </label>
                <div className="cod-btn-con">
                  <button id="place-order-btn" type="button">
                    {languages[selectedLanguage]?.checkoutPlaceOrder}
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
