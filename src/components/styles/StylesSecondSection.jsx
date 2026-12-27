import "./stylesSecondSection.css";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Loaders from "../../util/loaders.jsx";
import LoadersError from "../../util/loadersError.jsx";
import { fetchProductData } from "../../scripts/fetchProducts.js";
function StylesSecondSection({
  selectedLanguage,
  loader,
  setLoader,
  loaderError,
  setLoaderError,
}) {
  const [occasions, setOccasions] = useState([]);
  useEffect(() => {
    const fetchOccasions = async () => {
      try {
        setLoader(true);
        const fetchDataArr = await fetchProductData({
          sheetName: "stylesOccasion",
          dataKey: "styleOccasion",
          container: "",
        });
        if (fetchDataArr.length === 0) return;
        setOccasions(fetchDataArr);
      } catch (error) {
        console.log("Failed to fetch occasions", error);
        setLoaderError(true);
      } finally {
        setLoader(false);
      }
    };
    fetchOccasions();
  }, [setLoader, setLoaderError]);

  return (
    <>
      {loader && <Loaders />}
      {loaderError && <LoadersError selectedLanguage={selectedLanguage} />}
      {!loader && !loaderError && (
        <section className="styles-second-sec">
          <>
            <div className="styles-second-details">
              <span className="occasion-sub-title">
                {selectedLanguage === "en"
                  ? occasions[0]?.subTitle
                  : occasions[0]?.subTitleJA}
              </span>
              <h3
                className={
                  selectedLanguage === "en"
                    ? "occasion-main-title"
                    : "occasion-main-title-ja"
                }
              >
                {selectedLanguage === "en"
                  ? occasions[0]?.mainTitle
                  : occasions[0]?.mainTitleJA}
              </h3>
              <p className="occasion-text">
                {selectedLanguage === "en"
                  ? occasions[0]?.text
                  : occasions[0]?.textJA}
              </p>
              <Link to="./occasions.html" className="viewAllOccasions">
                {selectedLanguage === "en"
                  ? occasions[0]?.linkText
                  : occasions[0]?.linkTextJA}
              </Link>
            </div>
            <div className="styles-second-images">
              <ul className="occasion-lists">
                {occasions.map((item, index) =>
                  item.No === 2 ? (
                    <li key={index}>
                      <img
                        src={`./images/styles/secondSection/${item.styleImg}.webp`}
                        alt={item.styleImgAlt}
                      />
                      <span>
                        {selectedLanguage === "en"
                          ? item.styleImg
                          : item.styleImgJA}
                      </span>
                    </li>
                  ) : (
                    ""
                  ),
                )}
              </ul>
            </div>
          </>
        </section>
      )}
    </>
  );
}

export default StylesSecondSection;
