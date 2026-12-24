import "./shopSecondSection.css";
import { languages } from "../../scripts/translation";
import { useEffect, useState, useRef, useMemo } from "react";
import CurrencyDisplay from "../../util/updateCurrecyDisplay.jsx";
import Pagination from "../../util/pagination.jsx";
import Loaders from "../../util/loaders.jsx";
import LoadersError from "../../util/loadersError.jsx";
function ShopSecondSection({
  selectedLanguage,
  products,
  likedProducts,
  addToLikedHandler,
  likedLoading,
  loader,
  loaderError,
  cartModalHandler,
}) {
  //for displaying of filter content
  const [showFilters, setShowFilters] = useState(false);
  const showFiltersHandler = () => {
    setShowFilters((prev) => !prev);
  };

  //display the category contents
  const [activeFilter, setActiveFilter] = useState(null);
  const showContentsHandler = (filterName) => {
    setActiveFilter((prev) => {
      if (window.innerWidth > 768) return;
      return prev === filterName ? null : filterName;
    });
  };

  //price filter render
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(200);
  const minSlider = useRef(null);
  const maxSlider = useRef(null);
  const minMaxPrice = () => {
    const min = Number(minSlider.current.value);
    const max = Number(maxSlider.current.value);
    if (min > max) {
      minSlider.current.value = max;
      setMinPrice(max);
      return;
    }
    setMinPrice(min);
    setMaxPrice(max);
  };
  const left = (minPrice / 200) * 100;
  const right = (maxPrice / 200) * 100;
  //useref to directly point out to specific element
  const tracker = useRef(null);
  useEffect(() => {
    if (!tracker.current) return;
    tracker.current.style.background = `
    linear-gradient(
      to right,
      #B8963E ${left}%,
      #657153 ${left}%,
      #657153 ${right}%,
      #B8963E ${right}%
    )
  `;
  }, [left, right]);

  const [category, setCategory] = useState([]);
  const [feature, setFeature] = useState("all");
  const cardsPerPage = 12; //max 12 product per page
  const [currentPage, setCurrentPage] = useState(1);
  //category filter handler
  const categoryHandler = (value, checked) => {
    setCategory((prev) =>
      checked ? [...prev, value] : prev.filter((item) => item !== value),
    );
    setCurrentPage(1);
  };

  //category filter handler
  const featureHandler = (e) => {
    const selectedFeature = e.target.value;
    setFeature(selectedFeature);
    setCurrentPage(1);
  };
  //new product array after filtering
  const filteredProducts = products.filter((item) => {
    const categoryMatch =
      category.length === 0 || category.includes(item.category);
    const price = Number(item.price);
    const priceMatch = price >= minPrice && price <= maxPrice;
    const featureMatch = feature === "all" || item.condition === feature;
    return categoryMatch && priceMatch && featureMatch;
  });

  //pagination
  const totalPage = Math.ceil(filteredProducts.length / cardsPerPage); //compute total page
  //get products per page
  const productPerPage = useMemo(() => {
    const reversedProducts = [...filteredProducts].reverse(); //do reverse here
    const start = (currentPage - 1) * cardsPerPage;
    const end = start + cardsPerPage;
    return reversedProducts.slice(start, end);
  }, [filteredProducts, currentPage]);
  //onClick change page
  const handlePageChange = (page) => {
    setCurrentPage(page);
    document.querySelector(".shop-second-sec")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  //display counters
  const startCount =
    filteredProducts.length === 0 ? 0 : (currentPage - 1) * cardsPerPage + 1;
  const endCount = Math.min(
    currentPage * cardsPerPage,
    filteredProducts.length,
  );

  //reset filters
  const resetFiltersHandler = () => {
    setCategory([]);
    setMinPrice(0);
    setMaxPrice(200);
    setFeature("all");
    setCurrentPage(1);
  };

  return (
    <>
      <section className="shop-second-sec">
        <aside className="aside">
          <div className="reset-filters-con">
            <img
              src="./images/shop/secondSection/filter-options.svg"
              alt="filter-options"
              className="display-filter-tablet"
              onClick={showFiltersHandler}
            />
            <h4
              className={
                selectedLanguage === "en" ? "filter-title" : "filter-title-ja"
              }
            >
              {languages[selectedLanguage]?.filter}
            </h4>
            <button
              type="button"
              className={
                selectedLanguage === "en" ? "reset-filter" : "reset-filter-ja"
              }
              onClick={resetFiltersHandler}
            >
              {languages[selectedLanguage]?.clearAll}
            </button>
          </div>
          <div
            className={`category-fieldset-con filter-tablet ${showFilters ? "displayFilter" : ""}`}
          >
            <div
              className="filter-titles"
              onClick={() => showContentsHandler("category-filter")}
            >
              <h4
                className={
                  selectedLanguage === "en" ? "filter-title" : "filter-title-ja"
                }
              >
                {languages[selectedLanguage]?.category}
              </h4>
              <img
                src="./images/shop/secondSection/arrow-down.svg"
                alt="arrow-icon"
                className={`filters-arrow ${activeFilter === "category-filter" ? "rotate-arrow" : ""}`}
              />
            </div>

            <fieldset
              className={`category-fieldset hide-select-cont ${activeFilter === "category-filter" ? "activeFilterOpt" : ""}`}
            >
              <label>
                <input
                  type="checkbox"
                  name="category"
                  value="men"
                  checked={category.includes("men")}
                  onChange={(e) =>
                    categoryHandler(e.target.value, e.target.checked)
                  }
                />
                <span>{languages[selectedLanguage]?.filterMen}</span>
              </label>
              <label>
                <input
                  type="checkbox"
                  name="category"
                  value="women"
                  checked={category.includes("women")}
                  onChange={(e) =>
                    categoryHandler(e.target.value, e.target.checked)
                  }
                />
                <span>{languages[selectedLanguage]?.filterWomen}</span>
              </label>
              <label>
                <input
                  type="checkbox"
                  name="category"
                  value="dress"
                  checked={category.includes("dress")}
                  onChange={(e) =>
                    categoryHandler(e.target.value, e.target.checked)
                  }
                />
                <span>{languages[selectedLanguage]?.filterDresses}</span>
              </label>
              <label>
                <input
                  type="checkbox"
                  name="category"
                  value="tops"
                  checked={category.includes("tops")}
                  onChange={(e) =>
                    categoryHandler(e.target.value, e.target.checked)
                  }
                />
                <span>{languages[selectedLanguage]?.filterTops}</span>
              </label>
              <label>
                <input
                  type="checkbox"
                  name="category"
                  value="bags"
                  checked={category.includes("bags")}
                  onChange={(e) =>
                    categoryHandler(e.target.value, e.target.checked)
                  }
                />
                <span>{languages[selectedLanguage]?.filterBags}</span>
              </label>
              <label>
                <input
                  type="checkbox"
                  name="category"
                  value="accessory"
                  checked={category.includes("accessory")}
                  onChange={(e) =>
                    categoryHandler(e.target.value, e.target.checked)
                  }
                />
                <span>{languages[selectedLanguage]?.filterAccessories}</span>
              </label>
            </fieldset>
          </div>
          <div
            className={`price-sliders-con filter-tablet ${showFilters ? "displayFilter" : ""}`}
          >
            <div
              className="filter-titles"
              onClick={() => showContentsHandler("price-filter")}
            >
              <h4
                className={
                  selectedLanguage === "en" ? "filter-title" : "filter-title-ja"
                }
              >
                {languages[selectedLanguage]?.filterPriceRange}
              </h4>
              <img
                src="./images/shop/secondSection/arrow-down.svg"
                alt="arrow-icon"
                className={`filters-arrow ${activeFilter === "price-filter" ? "rotate-arrow" : ""}`}
              />
            </div>

            <div
              className={`price-sliders hide-select-cont ${activeFilter === "price-filter" ? "activeFilterOpt" : ""}`}
            >
              <div className="price-filter">
                <span className="price-values">
                  <span id="min-value">
                    <CurrencyDisplay
                      amount={Math.round(minPrice)}
                      language={selectedLanguage}
                      wholeNumber={true}
                    />
                  </span>
                </span>
                <span className="price-values">
                  <span id="max-value">
                    <CurrencyDisplay
                      amount={Math.round(maxPrice)}
                      language={selectedLanguage}
                      wholeNumber={true}
                    />
                  </span>
                </span>
              </div>

              <div className="range-slider">
                <div className="slider-tracker" ref={tracker}></div>
                <input
                  type="range"
                  id="min-price"
                  min="0"
                  max="199"
                  value={minPrice}
                  aria-label="min-price"
                  ref={minSlider}
                  onChange={minMaxPrice}
                />
                <input
                  type="range"
                  id="max-price"
                  min="1"
                  max="200"
                  value={maxPrice}
                  aria-label="max-price"
                  ref={maxSlider}
                  onChange={minMaxPrice}
                />
              </div>
            </div>
          </div>
          <div
            className={`feature-con filter-tablet ${showFilters ? "displayFilter" : ""}`}
          >
            <div
              className="filter-titles"
              onClick={() => showContentsHandler("features-filter")}
            >
              <h4
                className={
                  selectedLanguage === "en" ? "filter-title" : "filter-title-ja"
                }
              >
                {languages[selectedLanguage]?.filterFeatures}
              </h4>
              <img
                src="./images/shop/secondSection/arrow-down.svg"
                alt="arrow-icon"
                className={`filters-arrow ${activeFilter === "features-filter" ? "rotate-arrow" : ""}`}
              />
            </div>
            <div
              className={`sort-by hide-select-cont ${activeFilter === "features-filter" ? "activeFilterOpt" : ""}`}
            >
              <label for="features">
                {languages[selectedLanguage]?.filterSortBy}
              </label>
              <select
                name="feature"
                id="features"
                value={feature}
                onChange={featureHandler}
              >
                <option value="all">
                  {languages[selectedLanguage]?.filterSortByDefault}
                </option>
                <option value="new">
                  {languages[selectedLanguage]?.filterSortByNew}
                </option>
                <option value="best-seller">
                  {languages[selectedLanguage]?.filterSortByBestSeller}
                </option>
                <option value="sale">
                  {languages[selectedLanguage]?.filterSortBySale}
                </option>
              </select>
            </div>
          </div>
        </aside>
        <article className="shop-article-section">
          <p>
            <span>{languages[selectedLanguage]?.countShowing}</span>
            <span className="start-count">{startCount}</span> -{" "}
            <span className="end-count">{endCount}</span>
            <span>{` ${languages[selectedLanguage]?.countOutOF}`}</span>
            <span className="total-count">{` ${filteredProducts.length}`}</span>
            <span>{languages[selectedLanguage]?.countTotalJA}</span>
          </p>
          {loader && <Loaders />}
          {loaderError && <LoadersError selectedLanguage={selectedLanguage} />}
          {!loader && !loaderError && (
            <>
              <ul className="products-lists">
                {productPerPage.map((item, index) => (
                  <li
                    key={item.No}
                    className={`${likedLoading === "all" || likedLoading === String(item.No) ? "shop-loading" : ""}`}
                    style={{
                      animationDelay: `${index * 0.05}s`,
                    }}
                  >
                    {item.condition &&
                      (item.condition ? (
                        <span className={`condition-tag ${item.condition}`}>
                          {item.condition}
                        </span>
                      ) : (
                        ""
                      ))}
                    <div className="heart-cont">
                      <img
                        src={
                          likedProducts.includes(String(item.No))
                            ? "./images/nav/heart-alt-svgrepo-com.svg"
                            : "./images/nav/heart-svgrepo-com.svg"
                        }
                        alt="heart-icon"
                        className="shop-liked-product"
                        loading="lazy"
                        onClick={() => addToLikedHandler(item.No)}
                      />
                    </div>
                    <img
                      src={`./images/shop/secondSection/${item.articleImg}.webp`}
                      alt={item.articleAlt}
                      className="article-image"
                    />
                    <span
                      className={
                        selectedLanguage === "en"
                          ? "article-title"
                          : "article-title-jp"
                      }
                    >
                      {selectedLanguage === "en"
                        ? item.article
                        : item.articleJA}
                    </span>
                    <span
                      className={
                        selectedLanguage === "en"
                          ? "article-price"
                          : "article-price-jp"
                      }
                      data-original-price={item.price}
                    >
                      <CurrencyDisplay
                        amount={Math.round(item.price)}
                        language={selectedLanguage}
                        wholeNumber={false}
                      />
                    </span>
                    <button
                      type="button"
                      className="add-to-cart"
                      onClick={() => cartModalHandler(item.No)}
                    >
                      <img
                        src="./images/shop/secondSection/cart-bag.svg"
                        alt="cart"
                      />
                    </button>
                  </li>
                ))}
              </ul>
              <Pagination
                currentPage={currentPage}
                totalPage={totalPage}
                clickPageChange={handlePageChange}
              />
            </>
          )}
        </article>
      </section>
    </>
  );
}

export default ShopSecondSection;
