import "./occasionsFifthSection.css";
import { useState, useEffect } from "react";
import { fetchProductData } from "../../scripts/fetchProducts.js";
import Loaders from "../../util/loaders.jsx";
import LoadersError from "../../util/loadersError.jsx";
function OccasionsFifthSection({
  selectedLanguage,
  loader,
  setLoader,
  loaderError,
  setLoaderError,
}) {
  const [travel, setTravel] = useState([]);
  useEffect(() => {
    const fetchTravel = async () => {
      try {
        setLoader(true);
        const fetchDataArr = await fetchProductData({
          sheetName: "occasionsTravel",
          dataKey: "occasionTravel",
          container: "",
        });
        if (fetchDataArr.length === 0) return;
        setTravel(fetchDataArr);
      } catch (error) {
        console.log("Failed to fetch travel", error);
        setLoaderError(true);
      } finally {
        setLoader(true);
      }
    };
    fetchTravel();
  }, [setLoader, setLoaderError]);
  return (
    <>
      {loader && <Loaders />}
      {loaderError && <LoadersError selectedLanguage={selectedLanguage} />}
      {!loader && !loaderError && (
        <section className="occasions-fifth-sec">
          <div className="title-container">
            <h3
              className={
                selectedLanguage === "en"
                  ? "section-travel-title"
                  : "section-travel-title-ja"
              }
            >
              {selectedLanguage === "en"
                ? travel[0]?.category
                : travel[0]?.categoryJA}
            </h3>
            <span className="travel-title-text">
              {selectedLanguage === "en"
                ? travel[0]?.title
                : travel[0]?.titleJA}
            </span>
            <p className="travel-text">
              {selectedLanguage === "en" ? travel[0]?.text : travel[0]?.textJA}
            </p>
            <img
              src={`./images/occasions/fifthSection/${travel[0]?.background}.webp`}
              alt={`${travel[0]?.category}-image`}
              className="travel-title-image"
            />
          </div>
          <ul className="occasions-travel-list">
            {travel.map((item) =>
              item.No === 2 ? (
                <li key={item.travelImgAlt}>
                  <img
                    src={`./images/occasions/fifthSection/${item.travelImg}.webp`}
                    alt={item.travelImgAlt}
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

export default OccasionsFifthSection;
