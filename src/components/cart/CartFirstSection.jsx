import "./cartFirstSection.css";
import Loaders from "../../util/loaders";
import LoadersError from "../../util/loadersError";
function CartFirstSection({ selectedLanguage, cartHero, loader, loaderError }) {
  return (
    <>
      <section className="cart-first-sec">
        {loader && <Loaders />}
        {loaderError && <LoadersError selectedLanguage={selectedLanguage} />}
        {!loader && !loaderError && (
          <>
            <span></span>
            <h2>
              {selectedLanguage === "en"
                ? cartHero[0]?.mainTitle
                : cartHero[0]?.mainTitleJA}
            </h2>
            <p className="cart-hero-text">
              {selectedLanguage === "en"
                ? cartHero[0]?.text
                : cartHero[0]?.textJA}
            </p>
            <img
              src={`./images/cart/firstSection/${cartHero[0]?.heroImg}.webp`}
              alt={cartHero[0]?.heroImgAlt}
              className="cart-hero-background"
            />
          </>
        )}
      </section>
    </>
  );
}

export default CartFirstSection;
