import "./occasionsThirdSection.css";
import { useState, useEffect } from "react";
import { fetchProductData } from "../../scripts/fetchProducts.js";
import Loaders from "../../util/loaders.jsx";
import LoadersError from "../../util/loadersError.jsx";
function OccasionsThirdSection({
  selectedLanguage,
  loader,
  setLoader,
  loaderError,
  setLoaderError,
}) {
  const [business, setBusiness] = useState([]);
  useEffect(() => {
    const fetchBusiness = async () => {
      try {
        setLoader(true);
        const fetchDataArr = await fetchProductData({
          sheetName: "occasionsBusiness",
          dataKey: "occasionBusiness",
          container: "",
        });
        if (fetchDataArr.length === 0) return;
        setBusiness(fetchDataArr);
      } catch (error) {
        console.log("Failed to fetch business", error);
        setLoaderError(true);
      } finally {
        setLoader(false);
      }
    };
    fetchBusiness();
  }, [setLoader, setLoaderError]);
  return (
    <>
      {loader && <Loaders />}
      {loaderError && <LoadersError selectedLanguage={selectedLanguage} />}
      {!loader && !loaderError && (
        <section className="occasions-third-sec">
          <div className="title-container">
            <h3
              className={
                selectedLanguage === "en"
                  ? "section-business-title"
                  : "section-business-title-ja"
              }
            >
              {selectedLanguage === "en"
                ? business[0]?.category
                : business[0]?.categoryJA}
            </h3>
            <span className="business-title-text">
              {selectedLanguage === "en"
                ? business[0]?.title
                : business[0]?.titleJA}
            </span>
            <p className="business-text">
              {selectedLanguage === "en"
                ? business[0]?.text
                : business[0]?.textJA}
            </p>
            <img
              src={`./images/occasions/thirdSection/${business[0]?.background}.webp`}
              alt={`${business[0]?.category}-image`}
              className="business-title-image"
            />
          </div>
          <ul className="occasions-business-list">
            {business.map((item) =>
              item.No === 2 ? (
                <li key={item.businessImgAlt}>
                  <img
                    src={`./images/occasions/thirdSection/${item.businessImg}.webp`}
                    alt={item.businessImgAlt}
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

export default OccasionsThirdSection;
