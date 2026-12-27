import "./occasionsSecondSection.css";
import { useState, useEffect } from "react";
import { fetchProductData } from "../../scripts/fetchProducts.js";
import Loaders from "../../util/loaders.jsx";
import LoadersError from "../../util/loadersError.jsx";
function OccasionsSecondSection({
  selectedLanguage,
  loader,
  setLoader,
  loaderError,
  setLoaderError,
}) {
  const [casual, setCasual] = useState([]);
  useEffect(() => {
    const fetchCasuals = async () => {
      try {
        setLoader(true);
        const fetchDataArr = await fetchProductData({
          sheetName: "occasionsCasual",
          dataKey: "occasionCasual",
          container: "",
        });
        if (fetchDataArr.length === 0) return;
        setCasual(fetchDataArr);
      } catch (error) {
        console.log("Failed to fetch casuals", error);
        setLoaderError(true);
      } finally {
        setLoader(false);
      }
    };
    fetchCasuals();
  }, [setLoader, setLoaderError]);
  return (
    <>
      {loader && <Loaders />}
      {loaderError && <LoadersError selectedLanguage={selectedLanguage} />}
      {!loader && !loaderError && (
        <section className="occasions-second-sec">
          <div className="title-container">
            <h3
              className={
                selectedLanguage === "en"
                  ? "section-casual-title"
                  : "section-casual-title-ja"
              }
            >
              {selectedLanguage === "en"
                ? casual[0]?.category
                : casual[0]?.categoryJA}
            </h3>
            <span className="casual-title-text">
              {selectedLanguage === "en"
                ? casual[0]?.title
                : casual[0]?.titleJA}
            </span>
            <p className="casual-text">
              {selectedLanguage === "en" ? casual[0]?.text : casual[0]?.textJA}
            </p>
            <img
              src={`./images/occasions/secondSection/${casual[0]?.background}.webp`}
              alt={`${casual[0]?.category}-image`}
              className="casual-title-image"
            />
          </div>
          <ul className="occasions-casual-list">
            {casual.map((item) =>
              item.No === 2 ? (
                <li key={item.casualImgAlt}>
                  <img
                    src={`./images/occasions/secondSection/${item.casualImg}.webp`}
                    alt={item.casualImgAlt}
                  />
                </li>
              ) : (
                ""
              ),
            )}
          </ul>
        </section>
      )}
    </>
  );
}

export default OccasionsSecondSection;
