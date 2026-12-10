import "./indexFourthSection.css";
import { languages } from "../../scripts/translation.js";
import { useState, useEffect } from "react";
import { fetchProductData } from "../../scripts/fetchProducts.js";
import Loaders from "../../util/loaders.jsx";
import LoadersError from "../../util/loadersError.jsx";
function IndexFourthSection({ selectedLanguage }) {
  const [fetchPromo, setFetchPromo] = useState([]);
  const [loader, setLoader] = useState(false);
  const [loaderError, setLoaderError] = useState(false);
  useEffect(() => {
    async function fetchPromoHandler() {
      try {
        setLoader(true);
        const fetchDataArr = await fetchProductData({
          sheetName: "indexPromo",
          dataKey: "promo",
          container: "",
        });
        setFetchPromo(fetchDataArr || []);
        setLoader(false);
      } catch (error) {
        console.log("failed to fetch promo", error);
        setLoaderError(true);
      } finally {
        setLoader(false);
      }
    }
    fetchPromoHandler();
  }, []);
  return (
    <>
      <section className="index-fourth-sect">
        {loader && <Loaders />}
        {loaderError && <LoadersError />}
        <div className="fourth-upper-con">
          {fetchPromo.map((item, index) => (
            <div key={index}>
              <span>
                {selectedLanguage === "en" ? item.subTitle : item.subTitleJA}
              </span>
              <h3
                className={
                  selectedLanguage === "en" ? "promo-title" : "promo-title-ja"
                }
              >
                {selectedLanguage === "en" ? item.mainTitle : item.mainTitleJA}
              </h3>
              <p>{selectedLanguage === "en" ? item.text : item.textJA}</p>
              <a href={`${item.link}.html`}>
                {selectedLanguage === "en" ? item.buttons : item.buttonsJA}
              </a>
              <img
                src={`./images/index/fourthSection/${item.promoImg}.webp`}
                alt={`${item.promoImgAlt}`}
                loading="lazy"
              />
            </div>
          ))}
        </div>

        <ul className="fourth-bottom-con">
          <li data-indexcard="card 1">
            <img
              src="./images/index/fourthSection/green-world-package-packet-svgrepo-com.svg"
              alt="sustainable-icon"
            />
            <div>
              <span>{languages[selectedLanguage]?.sustainable}</span>
              <small>{languages[selectedLanguage]?.sustainableText}</small>
            </div>
          </li>
          <li data-indexcard="card 2">
            <img
              src="./images/index/fourthSection/premium-svgrepo-com.svg"
              alt="premium-icon"
            />
            <div>
              <span>{languages[selectedLanguage]?.premium}</span>
              <small>{languages[selectedLanguage]?.premiumText}</small>
            </div>
          </li>
          <li data-indexcard="card 3">
            <img
              src="./images/index/fourthSection/location-arrow-svgrepo-com.svg"
              alt="location-icon"
            />
            <div>
              <span>{languages[selectedLanguage]?.designedIn}</span>
              <small>{languages[selectedLanguage]?.designedInText}</small>
            </div>
          </li>
          <li data-indexcard="card 4">
            <img src="./images/nav/heart-svgrepo-com.svg" alt="heart-icon" />
            <div>
              <span>{languages[selectedLanguage]?.customerLove}</span>
              <small>{languages[selectedLanguage]?.customerLoveText}</small>
            </div>
          </li>
        </ul>
      </section>
    </>
  );
}

export default IndexFourthSection;
