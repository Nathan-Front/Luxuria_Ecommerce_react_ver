import "./likedList.css";
import { languages } from "../../scripts/translation";

function LikedModal({
  selectedLanguage,
  activeModal,
  closeModalHandler,
  likedProducts,
  products,
}) {
  const likedItems = products.filter((product) =>
    likedProducts.includes(String(product.No)),
  );
  /* const likedItems = products.filter((product) =>
    (Array.isArray(fetchLike) ? fetchLike : []).includes(String(product.No)),
  ); */
  return (
    <>
      <aside className={`liked-modal${activeModal ? " openLikedModal" : ""}`}>
        <div>
          <h2>{languages[selectedLanguage]?.likeModal}</h2>
          <button
            type="button"
            className="close-liked-modal-btn"
            onClick={closeModalHandler}
          >
            <img
              src="./images/nav/close-button-svgrepo-com.svg"
              alt="close-button"
            />
          </button>
        </div>
        <ul className="list-liked-items">
          {likedItems &&
            likedItems.map((item, index) => (
              <li key={index} className="like-item-details">
                <img
                  src={`./images/shop/secondSection/${item.articleImg}.webp`}
                  alt={item.articleAlt}
                  loading="lazy"
                />
                <span className="liked-product-title">
                  {selectedLanguage === "en" ? item.article : item.articleJA}
                </span>{" "}
                {/*<p className="liked-product-price">{selectedLanguage === "en" ? formatPrice(product.price) : formatCurrency(displayPrice, displayCurrency, displayLocale)}</p> */}
                <div>
                  <button className="liked-add-button">
                    <img
                      src="./images/shop/secondSection/cart-bag.svg"
                      alt="cart"
                    />
                    <span className="tooltip">
                      {languages[selectedLanguage]?.likedAddToCart}
                    </span>
                  </button>
                  <button className="liked-remove-button">
                    <img
                      src="./images/cart/secondSection/delete.svg"
                      alt="delete-button"
                    />
                    <span className="tooltip">
                      {languages[selectedLanguage]?.likedDeleteBtn}
                    </span>
                  </button>
                </div>
              </li>
            ))}
        </ul>
      </aside>
    </>
  );
}

export default LikedModal;
