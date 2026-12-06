import "./indexFirstSection.css";

import { useState, useEffect } from "react";
import { fetchProductData } from "../../scripts/fetchProducts.js";
import { languages } from "../../scripts/translation.js";
import Loaders from "../../util/loaders.jsx";
import LoadersError from "../../util/loadersError.jsx";
function IndexFirstSection({ selectedLanguage }) {
  const [fetchHero, setFetchHero] = useState([]);
  const [loader, setLoader] = useState(true);
  const [loaderError, setLoaderError] = useState(false);
  useEffect(() => {
    async function fetchHeroCont() {
      setLoader(true);
      try {
        //for testing error
        //throw new Error("Testing error component");
        const fetchDataArr = await fetchProductData({
          sheetName: "hero",
          dataKey: "heroContent",
          container: "",
        });
        setFetchHero(fetchDataArr || []);
        setLoader(false);
      } catch (error) {
        console.log(error);
        setLoaderError(true);
      } finally {
        setLoader(false);
      }
    }
    fetchHeroCont();
  }, []);

  return (
    <>
      <section className="index-first-sect">
        {loader && <Loaders />}
        {loaderError && <LoadersError selectedLanguage={selectedLanguage} />}
        {!loader && !loaderError && (
          <>
            <span>
              {selectedLanguage === "en"
                ? fetchHero[0]?.subTitle
                : fetchHero[1]?.subTitle}
            </span>
            <h2
              className={
                selectedLanguage === "en"
                  ? "index-main-title"
                  : "index-main-title-ja"
              }
            >
              {selectedLanguage === "en"
                ? fetchHero[0]?.mainTitle
                : fetchHero[1]?.mainTitle}
            </h2>
            <p className="hero-text">
              {selectedLanguage === "en"
                ? fetchHero[0]?.text
                : fetchHero[1]?.text}
            </p>
            <button type="button" className="cta-btn">
              {languages[selectedLanguage].indexShopNow}
            </button>
            {fetchHero[0]?.heroImg && (
              <img
                src={`./images/index/firstSection/${fetchHero[0].heroImg}.webp`}
                alt={`${fetchHero[0].heroImgAlt}`}
                className="hero-background"
                loading="eager"
              />
            )}
          </>
        )}
      </section>
    </>
  );
}

export default IndexFirstSection;
