import CartFirstSection from "./CartFirstSection";
import { fetchProductData } from "../../scripts/fetchProducts";
import { useState, useEffect } from "react";

function Cart({
  selectedLanguage,
  loader,
  setLoader,
  loaderError,
  setLoaderError,
}) {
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
  return (
    <>
      <CartFirstSection
        selectedLanguage={selectedLanguage}
        cartHero={cartHero}
        loader={loader}
        loaderError={loaderError}
      />
    </>
  );
}

export default Cart;
