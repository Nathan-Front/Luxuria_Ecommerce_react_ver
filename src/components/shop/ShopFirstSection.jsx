import "./shopFirstSection.css";
import Loaders from "../../util/loaders";
import LoadersError from "../../util/loadersError";
function ShopFirstSection({
  selectedLanguage,
  firstSection,
  loader,
  loaderError,
}) {
  return (
    <>
      <section className="shop-first-sec">
        {loader && <Loaders />}
        {loaderError && <LoadersError selectedLanguage={selectedLanguage} />}
        {!loader && !loaderError && (
          <>
            <span>
              {selectedLanguage === "en"
                ? firstSection[0]?.subTitle
                : firstSection[0]?.subTitleJA}
            </span>
            <h2
              className={
                selectedLanguage === "en"
                  ? "shop-hero-title"
                  : "shop-hero-title-ja"
              }
            >
              {selectedLanguage === "en"
                ? firstSection[0]?.mainTitle
                : firstSection[0]?.mainTitleJA}
            </h2>
            <p className="shop-hero-text">
              {selectedLanguage === "en"
                ? firstSection[0]?.text
                : firstSection[0]?.textJA}
            </p>
            <img
              src={`./images/shop/firstSection/${firstSection[0]?.heroImg}.webp`}
              alt="shop-hero-image"
              className="shop-hero-background"
              loading="eager"
            />
          </>
        )}
      </section>
    </>
  );
}

export default ShopFirstSection;
