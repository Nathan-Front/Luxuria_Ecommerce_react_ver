import Login from "../components/login-create-form/Login.jsx";
import UserWindow from "../components/login-create-form/UserWindow.jsx";
import LogoutModal from "../components/login-create-form/LogoutModal.jsx";
import { useEffect } from "react";
function ModalBackground({
  activeModal,
  setActiveModal,
  selectedLanguage,
  setLoggedUser,
  setLoggedIn,
  closeModalHandler,
  logoutModalHandler,
  logoutHandler,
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
        />
        <UserWindow
          activeModal={activeModal === "user-window"}
          closeModalHandler={closeModalHandler}
          selectedLanguage={selectedLanguage}
          logoutModalHandler={logoutModalHandler}
        />
        <LogoutModal
          selectedLanguage={selectedLanguage}
          activeModal={activeModal === "logout-modal"}
          logoutHandler={logoutHandler}
        />
      </div>
    </>
  );
}

export default ModalBackground;
