import "./stylesFourthSection.css";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { fetchProductData } from "../../scripts/fetchProducts.js";
import Loaders from "../../util/loaders";
import LoadersError from "../../util/loadersError";
import { languages } from "../../scripts/translation.js";
function StylesFourthSection({
  selectedLanguage,
  loader,
  setLoader,
  loaderError,
  setLoaderError,
}) {
  const [shopNow, setShopNow] = useState([]);
  useEffect(() => {
    const fetchShopNow = async () => {
      try {
        setLoader(true);
        const fetchDataArr = await fetchProductData({
          sheetName: "stylesShopNow",
          dataKey: "styleShopNow",
          container: "",
        });
        if (fetchDataArr.length === 0) return;
        setShopNow(fetchDataArr);
      } catch (error) {
        console.log("Failed to fetch shopNow", error);
        setLoaderError(true);
      } finally {
        setLoader(false);
      }
    };
    fetchShopNow();
  }, [setLoader, setLoaderError]);
  return (
    <>
      {loader && <Loaders />}
      {loaderError && <LoadersError selectedLanguage={selectedLanguage} />}
      {!loader && !loaderError && (
        <section className="styles-fourth-sec">
          <div className="styles-fourth-details">
            <span className="shop-now-sub-title">
              {selectedLanguage === "en"
                ? shopNow[0]?.subTitle
                : shopNow[0]?.subTitleJA}
            </span>
            <h3
              className={
                selectedLanguage === "en"
                  ? "shop-now-main-title"
                  : "shop-now-main-title-ja"
              }
            >
              {selectedLanguage === "en"
                ? shopNow[0]?.mainTitle
                : shopNow[0]?.mainTitleJA}
            </h3>
            <p className="shop-now-text">
              {selectedLanguage === "en"
                ? shopNow[0]?.text
                : shopNow[0]?.textJA}
            </p>
            <Link to="/shop.html">
              {languages[selectedLanguage]?.styleShopNow}
            </Link>
          </div>
          <img
            src={`./images/styles/fourthSection/${shopNow[0]?.shopNowImg}.webp`}
            alt={shopNow[0]?.shopNowImgAlt}
            className="shop-now-image"
          />
        </section>
      )}
    </>
  );
}

export default StylesFourthSection;
