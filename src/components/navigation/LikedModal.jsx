import "./likedList.css";
import { languages } from "../../scripts/translation";

function LikedModal({
  selectedLanguage,
  activeModal,
  closeModalHandler,
  fetchLike,
  products,
}) {
  const likedItems = products.filter((product) =>
    fetchLike.includes(String(product.No)),
  );
  console.log(likedItems);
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
                <span class="liked-product-title">
                  {selectedLanguage === "en" ? item.article : item.articleJA}
                </span>{" "}
                {/*<p class="liked-product-price">{selectedLanguage === "en" ? formatPrice(product.price) : formatCurrency(displayPrice, displayCurrency, displayLocale)}</p> */}
                <div>
                  <button class="liked-add-button">
                    <img
                      src="./images/shop/secondSection/cart-bag.svg"
                      alt="cart"
                    />
                    <span class="tooltip">
                      {languages[selectedLanguage]?.likedAddToCart}
                    </span>
                  </button>
                  <button class="liked-remove-button">
                    <img
                      src="./images/cart/secondSection/delete.svg"
                      alt="delete-button"
                    />
                    <span class="tooltip">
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
