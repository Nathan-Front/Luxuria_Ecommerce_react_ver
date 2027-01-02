import Navigation from "./components/navigation/Navigation.jsx";
import Footer from "./components/footer/Footer.jsx";
import ModalBackground from "./util/modalBackground.jsx";
import Home from "./components/index/Home.jsx";
import Shop from "./components/shop/Shop.jsx";
import Cart from "./components/cart/Cart.jsx";
import Checkout from "./components/checkout/Checkout.jsx";
import Styles from "./components/styles/Styles.jsx";
import Occasions from "./components/occasions/Occasions.jsx";
import Guides from "./components/guides/Guides.jsx";
import About from "./components/about/About.jsx";
import { Routes, HashRouter, Route } from "react-router-dom";
import { useState, useEffect, useRef, useMemo } from "react";
import { fetchProductData } from "./scripts/fetchProducts.js";
import { languages } from "./scripts/translation.js";
import { GOOGLE_APPS_SCRIPT_URL } from "./scripts/index.js";
import UpdatingLoader from "./util/updatingLoader.jsx";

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

  //Delete liked item from list handler/when opening cart modal from wishlist
  const deleteLikedItemHandler = async (productId, fromWishList = false) => {
    const id = String(productId);
    if (!loggedIn?.loggedIn) return;
    setLikedLoading(String(productId));
    // Create the updated array
    const updatedLiked = likedProducts.filter((item) => item !== id);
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

      if (!fromWishList) {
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

  //cart modal handler
  const [selectedColor, setSelectedColor] = useState("");
  const [cartOptModal, setCartOptModal] = useState(null);
  const [selectedImage, setSelectedImage] = useState("");
  const [colorArr, setColorArr] = useState([]);
  const cartModalHandler = (productId) => {
    const addItem = [...products].find(
      (item) => Number(item.No) === Number(productId),
    );
    if (!addItem) return;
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

  //temporary cart storage
  const [tempStorage, setTempStorage] = useState(() => {
    return JSON.parse(localStorage.getItem("luxuriaTemp")) || [];
  });
  //cart counter
  const [cartCount, setCartCount] = useState(0);

  //sync user cart
  const shouldCloseModal = useRef(false);
  const setShouldCloseModal = (value) => {
    shouldCloseModal.current = value;
  };
  const [updateLoader, setUpdateLoader] = useState(false);
  const syncUserCart = async (userID, mergedCart, closeModal = false) => {
    if (closeModal) {
      setShouldCloseModal(false);
    }
    try {
      if (closeModal) {
        setUpdateLoader(true);
      }
      const cartData = mergedCart.map((item) => ({
        article_ID: item.No,
        article_Color: item.color || "-",
        article_Size: item.size || "-",
        article_Quantity: Number(item.quantity),
        article_Image: item.articleImg || "",
        article_Name: item.imageName || "",
      }));
      const response = await fetch(GOOGLE_APPS_SCRIPT_URL, {
        method: "POST",
        body: JSON.stringify({
          formType: "userCartCont",
          userID,
          cart: cartData,
        }),
      });
      const result = await response.json();
      if (!result.success) {
        throw new Error(
          result.message || alert(languages[selectedLanguage]?.cantAddError),
        );
      }
      return true;
    } catch (error) {
      console.error("Cart synchronization failed:", error);
      alert(languages[selectedLanguage]?.cantAddError);
    } finally {
      setUpdateLoader(false);
    }
  };

  //merge cart handler
  const mergeCarts = (savedCart, guestCart) => {
    //Copies of the items already saved in the user's account
    const mergedCart = savedCart.map((item) => ({ ...item }));
    guestCart.forEach((guestItem) => {
      const existingItem = mergedCart.find(
        (item) =>
          String(item.No) === String(guestItem.No) &&
          (item.color || "-") === (guestItem.color || "-") &&
          (item.size || "-") === (guestItem.size || "-"),
      );
      if (existingItem) {
        //If same item add quantity
        existingItem.quantity =
          Number(existingItem.quantity) + Number(guestItem.quantity);
      } else {
        //Add to merge cart if new item
        mergedCart.push({ ...guestItem });
      }
    });
    return mergedCart;
  };
  //merge user cart and guess cart after login
  const mergeUserCartAfterLogin = async (userID, guestCart) => {
    try {
      setUpdateLoader(true);
      //const localCart = JSON.parse(localStorage.getItem("luxuriaTemp") || "[]");
      if (!tempStorage.length) return;
      //const cartOwner = localStorage.getItem("luxuriaCartOwner");
      // Only merge guest cart items
      //const guestCart = cartOwner ? [] : tempStorage;
      // Retrieve the user's saved cart.
      const response = await fetch(GOOGLE_APPS_SCRIPT_URL, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain",
        },
        body: JSON.stringify({
          formType: "get-cart-content",
          userID: userID,
        }),
      });
      const result = await response.json();
      if (!result.success) {
        throw new Error(result.message || "Could not retrieve saved cart.");
      }
      const savedCart = result.cart || [];
      // Merge only genuine guest items with the saved account cart.
      const mergedCart = mergeCarts(savedCart, guestCart);
      // Save the final cart.
      await syncUserCart(userID, mergedCart, true);
      // Update localStorage and identify its owner.
      setTempStorage(mergedCart);
      localStorage.setItem("luxuriaTemp", JSON.stringify(mergedCart));
      localStorage.setItem("luxuriaCartOwner", userID);
      const totalCnt = mergedCart.reduce(
        (total, item) => total + Number(item.quantity),
        0,
      );
      setCartCount(mergedCart.length > 0 ? totalCnt : 0);
      return mergedCart;
    } catch (error) {
      console.error("Cart merge failed:", error);
      throw error;
    } finally {
      setUpdateLoader(false);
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
    localStorage.removeItem("luxuriaCartOwner");
    setLoggedIn(null);
    setLoggedUser("./images/nav/user-svgrepo-com.svg");
    setActiveModal(null);
    setTempStorage([]);
    setLikedProducts([]);
    window.location.hash = "/";
  };
  const cancelLogoutHandler = () => {
    setActiveModal(null);
  };
  //liked list modal handler
  const likedListModalHandler = () => {
    setActiveModal("liked-list-modal");
  };

  //cart summary
  const newCart = useMemo(() => {
    if (!products.length || !tempStorage.length) return [];
    return tempStorage
      .map((cartItem) => {
        const product = products.find(
          (item) => String(item.No) === String(cartItem.No),
        );
        if (!product) {
          console.log(`No product found for ID: ${cartItem.No}`);
          return null;
        }
        return {
          ...product,
          ...cartItem,
        };
      })
      .filter(Boolean); //removes falsy values keeps everything true/false only
  }, [products, tempStorage]);
  //cart summary calculations
  const renderCosts = useMemo(() => {
    const subtotal = tempStorage.reduce((total, storeItem) => {
      const foundItem = products.find(
        (item) => String(item.No) === String(storeItem.No),
      );
      if (!foundItem) return total;
      return total + Number(foundItem.price) * Number(storeItem.quantity);
    }, 0);
    const displayDelFee =
      subtotal === 0
        ? 0
        : subtotal > Number(settings[0]?.difference)
          ? 0
          : Number(settings[0]?.shippingFee);
    const displayTax = subtotal * Number(settings[0]?.taxFee || 0);
    const displayTotal = subtotal + displayTax + displayDelFee;
    return {
      subtotal,
      displayDelFee,
      displayTax,
      displayTotal,
    };
  }, [products, settings, tempStorage]);
  return (
    <>
      <HashRouter>
        {updateLoader && <UpdatingLoader selectedLanguage={selectedLanguage} />}
        <Navigation
          selectedLanguage={selectedLanguage}
          setSelectedLanguage={setSelectedLanguage}
          settings={settings}
          setLoggedIn={setLoggedIn}
          loginHandler={loginHandler}
          loggedUser={loggedUser}
          likedListModalHandler={likedListModalHandler}
          likedProducts={likedProducts}
          cartCount={cartCount}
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
          tempStorage={tempStorage}
          setTempStorage={setTempStorage}
          setCartCount={setCartCount}
          syncUserCart={syncUserCart}
          updateLoader={updateLoader}
          setShouldCloseModal={setShouldCloseModal}
          mergeUserCartAfterLogin={mergeUserCartAfterLogin}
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
          <Route
            path="/Cart"
            element={
              <Cart
                selectedLanguage={selectedLanguage}
                newCart={newCart}
                renderCosts={renderCosts}
                loader={loader}
                setLoader={setLoader}
                loaderError={loaderError}
                setLoaderError={setLoaderError}
                loggedIn={loggedIn}
                syncUserCart={syncUserCart}
                tempStorage={tempStorage}
                setTempStorage={setTempStorage}
              />
            }
          />
          <Route
            path="/Checkout"
            element={
              <Checkout
                selectedLanguage={selectedLanguage}
                newCart={newCart}
                renderCosts={renderCosts}
                settings={settings}
                products={products}
                tempStorage={tempStorage}
                setActiveModal={setActiveModal}
              />
            }
          />
          <Route
            path="/Styles"
            element={
              <Styles
                selectedLanguage={selectedLanguage}
                loader={loader}
                setLoader={setLoader}
                loaderError={loaderError}
                setLoaderError={setLoaderError}
              />
            }
          />
          <Route
            path="/Occasions"
            element={
              <Occasions
                selectedLanguage={selectedLanguage}
                loader={loader}
                setLoader={setLoader}
                loaderError={loaderError}
                setLoaderError={setLoaderError}
              />
            }
          />
          <Route
            path="/Guides"
            element={
              <Guides
                selectedLanguage={selectedLanguage}
                loader={loader}
                setLoader={setLoader}
                loaderError={loaderError}
                setLoaderError={setLoaderError}
              />
            }
          />
          <Route
            path="/About"
            element={
              <About
                selectedLanguage={selectedLanguage}
                loader={loader}
                setLoader={setLoader}
                loaderError={loaderError}
                setLoaderError={setLoaderError}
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
