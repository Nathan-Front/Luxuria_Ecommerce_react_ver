import CartFirstSection from "./CartFirstSection";
import CartSecondSection from "./CartSecondSection";
import { fetchProductData } from "../../scripts/fetchProducts";
import { useState, useEffect } from "react";

function Cart({
  selectedLanguage,
  newCart,
  loader,
  setLoader,
  loaderError,
  setLoaderError,
  products,
  settings,
  loggedIn,
  syncUserCart,
  tempStorage,
  setTempStorage,
}) {
  //cart hero
  const [cartHero, setCartHero] = useState([]);
  useEffect(() => {
    const fetchCartHero = async () => {
      try {
        setLoader(true);
        const fetchDataArr = await fetchProductData({
          sheetName: "cartHero",
          dataKey: "cartHero",
          container: "",
        });
        if (fetchDataArr.length === 0) return;
        setCartHero(fetchDataArr);
      } catch (error) {
        console.log("Failed to fetch cart hero content", error);
        setLoaderError(true);
        return;
      } finally {
        setLoader(false);
      }
    };
    fetchCartHero();
  }, [setLoader, setCartHero, setLoaderError]);

  /*  const [fetchCart, setFetchCart] = useState([]);
  useEffect(() => {
    const fetchSummaryData = async () => {
      setLoader(true);
      try {
        const fetchDataArr = await fetchProductData({
          sheetName: "shop-articles",
          dataKey: "products",
          container: "",
        });
        if (fetchDataArr.length === 0) return;
        setFetchCart(fetchDataArr);
      } catch (error) {
        console.log("Failed to fetch cart summary", error);
        setLoaderError(true);
      } finally {
        setLoader(false);
      }
    };
    fetchSummaryData();
  }, [setLoader, setLoaderError]); */
  return (
    <>
      <CartFirstSection
        selectedLanguage={selectedLanguage}
        cartHero={cartHero}
        loader={loader}
        loaderError={loaderError}
      />
      <CartSecondSection
        selectedLanguage={selectedLanguage}
        products={products}
        newCart={newCart}
        settings={settings}
        loggedIn={loggedIn}
        syncUserCart={syncUserCart}
        tempStorage={tempStorage}
        setTempStorage={setTempStorage}
      />
    </>
  );
}

export default Cart;
