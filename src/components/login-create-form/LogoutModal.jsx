import "./logoutModal.css";
import { languages } from "../../scripts/translation";
function LogoutModal({ selectedLanguage, activeModal, logoutHandler }) {
  return (
    <>
      <div className={`logout-modal${activeModal ? " logoutModal" : ""}`}>
        <img
          src="./images/login-create/logout-svgrepo-com.svg"
          alt="logout-icon"
        />
        <p data-i18n="userLogoutText"></p>
        <div>
          <button type="button" className="cancel-logout">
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
