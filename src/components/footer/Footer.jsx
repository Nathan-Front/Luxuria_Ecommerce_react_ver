import "./footer.css";
import { Link } from "react-router-dom";
import { languages } from "../../scripts/translation.js";
function Footer({ selectedLanguage }) {
  return (
    <>
      <footer>
        <div className="upper-foot">
          <div>
            <h4>Luxuria</h4>
            <p>{languages[selectedLanguage]?.footerText}</p>
            <ul className="footer-media">
              <li>
                <Link to="#">
                  <img
                    src="./images/footer/linkedin-round-svgrepo-com.svg"
                    alt="linkedin-icon"
                  />
                </Link>
              </li>
              <li>
                <Link to="#">
                  <img
                    src="./images/footer/facebook-round-svgrepo-com.svg"
                    alt="facebook-icon"
                  />
                </Link>
              </li>
              <li>
                <Link to="#">
                  <img
                    src="./images/footer/instagram-round-svgrepo-com.svg"
                    alt="instagram-icon"
                  />
                </Link>
              </li>
              <li>
                <Link to="#">
                  <img
                    src="./images/footer/twitter-round-svgrepo-com.svg"
                    alt="twitter/x-icon"
                  />
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4
              className={
                selectedLanguage === "en"
                  ? "footer-link-titles"
                  : "footer-link-titles-ja"
              }
            >
              {languages[selectedLanguage]?.footTitleShop}
            </h4>
            <ul className="footer-links">
              <li>
                <Link to="#">{languages[selectedLanguage]?.footShop}</Link>
              </li>
              <li>
                <Link to="#">
                  {languages[selectedLanguage]?.footCollections}
                </Link>
              </li>
              <li>
                <Link to="#">{languages[selectedLanguage]?.footWomen}</Link>
              </li>
              <li>
                <Link to="#">{languages[selectedLanguage]?.footMen}</Link>
              </li>
              <li>
                <Link to="#">
                  {languages[selectedLanguage]?.footAccessories}
                </Link>
              </li>
              <li>
                <Link to="#">{languages[selectedLanguage]?.footSale}</Link>
              </li>
            </ul>
          </div>
          <div>
            <h4
              className={
                selectedLanguage === "en"
                  ? "footer-link-titles"
                  : "footer-link-titles-ja"
              }
            >
              {languages[selectedLanguage]?.footTitleAbout}
            </h4>
            <ul className="footer-links">
              <li>
                <Link to="#">{languages[selectedLanguage]?.footOurStory}</Link>
              </li>
              <li>
                <Link to="#">
                  {languages[selectedLanguage]?.footOurPhilosophy}
                </Link>
              </li>
              <li>
                <Link to="#">{languages[selectedLanguage]?.footContactUs}</Link>
              </li>
              <li>
                <Link to="#">{languages[selectedLanguage]?.footFAQs}</Link>
              </li>
            </ul>
          </div>
          <div>
            <h4
              className={
                selectedLanguage === "en"
                  ? "footer-link-titles"
                  : "footer-link-titles-ja"
              }
            >
              {languages[selectedLanguage]?.footTitleCustomerCare}
            </h4>
            <ul className="footer-links">
              <li>
                <Link to="#">
                  {languages[selectedLanguage]?.footShippingDelivery}
                </Link>
              </li>
              <li>
                <Link to="#">
                  {languages[selectedLanguage]?.footReturnExchanges}
                </Link>
              </li>
              <li>
                <Link to="#">
                  {languages[selectedLanguage]?.footOrderTracking}
                </Link>
              </li>
              <li>
                <Link to="#">
                  {languages[selectedLanguage]?.footPrivacyPolicy}
                </Link>
              </li>
              <li>
                <Link to="#">
                  {languages[selectedLanguage]?.footTermsConditions}
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="lower-foot">
          <small>
            Alright Reserve 2026 created by
            <Link to="#"> Jonathan (ジョナサン)</Link>
          </small>
          <ul>
            <li>
              <img src="./images/footer/paypal-svgrepo-com.svg" alt="paypal" />
            </li>
            <li>
              <img src="./images/footer/visa-logo-svgrepo-com.svg" alt="visa" />
            </li>
            <li>
              <img
                src="./images/footer/mastercard-svgrepo-com.svg"
                alt="masstercard"
              />
            </li>
          </ul>
        </div>
      </footer>
    </>
  );
}

export default Footer;
