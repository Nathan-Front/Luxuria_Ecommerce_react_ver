import "./indexThirdSection.css";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { fetchProductData } from "../../scripts/fetchProducts.js";
import {
  formatCurrency,
  getExchangeRates,
  convertCurrency,
  initializeCurrency,
} from "../../scripts/convertCurrency.js";
import { languages } from "../../scripts/translation.js";
function IndexThirdSection({ selectedLanguage }) {
  const [newArrivals, setNewArrivals] = useState([]);
  useEffect(() => {
    async function fetchNewArrivals() {
      try {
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

  return (
    <>
      <section className="index-third-sect">
        <h3>{languages[selectedLanguage]?.newArrivals}</h3>
        <Link to="./shop.html">{languages[selectedLanguage]?.viewAll}</Link>
        <ul className="new-product-list">
          {newArrivals.length > 0 &&
            newArrivals.map((item) => (
              <li key={item.No}>
                <div className="heart-cont">
                  <img
                    src="./images/nav/heart-svgrepo-com.svg"
                    alt="heart-icon"
                    className="liked-product"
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
