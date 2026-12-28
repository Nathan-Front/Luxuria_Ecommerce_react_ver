import "./aboutFirstSection.css";
import { useState, useEffect } from "react";
import { fetchProductData } from "../../scripts/fetchProducts.js";
import Loaders from "../../util/loaders.jsx";
import LoadersError from "../../util/loadersError.jsx";
function AboutFirstSection({
  selectedLanguage,
  loader,
  setLoader,
  loaderError,
  setLoaderError,
}) {
  const [aboutHero, setAboutHero] = useState([]);
  useEffect(() => {
    const fetchAboutHero = async () => {
      try {
        setLoader(true);
        const fetchDataArr = await fetchProductData({
          sheetName: "aboutContents",
          dataKey: "aboutContent",
          container: "",
        });
        if (fetchDataArr.length === 0) return;
        setAboutHero(fetchDataArr);
      } catch (error) {
        console.log("Failed to fetch about hero", error);
        setLoaderError(true);
      } finally {
        setLoader(false);
      }
    };
    fetchAboutHero();
  }, [setLoader, setLoaderError]);
  return (
    <>
      {loader && <Loaders />}
      {loaderError && <LoadersError selectedLanguage={selectedLanguage} />}
      {!loader && !loaderError && (
        <section className="about-first-sec">
          <h2 className="about-main-title">
            {selectedLanguage === "en"
              ? aboutHero[0]?.mainTitle
              : aboutHero[0]?.mainTitleJA}
          </h2>
          <span className="about-sub-title">{aboutHero[0]?.subTitle}</span>
          <p className="about-hero-text">
            {selectedLanguage === "en"
              ? aboutHero[0]?.text
              : aboutHero[0]?.textJA}
          </p>
          <img
            src={`./images/about/firstSection/${aboutHero[0]?.heroImg}.webp`}
            alt={aboutHero[0]?.heroImgAlt}
            className="about-hero-background"
            loading="eager"
          />
        </section>
      )}
    </>
  );
}

export default AboutFirstSection;
