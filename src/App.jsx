import Navigation from "./components/navigation/Navigation.jsx";
import Footer from "./components/footer/Footer.jsx";
import ModalBackground from "./util/modalBackground.jsx";
import Home from "./components/index/Home.jsx";
import Shop from "./components/shop/Shop.jsx";
import { Routes, HashRouter, Route } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import { fetchProductData } from "./scripts/fetchProducts.js";
import { languages } from "./scripts/translation.js";
import { GOOGLE_APPS_SCRIPT_URL } from "./scripts/index.js";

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

  //fetch product and send data to related component
  const [products, setProducts] = useState([]);
  const [newArrivals, setNewArrivals] = useState([]);
  const [loader, setLoader] = useState(true);
  const [loaderError, setLoaderError] = useState(false);
  useEffect(() => {
    async function fetchNewArrivals() {
      try {
        setLoader(true);
        const fetchDataArr = await fetchProductData({
          sheetName: "shop-articles",
          dataKey: "products",
          container: "",
        });
        const newProducts = fetchDataArr
          .filter((item) => item.condition === "new")
          .reverse();
        setNewArrivals(newProducts);
        setProducts(fetchDataArr);
      } catch (error) {
        console.log("Error fetching new arrivals:", error);
        setLoaderError(true);
      } finally {
        setLoader(false);
      }
    }
    fetchNewArrivals();
  }, []);

  //retrieve logged in user
  const [loggedIn, setLoggedIn] = useState(
    JSON.parse(localStorage.getItem("loggedIn")),
  );

  //open active clicked modal
  const [activeModal, setActiveModal] = useState(null);
  const loginHandler = () => {
    if (!loggedIn || !loggedIn.loggedIn) {
      setActiveModal("login-modal");
    } else {
      setActiveModal("user-window");
    }
  };

  //for user icon color change when logged in
  const [loggedUser, setLoggedUser] = useState(() =>
    JSON.parse(localStorage.getItem("savedUser")),
  );
  //for updating wishist
  const updatedByClick = useRef(false);
  //wishlist loader
  const [likedLoading, setLikedLoading] = useState("all");
  //fetch liked list
  const [likedProducts, setLikedProducts] = useState(() => {
    const savedLikes = localStorage.getItem("likedProducts");
    return savedLikes ? JSON.parse(savedLikes) : [];
  });
  //update the localstorage
  useEffect(() => {
    localStorage.setItem("likedProducts", JSON.stringify(likedProducts));
  }, [likedProducts]);
  //fetch liked list data
  useEffect(() => {
    async function fetchLikes() {
      if (!loggedIn?.userID) {
        setLikedProducts([]);
        setLikedLoading(null);
        return;
      }
      try {
        setLikedLoading("all");
        const fetchDataArr = await fetchProductData({
          sheetName: "getLikedItems",
          dataKey: "retrieveWishlist",
          container: "",
          params: {
            userID: loggedIn.userID,
          },
        });
        setLikedProducts(fetchDataArr || []);
      } catch (error) {
        console.log("failed to fetch likes", error);
        return;
      } finally {
        setLikedLoading(null);
      }
    }
    fetchLikes();
  }, [loggedIn?.userID]);

  //add to liked list
  const addToLikedHandler = (productId) => {
    if (!loggedIn?.userID) {
      alert(languages[selectedLanguage]?.mustBeloggedLikeText);
      return;
    }
    updatedByClick.current = true;
    setLikedLoading(String(productId));
    setLikedProducts((prevLiked) => {
      const id = String(productId);
      return prevLiked?.includes(id)
        ? prevLiked?.filter((item) => item !== id)
        : [...prevLiked, id];
    });
  };

  useEffect(() => {
    if (!updatedByClick.current || !loggedIn?.userID) {
      return;
    }
    async function saveToLikedListHandler() {
      if (!loggedIn?.userID) {
        return;
      }
      try {
        const params = {
          formType: "liked-items",
          userID: loggedIn.userID,
          email: loggedIn.email,
          likedProducts,
        };
        const response = await fetch(GOOGLE_APPS_SCRIPT_URL, {
          method: "POST",
          body: JSON.stringify(params),
        });
        const result = await response.json();
        if (!result.success) {
          throw new Error(result.message || "Failed to update wishlist");
        }
        if (result.success) {
          alert(
            selectedLanguage === "en"
              ? result.message
              : languages.ja.likedDeleteSuccess,
          );
        }
      } catch (error) {
        console.log("failed to add to list", error);
      } finally {
        updatedByClick.current = false;
        setLikedLoading(null);
      }
    }
    saveToLikedListHandler();
  }, [likedProducts, loggedIn, selectedLanguage]);

  //Delete liked item from list handler
  const deleteLikedItemHandler = async (productId) => {
    const id = String(productId);
    if (!loggedIn?.loggedIn) return;
    setLikedLoading(String(productId));
    // Create the updated array
    const updatedLiked = likedProducts.filter((item) => item !== id);
    //setLikedProducts(id); //for immediate update of the list

    try {
      const params = {
        formType: "liked-items",
        userID: loggedIn.userID,
        email: loggedIn.email,
        likedProducts: updatedLiked,
      };
      const response = await fetch(GOOGLE_APPS_SCRIPT_URL, {
        method: "POST",
        body: JSON.stringify(params),
      });
      const result = await response.json();
      if (!result.success) {
        throw new Error(result.message || "Failed to update wishlist");
      }
      setLikedProducts(updatedLiked);
      if (result.success) {
        alert(
          selectedLanguage === "en"
            ? result.message
            : languages.ja.likedDeleteSuccess,
        );
      }
    } catch (error) {
      console.log("failed to delete item", error);
    } finally {
      setLikedLoading(null);
    }
  };

  //close active modal
  const closeModalHandler = () => {
    setActiveModal(null);
  };

  //create account modal
  const createAccountModalHandler = () => {
    setActiveModal("create-account-modal");
  };
  //logout modal handler
  const logoutModalHandler = () => {
    setActiveModal("logout-modal");
  };
  //logout handler
  const logoutHandler = () => {
    localStorage.removeItem("loggedIn");
    localStorage.removeItem("savedUser");
    setLoggedIn(null);
    setLoggedUser("./images/nav/user-svgrepo-com.svg");
    setActiveModal(null);
    //setFetchLikes([]);
    setLikedProducts([]);
  };
  const cancelLogoutHandler = () => {
    setActiveModal(null);
  };
  //liked list modal handler
  const likedListModalHandler = () => {
    setActiveModal("liked-list-modal");
  };
  //cart modal handler
  const [selectedColor, setSelectedColor] = useState("");
  const [cartOptModal, setCartOptModal] = useState(null);
  const [selectedImage, setSelectedImage] = useState("");
  const [colorArr, setColorArr] = useState([]);
  const cartModalHandler = (productId) => {
    const addItem = [...products].find(
      (item) => Number(item.No) === Number(productId),
    );
    const colors = addItem.color
      .split(",")
      .map((color) => color.trim().replaceAll('"', ""));

    const initialColor = colors[0] === "none" ? "" : colors[0];
    const baseName = String(addItem.articleImg ?? "").replace(/\.webp$/i, "");
    const imageSrc = initialColor
      ? `./images/shop/secondSection/articleOptions/${baseName}_${initialColor.replace(/\s+/g, "_")}.webp`
      : `./images/shop/secondSection/${baseName}.webp`;

    setSelectedColor(initialColor);
    setColorArr(colors);
    setSelectedImage(imageSrc);
    setCartOptModal(addItem);
    setActiveModal("cart-modal");
  };

  //cart modal options
  useEffect(() => {
    const openCartColors = () => {
      if (!cartOptModal) return;
      const colorArr = cartOptModal.color
        .split(",")
        .map((color) => color.trim().replaceAll('"', ""));
      setColorArr(colorArr);
    };
    openCartColors();
  }, [cartOptModal, products]);

  return (
    <>
      <HashRouter>
        <Navigation
          selectedLanguage={selectedLanguage}
          setSelectedLanguage={setSelectedLanguage}
          settings={settings}
          setLoggedIn={setLoggedIn}
          loginHandler={loginHandler}
          loggedUser={loggedUser}
          likedListModalHandler={likedListModalHandler}
          likedProducts={likedProducts}
        />
        <ModalBackground
          activeModal={activeModal}
          setActiveModal={setActiveModal}
          selectedLanguage={selectedLanguage}
          setLoggedUser={setLoggedUser}
          loggedIn={loggedIn}
          setLoggedIn={setLoggedIn}
          createAccountModalHandler={createAccountModalHandler}
          closeModalHandler={closeModalHandler}
          logoutModalHandler={logoutModalHandler}
          logoutHandler={logoutHandler}
          cancelLogoutHandler={cancelLogoutHandler}
          likedProducts={likedProducts}
          products={products}
          deleteLikedItemHandler={deleteLikedItemHandler}
          likedLoading={likedLoading}
          likedListModalHandler={likedListModalHandler}
          colorArr={colorArr}
          cartOptModal={cartOptModal}
          selectedColor={selectedColor}
          setSelectedColor={setSelectedColor}
          selectedImage={selectedImage}
          setSelectedImage={setSelectedImage}
        />
        <Routes>
          <Route
            path="/"
            element={
              <Home
                selectedLanguage={selectedLanguage}
                settings={settings}
                products={products}
                newArrivals={newArrivals}
                loader={loader}
                loaderError={loaderError}
                likedProducts={likedProducts}
                addToLikedHandler={addToLikedHandler}
                likedLoading={likedLoading}
              />
            }
          />
          <Route
            path="/Shop"
            element={
              <Shop
                selectedLanguage={selectedLanguage}
                products={products}
                likedProducts={likedProducts}
                addToLikedHandler={addToLikedHandler}
                likedLoading={likedLoading}
                loader={loader}
                setLoader={setLoader}
                loaderError={loaderError}
                setLoaderError={setLoaderError}
                cartModalHandler={cartModalHandler}
              />
            }
          />
        </Routes>
        <Footer selectedLanguage={selectedLanguage} />
      </HashRouter>
    </>
  );
}

export default App;
