import Navigation from "./components/navigation/Navigation.jsx";
import Footer from "./components/footer/Footer.jsx";
import ModalBackground from "./util/modalBackground.jsx";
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

  //logout modal handler
  const logoutModalHandler = () => {
    setActiveModal("logout-modal");
  };
  //logout handler
  const logoutHandler = () => {
    setActiveModal(null);
    localStorage.removeItem("loggedIn");
    localStorage.removeItem("savedUser");
    setLoggedUser("./images/nav/user-svgrepo-com.svg");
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
        />
        <ModalBackground
          activeModal={activeModal}
          setActiveModal={setActiveModal}
          selectedLanguage={selectedLanguage}
          setLoggedUser={setLoggedUser}
          setLoggedIn={setLoggedIn}
          createAccountModalHandler={createAccountModalHandler}
          closeModalHandler={closeModalHandler}
          logoutModalHandler={logoutModalHandler}
          logoutHandler={logoutHandler}
          cancelLogoutHandler={cancelLogoutHandler}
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
