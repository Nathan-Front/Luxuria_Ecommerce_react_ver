import "./likedList.css";
import { languages } from "../../scripts/translation";
import CurrencyDisplay from "../../util/updateCurrecyDisplay";
import { useNavigate } from "react-router-dom";
function LikedModal({
  selectedLanguage,
  activeModal,
  closeModalHandler,
  likedProducts,
  products,
  deleteLikedItemHandler,
  likedLoading,
}) {
  let likedItems = products.filter((product) =>
    likedProducts.includes(String(product.No)),
  );
  //redirect to shop cart modal
  const navigate = useNavigate();
  const addToCarLikedItemHandler = async (productId) => {
    await deleteLikedItemHandler(productId, true);
    navigate(`/Shop?addProduct=${productId}`);
  };
  return (
    <>
      <aside className={`liked-modal${activeModal ? " openLikedModal" : ""}`}>
        <div>
          <h2>
            {likedItems.length !== 0
              ? languages[selectedLanguage]?.likeModal
              : languages[selectedLanguage]?.noLikedItem}
          </h2>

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
            likedItems.map((item) => (
              <li
                key={item.No}
                className={`like-item-details${
                  likedLoading === String(item.No) ? " loading" : ""
                }`}
              >
                <img
                  src={`./images/shop/secondSection/${item.articleImg}.webp`}
                  alt={item.articleAlt}
                  loading="lazy"
                />
                <span
                  className={
                    selectedLanguage === "en"
                      ? "liked-product-title"
                      : "liked-product-title-ja"
                  }
                >
                  {selectedLanguage === "en" ? item.article : item.articleJA}
                </span>{" "}
                <p className="liked-product-price">
                  <CurrencyDisplay
                    amount={item.price}
                    language={selectedLanguage}
                  />
                </p>
                <div>
                  <button
                    className="liked-add-button"
                    onClick={() => addToCarLikedItemHandler(item.No)}
                  >
                    <img
                      src="./images/shop/secondSection/cart-bag.svg"
                      alt="cart"
                    />
                    <span className="tooltip">
                      {languages[selectedLanguage]?.likedAddToCart}
                    </span>
                  </button>
                  <button
                    className="liked-remove-button"
                    onClick={() => deleteLikedItemHandler(item.No, false)}
                  >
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
