import "./guidesSecondSection.css";
import { useState, useEffect } from "react";
import { fetchProductData } from "../../scripts/fetchProducts.js";
import Loaders from "../../util/loaders.jsx";
import LoadersError from "../../util/loadersError.jsx";
function GuidesSecondSection({
  selectedLanguage,
  loader,
  setLoader,
  loaderError,
  setLoaderError,
}) {
  const [guidesCategory, setGuidesCategory] = useState([]);
  const [guideContent, setGuideContent] = useState([]);
  useEffect(() => {
    const fetchCategory = async () => {
      try {
        setLoader(true);
        //do promise all to simultaneous fetching *this also fix the loader problem
        const [fetchCategory, fetchContents] = await Promise.all([
          fetchProductData({
            sheetName: "guidesCategory",
            dataKey: "guideCategory",
            container: "",
          }),
          fetchProductData({
            sheetName: "guidesContents",
            dataKey: "guideContents",
            container: "",
          }),
        ]);
        setGuidesCategory(fetchCategory);
        setGuideContent(fetchContents);
      } catch (error) {
        console.log("Failed to fetch guides category", error);
        setLoaderError(true);
      } finally {
        setLoader(false);
      }
    };
    fetchCategory();
  }, [setLoader, setLoaderError]);

  const imageFolders = {
    elegance: "elegance",
    wardrobe: "wardrobe",
    business: "business",
    evening: "evening",
    season: "season",
  };

  return (
    <>
      {loader && <Loaders />}
      {loaderError && <LoadersError selectedLanguage={selectedLanguage} />}
      {!loader && !loaderError && (
        <section className="guides-second-sec">
          <ul className="guide-lists">
            {guidesCategory.map((item) => {
              //match all data where they belong to
              const matchedContents = guideContent.filter(
                (content) =>
                  String(content.contentID) === String(item.contentID),
              );
              if (!item.introduction) return null;
              //filter image contents
              const imageContents = matchedContents.filter(
                (content) => imageFolders[content.contentType],
              );
              //filter text contents
              const textContents = matchedContents.filter(
                (content) => !imageFolders[content.contentType],
              );
              return (
                <li key={item.contentID}>
                  {/*images contents*/}
                  <div className="guides-images-con">
                    {imageContents.map((content, index) => (
                      <img
                        key={`${content.contentType}-${content.sectionTitle}-${index}`}
                        src={`./images/guides/secondSection/${imageFolders[content.contentType]}/${content.sectionTitle}.webp`}
                        alt={content.sectionTitle}
                        loading="lazy"
                      />
                    ))}
                  </div>
                  {/*text and guides contents*/}
                  <div className="guides-content-con">
                    <h3
                      className={
                        selectedLanguage === "en"
                          ? "guide-list-title"
                          : "guide-list-title-ja"
                      }
                    >
                      {selectedLanguage === "en" ? item.title : item.titleJA}
                    </h3>
                    <p>
                      {selectedLanguage === "en"
                        ? item.introduction
                        : item.introductionJA}
                    </p>
                    {textContents.map((content, index) => (
                      <div
                        className="guides"
                        key={`${content.contentType}-${content.sectionTitle}-${index}`}
                      >
                        {(content.contentType === "section" ||
                          content.contentType === "tip") &&
                          content.sectionTitle && (
                            <>
                              <h4
                                className={
                                  content.contentType === "section"
                                    ? "section-title"
                                    : "section-title-tips"
                                }
                              >
                                {content.contentType === "tip" && (
                                  <strong>
                                    {selectedLanguage === "en"
                                      ? content.sectionTitle
                                      : content.sectionTitleJA}
                                  </strong>
                                )}

                                {content.contentType === "section" &&
                                  (selectedLanguage === "en"
                                    ? content.sectionTitle
                                    : content.sectionTitleJA)}
                              </h4>

                              <span className="section-title-text">
                                {selectedLanguage === "en"
                                  ? content.sectionText
                                  : content.sectionTextJA}
                              </span>
                            </>
                          )}

                        <div className="guides-text">
                          {content.contentTitle && (
                            <strong>
                              {selectedLanguage === "en"
                                ? content.contentTitle
                                : content.contentTitleJA}
                            </strong>
                          )}

                          {content.contentText && (
                            <span>
                              {selectedLanguage === "en"
                                ? content.contentText
                                : content.contentTextJA}
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      )}
    </>
  );
}

export default GuidesSecondSection;
