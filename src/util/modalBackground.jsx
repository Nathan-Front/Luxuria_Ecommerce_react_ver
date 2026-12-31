import Login from "../components/login-create-form/Login.jsx";
import CreateAccountModal from "../components/login-create-form/CreateAccountModal.jsx";
import UserWindow from "../components/login-create-form/UserWindow.jsx";
import LogoutModal from "../components/login-create-form/LogoutModal.jsx";
import LikedModal from "../components/navigation/LikedModal.jsx";
import CartModal from "../components/shop/CartModal.jsx";
import PaymentSuccessUI from "./paymentSuccessUI.jsx";
import { useEffect } from "react";
function ModalBackground({
  activeModal,
  setActiveModal,
  selectedLanguage,
  setLoggedUser,
  loggedIn,
  setLoggedIn,
  createAccountModalHandler,
  closeModalHandler,
  logoutModalHandler,
  logoutHandler,
  cancelLogoutHandler,
  likedProducts,
  setFetchLikes,
  products,
  deleteLikedItemHandler,
  likedLoading,
  likedListModalHandler,
  colorArr,
  cartOptModal,
  selectedColor,
  setSelectedColor,
  selectedImage,
  setSelectedImage,
  tempStorage,
  setTempStorage,
  setCartCount,
  syncUserCart,
  updateLoader,
  setShouldCloseModal,
  mergeUserCartAfterLogin,
  addToCarLikedItemHandler,
}) {
  // Prevent background scrolling when modal is open
  useEffect(() => {
    if (activeModal) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    //need this to reset when globalAuth is closed/removed
    return () => {
      document.body.style.overflow = "";
    };
  }, [activeModal]);
  return (
    <>
      <div
        id="auth-modals"
        className={`auth-overlay${activeModal ? " authOpen" : ""}`}
      >
        <Login
          activeModal={activeModal === "login-modal"}
          setActiveModal={setActiveModal}
          closeModalHandler={closeModalHandler}
          selectedLanguage={selectedLanguage}
          setLoggedUser={setLoggedUser}
          setLoggedIn={setLoggedIn}
          createAccountModalHandler={createAccountModalHandler}
          setFetchLikes={setFetchLikes}
          tempStorage={tempStorage}
          mergeUserCartAfterLogin={mergeUserCartAfterLogin}
        />
        <CreateAccountModal
          activeModal={activeModal === "create-account-modal"}
          setActiveModal={setActiveModal}
          selectedLanguage={selectedLanguage}
          closeModalHandler={closeModalHandler}
        />
        <UserWindow
          activeModal={activeModal === "user-window"}
          loggedIn={loggedIn}
          closeModalHandler={closeModalHandler}
          selectedLanguage={selectedLanguage}
          logoutModalHandler={logoutModalHandler}
          likedListModalHandler={likedListModalHandler}
        />
        <LogoutModal
          selectedLanguage={selectedLanguage}
          activeModal={activeModal === "logout-modal"}
          logoutHandler={logoutHandler}
          cancelLogoutHandler={cancelLogoutHandler}
        />
        <LikedModal
          selectedLanguage={selectedLanguage}
          activeModal={activeModal === "liked-list-modal"}
          closeModalHandler={closeModalHandler}
          likedProducts={likedProducts}
          products={products}
          deleteLikedItemHandler={deleteLikedItemHandler}
          likedLoading={likedLoading}
          addToCarLikedItemHandler={addToCarLikedItemHandler}
          setCartCount={setCartCount}
        />
        <CartModal
          selectedLanguage={selectedLanguage}
          activeModal={activeModal === "cart-modal"}
          closeModalHandler={closeModalHandler}
          colorArr={colorArr}
          cartOptModal={cartOptModal}
          products={products}
          selectedColor={selectedColor}
          setSelectedColor={setSelectedColor}
          selectedImage={selectedImage}
          setSelectedImage={setSelectedImage}
          loggedIn={loggedIn}
          tempStorage={tempStorage}
          setTempStorage={setTempStorage}
          setCartCount={setCartCount}
          syncUserCart={syncUserCart}
          updateLoader={updateLoader}
          setShouldCloseModal={setShouldCloseModal}
        />
        <PaymentSuccessUI
          activeModal={activeModal === "payment-success"}
          selectedLanguage={selectedLanguage}
          closeModalHandler={closeModalHandler}
        />
      </div>
    </>
  );
}

export default ModalBackground;
