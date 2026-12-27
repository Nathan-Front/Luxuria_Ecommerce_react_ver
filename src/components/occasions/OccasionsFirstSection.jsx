import "./occasionsFirstSection.css";
import { useState, useEffect } from "react";
import { fetchProductData } from "../../scripts/fetchProducts.js";
import Loaders from "../../util/loaders.jsx";
import LoadersError from "../../util/loadersError.jsx";
function OccasionsFirstSection({
  selectedLanguage,
  loader,
  setLoader,
  loaderError,
  setLoaderError,
}) {
  const [occasionsHero, setOccasionsHero] = useState([]);
  useEffect(() => {
    const fetchOccasionsHero = async () => {
      try {
        setLoader(true);
        const fetchDataArr = await fetchProductData({
          sheetName: "occasionsHero",
          dataKey: "occasionHero",
          container: "",
        });
        if (fetchDataArr.length === 0) return;
        setOccasionsHero(fetchDataArr);
      } catch (error) {
        console.log("Failed to fetch occasions hero", error);
        setLoaderError(true);
      } finally {
        setLoader(false);
      }
    };
    fetchOccasionsHero();
  }, [setLoader, setLoaderError]);
  return (
    <>
      {loader && <Loaders />}
      {loaderError && <LoadersError selectedLanguage={selectedLanguage} />}
      {!loader && !loaderError && (
        <section className="occasions-first-sec">
          <span className="occasions-sub-title">
            {selectedLanguage === "en"
              ? occasionsHero[0]?.subTitle
              : occasionsHero[0]?.subTitleJA}
          </span>
          <h2
            className={
              selectedLanguage === "en"
                ? "occasions-main-title"
                : "occasions-main-title-ja"
            }
          >
            {selectedLanguage === "en"
              ? occasionsHero[0]?.mainTitle
              : occasionsHero[0]?.mainTitleJA}
          </h2>
          <p className="occasions-hero-text">
            {selectedLanguage === "en"
              ? occasionsHero[0]?.text
              : occasionsHero[0]?.textJA}
          </p>
          <img
            src={`./images/occasions/firstSection/${occasionsHero[0]?.heroImg}.webp`}
            alt={occasionsHero[0]?.heroImgAlt}
            className="occasions-hero-background"
            loading="eager"
          />
        </section>
      )}
    </>
  );
}

export default OccasionsFirstSection;
