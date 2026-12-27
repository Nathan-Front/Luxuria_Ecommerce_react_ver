import "./stylesThirdSection.css";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Loaders from "../../util/loaders.jsx";
import LoadersError from "../../util/loadersError";
import { fetchProductData } from "../../scripts/fetchProducts.js";
function StylesThirdSection({
  selectedLanguage,
  loader,
  setLoader,
  loaderError,
  setLoaderError,
}) {
  const [guides, setGuides] = useState([]);
  useEffect(() => {
    const fetchGuides = async () => {
      try {
        setLoader(true);
        const container = document.querySelector(".styles-third-sec");
        const fetchDataArr = await fetchProductData({
          sheetName: "stylesGuides",
          dataKey: "styleGuides",
          container: container,
        });
        if (fetchDataArr.length === 0) return;
        setGuides(fetchDataArr);
      } catch (error) {
        console.log("Failed to fetch guides", error);
        setLoaderError(true);
      } finally {
        setLoader(false);
      }
    };
    fetchGuides();
  }, [setLoader, setLoaderError]);

  return (
    <>
      {loader && <Loaders />}
      {loaderError && <LoadersError selectedLanguage={selectedLanguage} />}
      {!loader && !loaderError && (
        <section className="styles-third-sec">
          <div className="styles-third-details">
            <span className="guides-sub-title">
              {selectedLanguage === "en"
                ? guides[0]?.subTitle
                : guides[0]?.mainTitleJA}
            </span>
            <h3
              className={
                selectedLanguage === "en"
                  ? "guides-main-title"
                  : "guides-main-title-ja"
              }
            >
              {selectedLanguage === "en"
                ? guides[0]?.mainTitle
                : guides[0]?.mainTitleJA}
            </h3>
            <p className="guides-text">
              {selectedLanguage === "en" ? guides[0]?.text : guides[0]?.textJA}
            </p>
            <Link to="./guides.html" className="viewAllGuides">
              {selectedLanguage === "en"
                ? guides[0]?.linkText
                : guides[0]?.linkTextJA}
            </Link>
          </div>

          <div className="styles-third-images">
            <ul className="guides-lists">
              {guides.map((item) =>
                item.No === 2 ? (
                  <li key={item.occasionImgAlt}>
                    <img
                      src={`./images/styles/thirdSection/${item.occasionImg}.webp`}
                      alt={item.occasionImgAlt}
                    />
                    <span
                      className={
                        selectedLanguage === "en"
                          ? "guide-list-title"
                          : "guide-list-title-ja"
                      }
                    >
                      {selectedLanguage === "en"
                        ? item.imageTexts
                        : item.imageTextsJA}
                    </span>
                  </li>
                ) : (
                  ""
                ),
              )}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}

export default StylesThirdSection;
