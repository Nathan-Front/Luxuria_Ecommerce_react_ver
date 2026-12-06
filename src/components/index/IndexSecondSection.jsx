import "./indexSecondSection.css";

import { useState, useEffect } from "react";
import { fetchProductData } from "../../scripts/fetchProducts.js";
import { languages } from "../../scripts/translation.js";
import CurrencyDisplay from "../../util/updateCurrecyDisplay.jsx";
import Loaders from "../../util/loaders.jsx";
import LoadersError from "../../util/loadersError.jsx";
function IndexSecondSection({ selectedLanguage, settings }) {
  const [fetchFilters, setFetchFilters] = useState([]);
  const [loader, setLoader] = useState(true);
  const [loaderError, setLoaderError] = useState(false);
  useEffect(() => {
    async function fetchFiltersCont() {
      setLoader(true);
      try {
        //throw new Error("Testing error component");
        const fetchDataArr = await fetchProductData({
          sheetName: "indexFilter",
          dataKey: "indexFilters",
          container: "",
        });
        setFetchFilters(fetchDataArr || []);
        setLoader(false);
      } catch (error) {
        console.log(error);
        setLoaderError(true);
      } finally {
        setLoader(false);
      }
    }
    fetchFiltersCont();
  }, []);
  return (
    <>
      <section className="index-second-sect">
        {loader && <Loaders />}
        {loaderError && <LoadersError selectedLanguage={selectedLanguage} />}
        {!loader && !loaderError && (
          <>
            <ul className="second-sect-upper">
              <li>
                <img
                  src="./images/index/secondSection/delivery-fast-svgrepo-com.svg"
                  alt="delivery-icon"
                />
                <div>
                  <span>{languages[selectedLanguage].shipping}</span>
                  <small className="shipping-free-text">
                    {selectedLanguage === "en" ? (
                      languages[selectedLanguage].shippingText
                    ) : (
                      <>
                        <small data-original-price={settings[0]?.difference}>
                          <CurrencyDisplay
                            amount={settings[0]?.difference}
                            language={selectedLanguage}
                          />
                        </small>

                        <small>{languages.ja.shippingText}</small>
                      </>
                    )}
                  </small>
                </div>
              </li>
              <li>
                <img
                  src="./images/index/secondSection/return-svgrepo-com.svg"
                  alt="return-icon"
                />
                <div>
                  <span>{languages[selectedLanguage].return}</span>
                  <small>{languages[selectedLanguage].returnText}</small>
                </div>
              </li>
              <li>
                <img
                  src="./images/index/secondSection/secure-payment-svgrepo-com.svg"
                  alt="secure-icon"
                />
                <div>
                  <span>{languages[selectedLanguage].secure}</span>
                  <small>{languages[selectedLanguage].secureText}</small>
                </div>
              </li>
              <li>
                <img
                  src="./images/index/secondSection/24-hours-phone.svg"
                  alt="support-icon"
                />
                <div>
                  <span>{languages[selectedLanguage].support}</span>
                  <small>{languages[selectedLanguage].supportText}</small>
                </div>
              </li>
            </ul>
            <h3 data-i18n="shopByCategory"></h3>
            <ul className="second-sect-lower">
              {fetchFilters.length > 0 &&
                fetchFilters.map((filter, index) => (
                  <li key={index} className="index-filters">
                    <a
                      href={`./shop.html?category=${filter.category}`}
                      data-category={filter.category}
                    >
                      <img
                        src={`./images/index/secondSection/${filter.filterImg}.webp`}
                        alt={filter.filterImgAlt}
                        loading="lazy"
                      />
                    </a>
                    <span>
                      {selectedLanguage === "en"
                        ? filter.filterTitle
                        : filter.filterTitleJA}
                    </span>
                  </li>
                ))}
            </ul>
          </>
        )}
      </section>
    </>
  );
}

export default IndexSecondSection;
