import "./aboutThirdSection.css";
import { useState, useEffect } from "react";
import { fetchProductData } from "../../scripts/fetchProducts.js";
import Loaders from "../../util/loaders.jsx";
import LoadersError from "../../util/loadersError.jsx";
function AboutThirdSection({
  selectedLanguage,
  loader,
  setLoader,
  loaderError,
  setLoaderError,
}) {
  const [journeys, setJourneys] = useState([]);
  useEffect(() => {
    const fetchJourneys = async () => {
      try {
        setLoader(true);
        const fetchDataArr = await fetchProductData({
          sheetName: "aboutJourneys",
          dataKey: "aboutJourney",
          container: "",
        });
        if (fetchDataArr.length === 0) return;
        setJourneys(fetchDataArr);
      } catch (error) {
        console.log("Failed to fetch journeys", error);
        setLoaderError(true);
      } finally {
        setLoader(false);
      }
    };
    fetchJourneys();
  }, [setLoader, setLoaderError]);
  return (
    <>
      {loader && <Loaders />}
      {loaderError && <LoadersError selectedLanguage={selectedLanguage} />}
      {!loader && !loaderError && (
        <section className="about-third-sec">
          <div className="journey-images">
            <ul className="journey-images-list">
              {journeys.map((item) =>
                item.mainImg !== "" ? (
                  <li key={item.mainImg}>
                    <img
                      src={`./images/about/thirdSection/${item.mainImg}.webp`}
                      alt={`${item.mainImg}-image`}
                    />
                  </li>
                ) : (
                  ""
                ),
              )}
            </ul>
          </div>
          <div className="about-us-journey">
            {journeys[0]?.No === 1 ? (
              <>
                <strong className="journey-sub-title">
                  {selectedLanguage === "en"
                    ? journeys[0]?.subTitle
                    : journeys[0]?.subTitleJA}
                </strong>
                <h2
                  className={
                    selectedLanguage === "en"
                      ? "journey-main-title"
                      : "journey-main-title-ja"
                  }
                >
                  {selectedLanguage === "en"
                    ? journeys[0]?.mainTitle
                    : journeys[0]?.mainTitleJA}
                </h2>
                <p className="journey-text">
                  {selectedLanguage === "en"
                    ? journeys[0]?.text
                    : journeys[0]?.textJA}
                </p>
              </>
            ) : (
              ""
            )}
          </div>
        </section>
      )}
    </>
  );
}

export default AboutThirdSection;
