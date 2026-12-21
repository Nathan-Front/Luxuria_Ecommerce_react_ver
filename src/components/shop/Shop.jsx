import ShopFirstSection from "./ShopFirstSection.jsx";
import ShopSecondSection from "./ShopSecondSection.jsx";
import { useState, useEffect, useRef } from "react";
import { useSearchParams } from "react-router-dom";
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

  //search params
  const [searchParams, setSearchParams] = useSearchParams();
  const openCartOfLikedProduct = searchParams.get("addProduct");
  //use ref to set searched params flag preventing duplicate renderings
  const processedProduct = useRef(null);

  useEffect(() => {
    if (!openCartOfLikedProduct || !products.length) return;
    if (processedProduct.current === openCartOfLikedProduct) return;
    const addItem = products.find(
      (item) => Number(item.No) === Number(openCartOfLikedProduct),
    );
    if (!addItem) return;
    processedProduct.current = openCartOfLikedProduct; //set the flag to be true
    cartModalHandler(addItem.No);
    const params = new URLSearchParams(searchParams);
    params.delete("addProduct");
    setSearchParams(params, { replace: true });
  }, [
    openCartOfLikedProduct,
    products,
    cartModalHandler,
    searchParams,
    setSearchParams,
  ]);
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
