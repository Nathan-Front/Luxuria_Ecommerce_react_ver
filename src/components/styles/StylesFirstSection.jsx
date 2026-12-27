import "./stylesFirstSection.css";
import { useState, useEffect } from "react";
import { fetchProductData } from "../../scripts/fetchProducts";
function StylesFirstSection({ selectedLanguage }) {
  const [stylesHero, setStylesHero] = useState([]);
  useEffect(() => {
    const fetchStylesHero = async () => {
      try {
        const fetchDataArr = await fetchProductData({
          sheetName: "stylesHero",
          dataKey: "styleHero",
          container: "",
        });
        if (fetchDataArr.length === 0) return;
        setStylesHero(fetchDataArr);
      } catch (error) {
        console.log("Failed to fetch styles hero", error);
      }
    };
    fetchStylesHero();
  }, []);
  return (
    <>
      <section className="styles-first-sec">
        <span className="sub-title">
          {selectedLanguage == "en"
            ? stylesHero[0]?.subTitle
            : stylesHero[0]?.subTitleJA}
        </span>
        <h2 className="main-title">
          {selectedLanguage === "en"
            ? stylesHero[0]?.mainTitle
            : stylesHero[0]?.mainTitleJA}
        </h2>
        <p className="styles-hero-text">
          <span className="text-upper">
            {selectedLanguage == "en"
              ? stylesHero[0]?.textUpper
              : stylesHero[0]?.textUpperJA}
          </span>
          <span className="text-bottom">
            {selectedLanguage == "en"
              ? stylesHero[0]?.textBottom
              : stylesHero[0]?.textBottomJA}
          </span>
        </p>
        <img
          src={`./images/styles/firstSection/${stylesHero[0]?.heroImg}.webp`}
          alt={stylesHero[0]?.heroImgAlt}
          className="styles-hero-background"
          loading="eager"
        />
      </section>
    </>
  );
}

export default StylesFirstSection;
