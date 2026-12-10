import Navigation from "./components/navigation/Navigation.jsx";
import Footer from "./components/footer/Footer.jsx";
import ModalBackground from "./util/modalBackground.jsx";
import Home from "./components/index/Home.jsx";
import { Routes, HashRouter, Route } from "react-router-dom";
import { useState, useEffect } from "react";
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

  //close active modal
  const closeModalHandler = () => {
    setActiveModal(null);
  };

  //create account modal
  const createAccountModalHandler = () => {
    setActiveModal("create-account-modal");
  };

  //fetch liked list data
  const [fetchLike, setFetchLikes] = useState([]);
  useEffect(() => {
    async function fetchLikes() {
      try {
        if (!loggedIn) return [];
        const fetchDataArr = await fetchProductData({
          sheetName: "getLikedItems",
          dataKey: "retrieveWishlist",
          container: "",
          params: {
            userID: loggedIn.userID,
          },
        });
        //localStorage.setItem("likedProducts", JSON.stringify(fetchDataArr || []));
        setFetchLikes(fetchDataArr || []);
        //return fetchDataArr || [];
      } catch (error) {
        console.log("failed to fetch likes", error);
        return;
      }
    }
    fetchLikes();
  }, [loggedIn]);

  //add to liked list handlers
  /*  const [likedProducts, setLikedProducts] = useState(
    () => localStorage.getItem("likedProducts") || [],
  );
  const [likedList, setLikedList] = useState(null);
  useEffect(() => {
    async function saveLikesHandler() {
      try {
        if (!loggedIn || !loggedIn.userID) return;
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
        setLikedList(result);
        return result;
      } catch (error) {
        console.log("failed to update liked list", error);
        return null;
      }
    }
    saveLikesHandler();
  }, []);
 */
  //liked list modal handler
  const likedListModalHandler = () => {
    setActiveModal("liked-list-modal");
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
    setFetchLikes([]);
  };
  const cancelLogoutHandler = () => {
    setActiveModal(null);
  };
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
          fetchLike={fetchLike}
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
          fetchLike={fetchLike}
          products={products}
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
                loggedIn={loggedIn}
              />
            }
          ></Route>
        </Routes>
        <Footer selectedLanguage={selectedLanguage} />
      </HashRouter>
    </>
  );
}

export default App;
