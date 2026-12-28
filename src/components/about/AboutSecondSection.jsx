import "./aboutSecondSection.css";
import { useState, useEffect } from "react";
import { fetchProductData } from "../../scripts/fetchProducts.js";
import Loaders from "../../util/loaders.jsx";
import LoadersError from "../../util/loadersError.jsx";
function AboutSecondSection({
  selectedLanguage,
  loader,
  setLoader,
  loaderError,
  setLoaderError,
}) {
  const [stories, setStories] = useState([]);
  const [values, setValues] = useState([]);
  useEffect(() => {
    const fetchStoryValue = async () => {
      try {
        setLoader(true);
        const [fetchStory, fetchValue] = await Promise.all([
          fetchProductData({
            sheetName: "aboutStories",
            dataKey: "aboutStory",
            container: "",
          }),

          fetchProductData({
            sheetName: "aboutValues",
            dataKey: "aboutValue",
            container: "",
          }),
        ]);
        setStories(fetchStory);
        setValues(fetchValue);
      } catch (error) {
        console.log("Failed to fetch story/value", error);
        setLoaderError(true);
      } finally {
        setLoader(false);
      }
    };
    fetchStoryValue();
  }, [setLoader, setLoaderError]);
  return (
    <>
      {loader && <Loaders />}
      {loaderError && <LoadersError selectedLanguage={selectedLanguage} />}
      {!loader && !loaderError && (
        <section className="about-second-sec">
          <div className="about-us-story">
            <strong className="story-sub-title">
              {selectedLanguage === "en"
                ? stories[0]?.subTitle
                : stories[0]?.subTitleJA}
            </strong>
            <h2
              className={
                selectedLanguage === "en"
                  ? "story-main-title"
                  : "story-main-title-ja"
              }
            >
              {selectedLanguage === "en"
                ? stories[0]?.mainTitle
                : stories[0]?.mainTitleJA}
            </h2>
            <p className="story-text">
              {selectedLanguage === "en"
                ? stories[0]?.text
                : stories[0]?.textJA}
            </p>
          </div>
          <div className="about-us-story-image">
            <img
              src={`./images/about/secondSection/${stories[0]?.mainImg}.webp`}
              alt={`${stories[0]?.mainImg}-image`}
              className="story-main-image"
            />
          </div>
          <div className="about-us-story-icons">
            {values.No === 1 ? (
              <strong className="story-value">{values?.valueTitle}</strong>
            ) : (
              ""
            )}
            <ul className="story-icons">
              {values.map((item) =>
                item.No !== 1 && item.valueImg !== "" ? (
                  <li key={item.No}>
                    <div>
                      <img
                        src={`./images/about/secondSection/${item?.valueImg}.webp`}
                        alt={item?.valueTitle}
                      />
                      <span>
                        {selectedLanguage === "en"
                          ? item.valueTitle
                          : item.valueTitleJA}
                      </span>
                      <p>
                        {selectedLanguage === "en"
                          ? item.valueText
                          : item.valueTextJA}
                      </p>
                    </div>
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

export default AboutSecondSection;
