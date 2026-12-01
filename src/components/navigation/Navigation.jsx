import "../../style/index.css";
import { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import { fetchProductData } from "../../scripts/fetchProducts.js";
import { languages } from "../../scripts/translation.js";
import {
  convertCurrency,
  initializeCurrency,
  formatWholeCurrency,
} from "../../scripts/convertCurrency.js";
function Navigation({ selectedLanguage, setSelectedLanguage }) {
  //setting fetch
  const [settings, setSettings] = useState([]);
  useEffect(() => {
    async function FetchSettings() {
      try {
        const fetchDataArr = await fetchProductData({
          sheetName: "paymentSettings",
          dataKey: "settingFees",
          container: "",
        });
        if (fetchDataArr.length === 0) return;
        setSettings(fetchDataArr);
      } catch (error) {
        console.log(error);
      }
    }
    FetchSettings();
  }, []);

  //save selected language
  const handleLanguageChange = (language) => {
    setSelectedLanguage(language);
    localStorage.setItem("language", language);
  };

  //Rates
  const [rates, setRates] = useState(null);
  useEffect(() => {
    async function fetchRates() {
      const exchangeRates = await initializeCurrency();
      setRates(exchangeRates);
    }
    fetchRates();
  }, []);

  //render
  const wholeNumber = useMemo(() => {
    if (settings.length === 0) return;
    if (!rates) return Number(settings[0].difference);
    const currency = selectedLanguage === "en" ? "USD" : "JPY";
    const displayPrice = rates
      ? convertCurrency(Number(settings[0].difference), currency, rates)
      : Number(settings[0].difference);
    return formatWholeCurrency(Number(displayPrice), currency, rates);
  }, [selectedLanguage, settings, rates]);
  return (
    <>
      <nav>
        <div className="upper-nav-con">
          <span className="upper-nav-text">
            {selectedLanguage === "ja" ? wholeNumber : ""}
            {languages[selectedLanguage].upperNavText}
          </span>
          <ul>
            <li className="mobile-nav-opt">
              <Link to="/">{languages[selectedLanguage].help}</Link>
            </li>
            <li className="mobile-nav-opt">
              <Link to="/">{languages[selectedLanguage].trackOrder}</Link>
            </li>
            <li>
              <div className="language-selector">
                <label for="language" className="sr-only">
                  Select language
                </label>

                <select
                  id="language"
                  name="language"
                  value={selectedLanguage}
                  onChange={(e) => handleLanguageChange(e.target.value)}
                >
                  {/* <option value="" className="language-display">
                    {selectedLanguage === "en" ? "ENG" : "JAP"}
                  </option> */}
                  <option value="en">
                    {languages[selectedLanguage].english}
                  </option>
                  <option value="ja">
                    {languages[selectedLanguage].japanese}
                  </option>
                </select>
              </div>
            </li>
          </ul>
        </div>
        <div className="lower-nav-con">
          <div className="burger-menu-icon">
            <button
              id="burger-btn"
              className="burger-menu-btn"
              title="burger-button"
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
          <div className="web-logo-con">
            <h1>LUXURIA</h1>
          </div>
          <ul className="nav-links">
            <li className="menu-user-icon">
              <button type="button" className="user-icon-btn">
                <img
                  src="./images/nav/user-svgrepo-com.svg"
                  alt="user-icon"
                  className="nav-user-icon"
                />
              </button>
            </li>
            <li>
              <Link to="/">{languages[selectedLanguage].navigationNew}</Link>
            </li>
            <li>
              <Link to="/">{languages[selectedLanguage].navigationShop}</Link>
            </li>
            <li>
              <Link to="/">{languages[selectedLanguage].navigationStyles}</Link>
            </li>
            <li>
              <Link to="/">{languages[selectedLanguage].navigationAbout}</Link>
            </li>
          </ul>
          <div className="search-info-con">
            <form className="search" role="search">
              <input
                type="search"
                name="search"
                placeholder="Search..."
                aria-label="Search products"
              />
              <button type="submit" aria-label="Search">
                <img
                  src="./images/nav/magnifying-glass-backup-svgrepo-com.svg"
                  alt="search-icon"
                />
              </button>
            </form>
            <div className="heart-con">
              <button type="button" className="show-liked-items">
                <img
                  src="./images/nav/heart-svgrepo-com.svg"
                  alt="heart-icon"
                />
                <span className="likes-cnt"></span>
              </button>
            </div>
            <div className="cart-con">
              <button type="button" id="to-cart">
                <img src="./images/nav/bag-svgrepo-com.svg" alt="cart-icon" />
                <span className="cart-cnt"></span>
              </button>
            </div>
            <div className="user-con">
              <button type="button" className="user-icon-btn">
                <img
                  src="./images/nav/user-svgrepo-com.svg"
                  alt="user-icon"
                  className="nav-user-icon"
                />
              </button>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}

export default Navigation;
