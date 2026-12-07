import Login from "../components/login-create-form/Login.jsx";
import { useEffect } from "react";
function ModalBackground({ loginModal, closeLogin, selectedLanguage }) {
  // Prevent background scrolling when modal is open
  useEffect(() => {
    if (loginModal) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    //need this to reset when globalAuth is closed/removed
    return () => {
      document.body.style.overflow = "";
    };
  }, [loginModal]);
  return (
    <>
      <div
        id="auth-modals"
        className={`auth-overlay${loginModal ? " authOpen" : ""}`}
      >
        {loginModal && (
          <Login
            loginModal={loginModal}
            closeLogin={closeLogin}
            selectedLanguage={selectedLanguage}
          />
        )}
      </div>
    </>
  );
}

export default ModalBackground;
