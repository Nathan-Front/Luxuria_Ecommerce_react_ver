import "./guidesFirstSection.css";
import { useState, useEffect } from "react";
import { fetchProductData } from "../../scripts/fetchProducts.js";
import Loaders from "../../util/loaders.jsx";
import LoadersError from "../../util/loadersError.jsx";
function GuidesFirstSection({
  selectedLanguage,
  loader,
  setLoader,
  loaderError,
  setLoaderError,
}) {
  const [guidesHero, setGuidesHero] = useState([]);
  useEffect(() => {
    const fetchGuidesHero = async () => {
      try {
        setLoader(true);
        const fetchDataArr = await fetchProductData({
          sheetName: "guidesHero",
          dataKey: "guideHero",
          container: "",
        });
        if (fetchDataArr.length === 0) return;
        setGuidesHero(fetchDataArr);
      } catch (error) {
        console.log("Failed to catch guides hero", error);
        setLoaderError(true);
      } finally {
        setLoader(false);
      }
    };
    fetchGuidesHero();
  }, [setLoader, setLoaderError]);
  return (
    <>
      {loader && <Loaders />}
      {loaderError && <LoadersError selectedLanguage={selectedLanguage} />}
      {!loader && !loaderError && (
        <section className="guides-first-sec">
          <span className="guides-sub-title">
            {selectedLanguage === "en"
              ? guidesHero[0]?.subTitle
              : guidesHero[0]?.subTitleJA}
          </span>
          <h2
            className={
              selectedLanguage === "en" ? "guides-title" : "guides-title-ja"
            }
          >
            {selectedLanguage === "en"
              ? guidesHero[0]?.mainTitle
              : guidesHero[0]?.mainTitleJA}
          </h2>
          <p className="guides-hero-text">
            {selectedLanguage === "en"
              ? guidesHero[0]?.text
              : guidesHero[0]?.textJA}
          </p>
          <img
            src={`./images/guides/firstSection/${guidesHero[0]?.heroImg}.webp`}
            alt={guidesHero[0]?.heroImgAlt}
            className="guides-hero-background"
            loading="eager"
          />
        </section>
      )}
    </>
  );
}

export default GuidesFirstSection;
