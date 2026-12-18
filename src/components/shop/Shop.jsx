import ShopFirstSection from "./ShopFirstSection.jsx";
import ShopSecondSection from "./ShopSecondSection.jsx";
import { useState, useEffect } from "react";
import { fetchProductData } from "../../scripts/fetchProducts.js";
function Shop({
  selectedLanguage,
  products,
  likedProducts,
  addToLikedHandler,
  likedLoading,
  loader,
  setLoader,
  loaderError,
  setLoaderError,
  cartModalHandler,
}) {
  const [firstSection, setFirstSection] = useState([]);
  /* const [loader, setLoader] = useState(true);
  const [loaderError, setLoaderError] = useState(false); */
  useEffect(() => {
    async function fetchShopHeroCont() {
      setLoader(true);
      try {
        const fetchDataArr = await fetchProductData({
          sheetName: "shopHero",
          dataKey: "shopHero",
          container: "",
        });
        if (fetchDataArr.length === 0) return;
        setFirstSection(fetchDataArr);
      } catch (error) {
        console.log("failed to fetch hero content", error);
        setLoaderError(true);
        return;
      } finally {
        setLoader(false);
      }
    }
    fetchShopHeroCont();
  }, [setLoader, setLoaderError]);
  return (
    <>
      <ShopFirstSection
        selectedLanguage={selectedLanguage}
        firstSection={firstSection}
        loader={loader}
        loaderError={loaderError}
      />
      <ShopSecondSection
        selectedLanguage={selectedLanguage}
        products={products}
        likedProducts={likedProducts}
        addToLikedHandler={addToLikedHandler}
        likedLoading={likedLoading}
        loader={loader}
        loaderError={loaderError}
        cartModalHandler={cartModalHandler}
      />
    </>
  );
}

export default Shop;
