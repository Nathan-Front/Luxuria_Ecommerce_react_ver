import "./indexFirstSection.css";
import { useState, useEffect } from "react";
import { fetchProductData } from "../../scripts/fetchProducts.js";
import { languages } from "../../scripts/translation.js";
function IndexFirstSection({ selectedLanguage }) {
  const [fetchHero, setFetchHero] = useState([]);
  useEffect(() => {
    async function fetchHeroCont() {
      try {
        const fetchDataArr = await fetchProductData({
          sheetName: "hero",
          dataKey: "heroContent",
          container: "",
        });
        setFetchHero(fetchDataArr || []);
        console.log("language", selectedLanguage);
      } catch (error) {
        console.log(error);
      }
    }
    fetchHeroCont();
  }, []);

  return (
    <>
      <section className="index-first-sect">
        <span>
          {selectedLanguage === "en"
            ? fetchHero[0]?.subTitle
            : fetchHero[1]?.subTitle}
        </span>
        <h2>
          {selectedLanguage === "en"
            ? fetchHero[0]?.mainTitle
            : fetchHero[1]?.mainTitle}
        </h2>
        <p className="hero-text">
          {selectedLanguage === "en"
            ? fetchHero[0]?.heroText
            : fetchHero[1]?.heroText}
        </p>
        <button type="button" className="cta-btn" data-i18n="indexShopNow">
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
      </section>
    </>
  );
}

export default IndexFirstSection;
