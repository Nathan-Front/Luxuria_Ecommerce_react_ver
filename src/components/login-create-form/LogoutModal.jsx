import "./logoutModal.css";
import { languages } from "../../scripts/translation";
function LogoutModal({
  selectedLanguage,
  activeModal,
  logoutHandler,
  cancelLogoutHandler,
}) {
  return (
    <>
      <div className={`logout-modal${activeModal ? " logoutModal" : ""}`}>
        <img
          src="./images/login-create/logout-svgrepo-com.svg"
          alt="logout-icon"
        />
        <p>{languages[selectedLanguage]?.userLogoutText}</p>
        <div>
          <button
            type="button"
            className="cancel-logout"
            onClick={cancelLogoutHandler}
          >
            {languages[selectedLanguage]?.userLogoutCancel}
          </button>
          <button
            type="button"
            className="confirm-logout"
            onClick={logoutHandler}
          >
            {languages[selectedLanguage]?.userLogoutYes}
          </button>
        </div>
      </div>
    </>
  );
}

export default LogoutModal;
