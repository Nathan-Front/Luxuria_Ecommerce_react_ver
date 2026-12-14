import "./indexThirdSection.css";
import { Link } from "react-router-dom";
import { languages } from "../../scripts/translation.js";
import Loaders from "../../util/loaders.jsx";
import LoadersError from "../../util/loadersError.jsx";
import CurrencyDisplay from "../../util/updateCurrecyDisplay.jsx";
function IndexThirdSection({
  selectedLanguage,
  newArrivals,
  loader,
  loaderError,
  likedProducts,
  addToLikedHandler,
  likedLoading,
}) {
  return (
    <>
      <section className="index-third-sect">
        <h3>{languages[selectedLanguage]?.newArrivals}</h3>
        <Link to="./shop.html">{languages[selectedLanguage]?.viewAll}</Link>
        {loader && <Loaders />}
        {loaderError && <LoadersError selectedLanguage={selectedLanguage} />}
        <ul className="new-product-list">
          {newArrivals.length > 0 &&
            newArrivals.map((item) => (
              <li
                key={item.No}
                className={`${likedLoading === "all" || likedLoading === String(item.No) ? "loading" : ""}`}
              >
                <div className="heart-cont">
                  <img
                    src={
                      likedProducts?.includes(String(item.No))
                        ? "./images/index/thirdSection/heart-alt-svgrepo-com.svg"
                        : "./images/nav/heart-svgrepo-com.svg"
                    }
                    alt="heart-icon"
                    className="liked-product"
                    onClick={() => addToLikedHandler(item.No)}
                  />
                </div>
                <div className="product-image-cont">
                  <img
                    src={`./images/shop/secondSection/${item.articleImg}.webp`}
                    alt={item.articleAlt}
                    loading="lazy"
                  />
                </div>

                <span
                  className={
                    selectedLanguage === "en"
                      ? "product-title"
                      : "product-title-jp"
                  }
                >
                  {selectedLanguage === "en" ? item.article : item.articleJA}
                </span>
                <p
                  className="product-price"
                  data-original-price={`${item.price}`}
                >
                  <CurrencyDisplay
                    amount={item.price}
                    language={selectedLanguage}
                  />
                </p>
              </li>
            ))}
        </ul>
      </section>
    </>
  );
}

export default IndexThirdSection;
