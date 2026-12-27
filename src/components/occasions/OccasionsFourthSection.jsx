import "./occasionsFourthSection.css";
import { useState, useEffect } from "react";
import { fetchProductData } from "../../scripts/fetchProducts.js";
import Loaders from "../../util/loaders.jsx";
import LoadersError from "../../util/loadersError.jsx";
function OccasionsFourthSection({
  selectedLanguage,
  loader,
  setLoader,
  loaderError,
  setLoaderError,
}) {
  const [evening, setEvening] = useState([]);
  useEffect(() => {
    const fetchEvening = async () => {
      try {
        setLoader(true);
        const fetchDataArr = await fetchProductData({
          sheetName: "occasionsEvening",
          dataKey: "occasionEvening",
          container: "",
        });
        if (fetchDataArr.length === 0) return;
        setEvening(fetchDataArr);
      } catch (error) {
        console.log("Failed to fetch evening", error);
        setLoaderError(true);
      } finally {
        setLoader(false);
      }
    };
    fetchEvening();
  }, [setLoader, setLoaderError]);
  return (
    <>
      {loader && <Loaders />}
      {loaderError && <LoadersError selectedLanguage={selectedLanguage} />}
      {!loader && !loaderError && (
        <section className="occasions-fourth-sec">
          <div className="title-container">
            <h3
              className={
                selectedLanguage === "en"
                  ? "section-evening-title"
                  : "section-evening-title-ja"
              }
            >
              {selectedLanguage === "en"
                ? evening[0]?.category
                : evening[0]?.categoryJA}
            </h3>
            <span className="evening-title-text">
              {selectedLanguage === "en"
                ? evening[0]?.title
                : evening[0]?.titleJA}
            </span>
            <p className="evening-text">
              {selectedLanguage === "en"
                ? evening[0]?.text
                : evening[0]?.textJA}
            </p>
            <img
              src={`./images/occasions/fourthSection/${evening[0]?.background}.webp`}
              alt={`${evening[0]?.category}-image`}
              className="evening-title-image"
            />
          </div>
          <ul className="occasions-evening-list">
            {evening.map((item) =>
              item.No === 2 ? (
                <li key={item.eveningImgAlt}>
                  <img
                    src={`./images/occasions/fourthSection/${item.eveningImg}.webp`}
                    alt={item.eveningImgAlt}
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

export default OccasionsFourthSection;
