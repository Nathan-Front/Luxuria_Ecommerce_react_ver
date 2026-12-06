import "./indexThirdSection.css";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { fetchProductData } from "../../scripts/fetchProducts.js";
import {
  formatCurrency,
  convertCurrency,
  initializeCurrency,
} from "../../scripts/convertCurrency.js";
import { languages } from "../../scripts/translation.js";
import Loaders from "../../util/loaders.jsx";
import LoadersError from "../../util/loadersError.jsx";
function IndexThirdSection({ selectedLanguage }) {
  const [newArrivals, setNewArrivals] = useState([]);
  const [loader, setLoader] = useState(true);
  const [loaderError, setLoaderError] = useState(false);
  useEffect(() => {
    async function fetchNewArrivals() {
      try {
        setLoader(true);
        const fetchDataArr = await fetchProductData({
          sheetName: "shop-articles",
          dataKey: "products",
          container: "",
        });
        const newProducts = fetchDataArr
          .filter((item) => item.condition === "new")
          .reverse();
        setNewArrivals(newProducts);
      } catch (error) {
        console.log("Error fetching new arrivals:", error);
        setLoaderError(true);
      } finally {
        setLoader(false);
      }
    }
    fetchNewArrivals();
  }, []);
  const [checkRates, setCheckRates] = useState(null);

  const currency = selectedLanguage === "ja" ? "JPY" : "USD";
  const locale = selectedLanguage === "ja" ? "ja-JP" : "en-US";

  useEffect(() => {
    async function fetchRates() {
      try {
        const rates = await initializeCurrency();

        if (rates) {
          setCheckRates(rates);
        }
      } catch (error) {
        console.error("Error fetching exchange rates:", error);
      }
    }

    fetchRates();
  }, []);

  const [likedProducts, setLikedProducts] = useState(() => {
    return JSON.parse(localStorage.getItem("likedProducts")) || [];
  });
  function loadLikedProducts(productId) {
    setLikedProducts((prevLiked) => {
      let updatedLiked;
      if (prevLiked.includes(productId)) {
        updatedLiked = prevLiked.filter((id) => id !== productId); //remove if already liked
      } else {
        updatedLiked = [...prevLiked, productId]; //add if not already liked
      }

      localStorage.setItem("likedProducts", JSON.stringify(updatedLiked));
      return updatedLiked; //need to return the new state of array
    });
  }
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
              <li key={item.No}>
                <div className="heart-cont">
                  <img
                    src={
                      likedProducts.includes(item.No)
                        ? "./images/index/thirdSection/heart-alt-svgrepo-com.svg"
                        : "./images/nav/heart-svgrepo-com.svg"
                    }
                    alt="heart-icon"
                    className="liked-product"
                    onClick={() => loadLikedProducts(item.No)}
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
                  {checkRates &&
                    formatCurrency(
                      convertCurrency(Number(item.price), currency, checkRates),
                      currency,
                      locale,
                    ).map((part, i) => (
                      <span key={i}>
                        {part.type === "fraction" || part.type === "decimal" ? (
                          <small>{part.value}</small>
                        ) : (
                          part.value
                        )}
                      </span>
                    ))}
                </p>
              </li>
            ))}
        </ul>
      </section>
    </>
  );
}

export default IndexThirdSection;
