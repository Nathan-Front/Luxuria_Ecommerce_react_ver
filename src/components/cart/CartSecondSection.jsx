import "./cartSecondSection.css";
import { languages, translateColors } from "../../scripts/translation.js";
import CurrencyDisplay from "../../util/updateCurrecyDisplay";
import { useMemo } from "react";
import { Link } from "react-router-dom";

function CartSecondSection({
  selectedLanguage,
  products,
  settings,
  loggedIn,
  syncUserCart,
  tempStorage,
  setTempStorage,
}) {
  //cart summary
  const newCart = useMemo(() => {
    if (!products.length || !tempStorage.length) return [];
    return tempStorage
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
  }, [products, tempStorage]);

  //increase and decrease quantity handler
  const increaseHandler = async (productNo, color, size) => {
    try {
      const updatedCart = [...tempStorage];
      const index = updatedCart.findIndex(
        (item) =>
          String(item.No) === String(productNo) &&
          item.color === color &&
          item.size === size,
      );
      if (index !== -1) {
        updatedCart[index].quantity = Number(updatedCart[index].quantity) + 1;
      }
      setTempStorage(updatedCart);
      //Sync the updated cart with GoogleSheets
      await syncUserCart(loggedIn.userID, updatedCart, false);
    } catch (error) {
      console.log(error);
    }
  };
  const decreaseHandler = async (productNo, color, size) => {
    try {
      const updatedCart = [...tempStorage];
      const index = updatedCart.findIndex(
        (item) =>
          String(item.No) === String(productNo) &&
          item.color === color &&
          item.size === size,
      );
      if (index === -1 || Number(updatedCart[index].quantity) <= 1) {
        return;
      }
      updatedCart[index].quantity -= 1;
      setTempStorage(updatedCart);
      //Sync the updated cart with GoogleSheets
      await syncUserCart(loggedIn.userID, updatedCart, false);
    } catch (error) {
      console.log(error);
    }
  };

  //delete item
  const deleteFromCartHandler = async (productNo, color, size) => {
    try {
      const newCart = tempStorage.filter(
        (item) =>
          !(
            String(item.No) === String(productNo) &&
            String(item.color) === String(color) &&
            String(item.size) === String(size)
          ),
      );
      setTempStorage(newCart);
      await syncUserCart(loggedIn.userID, newCart, true);
      alert(languages[selectedLanguage]?.itemDeletedText);
    } catch (error) {
      console.log("Failed to delete", error);
    }
  };

  //cart summary calculations
  const renderCosts = useMemo(() => {
    const subtotal = tempStorage.reduce((total, storeItem) => {
      const foundItem = products.find(
        (item) => String(item.No) === String(storeItem.No),
      );
      if (!foundItem) return total;
      return total + Number(foundItem.price) * Number(storeItem.quantity);
    }, 0);
    const displayDelFee =
      subtotal === 0
        ? 0
        : subtotal > Number(settings[0]?.difference)
          ? 0
          : Number(settings[0]?.shippingFee);
    const displayTax = subtotal * Number(settings[0]?.taxFee || 0);
    const displayTotal = subtotal + displayTax + displayDelFee;
    return {
      subtotal,
      displayDelFee,
      displayTax,
      displayTotal,
    };
  }, [products, settings, tempStorage]);
  return (
    <>
      <section className="cart-second-sec">
        <div className="summary-left-container">
          <p className="summary-title-p">
            {languages[selectedLanguage]?.yourItems}
          </p>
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
                    <button
                      type="button"
                      className="summary-decrease-count"
                      onClick={() =>
                        decreaseHandler(item.No, item.color, item.size)
                      }
                    >
                      -
                    </button>
                    <span className="summary-cart-count">{item?.quantity}</span>
                    <button
                      type="button"
                      className="summary-increase-count"
                      onClick={() =>
                        increaseHandler(item.No, item.color, item.size)
                      }
                    >
                      +
                    </button>
                  </div>
                  <button
                    type="button"
                    className="delete-item"
                    onClick={() =>
                      deleteFromCartHandler(item.No, item.color, item.size)
                    }
                  >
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
              <span className="summary-subtotal">
                <CurrencyDisplay
                  amount={renderCosts.subtotal}
                  language={selectedLanguage}
                  wholeNumber={false}
                />
              </span>
            </p>

            <p>
              <span>{languages[selectedLanguage]?.summaryDeliveryFee}:</span>
              <span className="summary-del-fee">
                <CurrencyDisplay
                  amount={renderCosts.displayDelFee}
                  language={selectedLanguage}
                  wholeNumber={true}
                />
              </span>
            </p>

            <p>
              <span>{languages[selectedLanguage]?.summaryEstimatedTax}:</span>
              <span className="summary-tax">
                <CurrencyDisplay
                  amount={renderCosts.displayTax}
                  language={selectedLanguage}
                  wholeNumber={false}
                />
              </span>
            </p>

            <p>
              <span>{languages[selectedLanguage]?.summaryTotal}</span>
              <span className="summary-total">
                <CurrencyDisplay
                  amount={renderCosts.displayTotal}
                  language={selectedLanguage}
                  wholeNumber={true}
                />
              </span>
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
            <Link
              to="checkout.html"
              className={`to-checkout ${newCart.length !== 0 ? "enableCheckout" : ""}`}
            >
              <span>{languages[selectedLanguage]?.summaryProceed}</span>
              <span> →</span>
            </Link>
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
