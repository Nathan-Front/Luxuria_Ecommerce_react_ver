import Navigation from "./components/navigation/Navigation.jsx";
import Footer from "./components/footer/Footer.jsx";
import Home from "./components/index/Home.jsx";
import { Routes, HashRouter, Route } from "react-router-dom";
import { useState, useEffect } from "react";
import { fetchProductData } from "./scripts/fetchProducts.js";
function App() {
  //select language
  const [selectedLanguage, setSelectedLanguage] = useState(
    () => localStorage.getItem("language") || "en",
  );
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

  return (
    <>
      <HashRouter>
        <Navigation
          selectedLanguage={selectedLanguage}
          setSelectedLanguage={setSelectedLanguage}
          settings={settings}
        />
        <Routes>
          <Route
            path="/"
            element={
              <Home selectedLanguage={selectedLanguage} settings={settings} />
            }
          ></Route>
        </Routes>
        <Footer selectedLanguage={selectedLanguage} />
      </HashRouter>
    </>
  );
}

export default App;
