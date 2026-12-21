import "./cartSecondSection.css";
import { languages, translateColors } from "../../scripts/translation.js";
import CurrencyDisplay from "../../util/updateCurrecyDisplay";
import { useState, useMemo } from "react";

function CartSecondSection({ selectedLanguage, products }) {
  //cart summary
  const [tempCart, setTempCart] = useState(() => {
    const tempCart = localStorage.getItem("luxuriaTemp");
    return tempCart ? JSON.parse(tempCart) : [];
  });

  const newCart = useMemo(() => {
    if (!products.length || !tempCart.length) return [];
    return tempCart
      .map((cartItem) => {
        const product = products.find(
          (item) => String(item.No) === String(cartItem.No),
        );
        if (!product) {
          console.log(`No product found for ID: ${cartItem.No}`);
          return null;
        }
        return {
          ...product,
          ...cartItem,
        };
      })
      .filter(Boolean); //removes falsy values keeps everything true/false only
  }, [products, tempCart]);

  return (
    <>
      <section className="cart-second-sec">
        <div className="summary-left-container">
          <p>{languages[selectedLanguage]?.yourItems}</p>
          <div className="cart-product-loading"></div>
          {newCart.length === 0 && (
            <p className="storage-zero">
              {languages[selectedLanguage]?.noItemOnCartText}
            </p>
          )}
          <ul className="cart-summary-list">
            {newCart.map((item, index) => (
              <li key={index}>
                <img
                  src={
                    item?.imageName !== "none"
                      ? item?.articleImg
                      : `./images/shop/secondSection/${item?.articleImg}.webp`
                  }
                  alt={item?.imageName}
                  className="summary-cart-article-image"
                />
                <div className="summary-article-details">
                  <p
                    className={
                      selectedLanguage === "en"
                        ? "summary-title"
                        : "summary-title-ja"
                    }
                  >
                    {selectedLanguage == "en" ? item?.article : item?.articleJA}
                  </p>
                  <p className="summary-color">
                    <span>{languages[selectedLanguage].summaryColor}</span>{" "}
                    <span>{translateColors(item.color, selectedLanguage)}</span>
                  </p>
                  <p className="summary-size">
                    <span>{languages[selectedLanguage]?.summarySize}</span>{" "}
                    <span>{item?.size}</span>
                  </p>
                  <p className="summary-condition">
                    <span>{languages[selectedLanguage]?.summaryCondition}</span>{" "}
                    <span>
                      {selectedLanguage === "en"
                        ? item?.condition
                        : item?.conditionJA}
                    </span>
                  </p>
                </div>
                <div className="summary-article-opt">
                  <p className="summary-price">
                    <span>
                      {
                        <CurrencyDisplay
                          amount={item.price}
                          language={selectedLanguage}
                          false
                        />
                      }
                    </span>
                  </p>
                  <div>
                    <button type="button" className="summary-decrease-count">
                      -
                    </button>
                    <span className="summary-cart-count">{item?.quantity}</span>
                    <button type="button" className="summary-increase-count">
                      +
                    </button>
                  </div>
                  <button type="button" className="delete-item">
                    <img
                      src="./images/cart/secondSection/delete.svg"
                      alt="delete-button"
                    />
                  </button>
                </div>
              </li>
            ))}
          </ul>
          <div className="summary-totals">
            <p>
              <span>{languages[selectedLanguage]?.summarySubTotal}</span>
              <span className="summary-subtotal">00</span>
            </p>

            <p>
              <span>{languages[selectedLanguage]?.summaryDeliveryFee}</span>
              <span className="summary-del-fee">00</span>
            </p>

            <p>
              <span>{languages[selectedLanguage]?.summaryEstimatedTax}</span>
              <span className="summary-tax">00</span>
            </p>

            <p>
              <span>{languages[selectedLanguage]?.summaryTotal}</span>
              <span className="summary-total">00</span>
            </p>
          </div>
        </div>
        <div className="summary-right-container">
          <div>
            <p>{languages[selectedLanguage]?.summaryOrderDetails}</p>
            <div>
              <img
                src="./images/cart/secondSection/secure.svg"
                alt="lock-icon"
              />
              <p>{languages[selectedLanguage]?.summarySecureText}</p>
            </div>
          </div>
          <div>
            <p>{languages[selectedLanguage]?.summaryPayment}</p>
            <div>
              <img
                src="./images/cart/secondSection/delivery-fast.svg"
                alt="shipping-icon"
              />
              <p>{languages[selectedLanguage]?.summaryFreeShippingText}</p>
            </div>
            <div>
              <img
                src="./images/cart/secondSection/secure-shield.svg"
                alt="shield-icon"
              />
              <p>{languages[selectedLanguage]?.summarySecurePayment}</p>
            </div>
            <div>
              <img
                src="./images/cart/secondSection/return-box-shipping.svg"
                alt="return-icon"
              />
              <p>{languages[selectedLanguage]?.summaryReturn}</p>
            </div>
          </div>
          <div>
            <p>{languages[selectedLanguage]?.summaryNeedHelp}</p>
            <span>{languages[selectedLanguage]?.summaryOurTeam}</span>
            <div>
              <img
                src="./images/cart/secondSection/email.svg"
                alt="email-icon"
              />
              <a href="#" className="mail-to">
                support@luxuria.com
              </a>
            </div>
          </div>
          <div>
            <a href="checkout.html" className="to-checkout">
              <span>{languages[selectedLanguage]?.summaryProceed}</span>
              <span> →</span>
            </a>
          </div>
          <div>
            <a href="shop.html" className="continue-shopping">
              ← <span>{languages[selectedLanguage]?.summaryContinueShop}</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

export default CartSecondSection;
