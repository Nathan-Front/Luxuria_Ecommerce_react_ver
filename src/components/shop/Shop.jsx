import ShopFirstSection from "./ShopFirstSection.jsx";
import { useState, useEffect } from "react";
import { fetchProductData } from "../../scripts/fetchProducts.js";
function Shop({ selectedLanguage }) {
  const [firstSection, setFirstSection] = useState([]);
  useEffect(() => {
    async function fetchShopHeroCont() {
      const fetchDataArr = await fetchProductData({
        sheetName: "shopHero",
        dataKey: "shopHero",
        container: "",
      });
      if (fetchDataArr.length === 0) return;
      console.log("shop hero", fetchDataArr);
      setFirstSection(fetchDataArr);
    }
    fetchShopHeroCont();
  }, []);
  return (
    <>
      <ShopFirstSection
        selectedLanguage={selectedLanguage}
        firstSection={firstSection}
      />
    </>
  );
}

export default Shop;
