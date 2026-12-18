import "./cartModal.css";
import { languages, translateColors } from "../../scripts/translation.js";
import { colorOptions } from "../../scripts/colors.js";
import { useMemo, useState, useEffect } from "react";
import CurrencyDisplay from "../../util/updateCurrecyDisplay.jsx";
function CartModal({
  selectedLanguage,
  activeModal,
  closeModalHandler,
  colorArr,
  cartOptModal,
  products,
  selectedColor,
  setSelectedColor,
  selectedImage,
  setSelectedImage,
}) {
  const noAvailableSize = useMemo(() => {
    const noSize = products.find(
      (item) =>
        Number(item.No) === Number(cartOptModal?.No) &&
        (String(item.category) === "bags" ||
          String(item.category) === "accessory"),
    );
    return noSize;
  }, [products, cartOptModal]);

  //select color
  const colorChangeHandler = (event) => {
    const newColor = event.target.value;
    setSelectedColor(newColor);
    const baseName = String(cartOptModal.articleImg ?? "").replace(
      /\.webp$/i,
      "",
    );
    const colorName = newColor.replace(/\s+/g, "_");
    setSelectedImage(
      `./images/shop/secondSection/articleOptions/${baseName}_${colorName}.webp`,
    );
  };
  //select size
  const [selectedSize, setSelectedSize] = useState("m");

  return (
    <>
      <aside className={`cart-modal ${activeModal ? "cartModal" : ""}`}>
        <div className="upper-cart-con">
          <span data-i18n="cartModalQuick"></span>
          <button
            type="button"
            className="close-cart-modal"
            onClick={closeModalHandler}
          >
            X
          </button>
        </div>
        <div className="middle-cart-con">
          <div className="product-summary">
            <div>
              <img
                className="cart-article-image"
                src={selectedImage}
                onLoad={() => console.log("Image loaded:", selectedImage)}
                onError={() => console.log("Image failed:", selectedImage)}
                alt=""
              />
              <div>
                <span className="product-title">
                  {selectedLanguage === "en"
                    ? cartOptModal?.article
                    : cartOptModal?.articleJA}
                </span>
                <span className="product-color">
                  {colorArr.includes("none")
                    ? "-"
                    : translateColors(selectedColor, selectedLanguage)}
                </span>
                <span className="product-size">
                  {noAvailableSize ? "-" : selectedSize}
                </span>
                <span className="product-price">
                  {
                    <CurrencyDisplay
                      amount={Math.round(cartOptModal?.price)}
                      language={selectedLanguage}
                      wholeNumber={false}
                    />
                  }
                </span>
                <span className="product-condition">
                  {selectedLanguage === "en"
                    ? cartOptModal?.condition
                    : cartOptModal?.conditionJA
                      ? selectedLanguage === "en"
                        ? cartOptModal?.condition
                        : cartOptModal?.conditionJA
                      : languages[selectedLanguage]?.inStock}
                </span>
              </div>
            </div>
            <button type="button" className="view-product-details">
              {languages[selectedLanguage]?.cartModalView}
            </button>
          </div>
          <div className="color-size-select">
            <p>{languages[selectedLanguage]?.cartModalColor}</p>
            <p className="color-note">
              {languages[selectedLanguage]?.cartModalColorText}
            </p>
            <div className="color-select">
              {colorArr.includes("none") && (
                <span className="no-color-opt">
                  {languages[selectedLanguage]?.onlyOneColorText}
                </span>
              )}
              {!colorArr.includes("none") && (
                <div className="color-option">
                  {Object.entries(colorOptions)
                    .filter(([color]) => colorArr.includes(color))
                    .map(([color, value]) => (
                      <label className="color-label" key={color}>
                        <input
                          type="radio"
                          name="color"
                          value={color}
                          aria-label={color}
                          checked={selectedColor === color}
                          onChange={colorChangeHandler}
                        ></input>

                        <span
                          className="checkmark"
                          style={{ backgroundColor: value }}
                        >
                          {" "}
                        </span>
                      </label>
                    ))}
                </div>
              )}
            </div>
            <p className="size-indicator">
              {languages[selectedLanguage]?.cartModalSize}
            </p>
            <fieldset
              className={`size-fieldset ${noAvailableSize ? "disabledSize" : ""}`}
            >
              <label>
                <input
                  type="radio"
                  name="size"
                  value="xs"
                  checked={selectedSize === "xs"}
                  onChange={(e) => setSelectedSize(e.target.value)}
                />
                <span className="size-check">XS</span>
              </label>
              <label>
                <input
                  type="radio"
                  name="size"
                  value="s"
                  checked={selectedSize === "s"}
                  onChange={(e) => setSelectedSize(e.target.value)}
                />
                <span className="size-check">S</span>
              </label>
              <label>
                <input
                  type="radio"
                  name="size"
                  value="m"
                  checked={selectedSize === "m"}
                  onChange={(e) => setSelectedSize(e.target.value)}
                />
                <span className="size-check">M</span>
              </label>
              <label>
                <input
                  type="radio"
                  name="size"
                  value="l"
                  checked={selectedSize === "l"}
                  onChange={(e) => setSelectedSize(e.target.value)}
                />
                <span className="size-check">L</span>
              </label>
              <label>
                <input
                  type="radio"
                  name="size"
                  value="xl"
                  checked={selectedSize === "xl"}
                  onChange={(e) => setSelectedSize(e.target.value)}
                />
                <span className="size-check">XL</span>
              </label>
              <label>
                <input
                  type="radio"
                  name="size"
                  value="2l"
                  checked={selectedSize === "2l"}
                  onChange={(e) => setSelectedSize(e.target.value)}
                />
                <span className="size-check">2L</span>
              </label>
              <label>
                <input
                  type="radio"
                  name="size"
                  value="3l"
                  checked={selectedSize === "3l"}
                  onChange={(e) => setSelectedSize(e.target.value)}
                />
                <span className="size-check">3L</span>
              </label>
              <label>
                <input
                  type="radio"
                  name="size"
                  value="4l"
                  checked={selectedSize === "4l"}
                  onChange={(e) => setSelectedSize(e.target.value)}
                />
                <span className="size-check">4L</span>
              </label>
            </fieldset>
          </div>
        </div>
        <div className="bottom-cart-con">
          <div>
            <button type="button" id="decrease-count">
              -
            </button>
            <span id="cart-count">1</span>
            <button type="button" id="increase-count">
              +
            </button>
          </div>
          <button type="button" className="add-item">
            {languages[selectedLanguage]?.cartModalAddToCart}
          </button>
        </div>
      </aside>
    </>
  );
}

export default CartModal;
