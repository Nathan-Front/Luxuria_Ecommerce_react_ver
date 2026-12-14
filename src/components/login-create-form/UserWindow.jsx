import "./userWindow.css";
import { languages } from "../../scripts/translation";
function UserWindow({
  activeModal,
  loggedIn,
  closeModalHandler,
  selectedLanguage,
  logoutModalHandler,
  likedListModalHandler,
}) {
  return (
    <>
      <aside className={`user-window${activeModal ? " userWindow" : ""}`}>
        <button
          className="close-userWindow"
          type="button"
          onClick={closeModalHandler}
        >
          ×
        </button>
        <div className="logged-user">
          <div className="avatar-wrapper">
            <img
              src="./images/index/secondSection/mens.webp"
              alt="user-image"
              id="user-avatar"
              className="user-avatar"
            />

            <label for="avatarUpload" className="avatar-camera">
              <img
                src="./images/login-create/camera-svgrepo-com.svg"
                alt="camera-icon"
              />
            </label>

            <input type="file" id="avatarUpload" accept="image/*" />
          </div>
          <div>
            <span className="user-name">{`${loggedIn?.lastName}, ${loggedIn?.firstName}`}</span>
            <span className="user-email">{loggedIn?.email}</span>
          </div>
        </div>
        <ul className="settings-opt">
          <li>
            <img src="./images/nav/bag-svgrepo-com.svg" alt="user-icon" />
            <a href="./cart.html">{languages[selectedLanguage]?.userOrder}</a>
          </li>
          <li>
            <img src="./images/nav/heart-svgrepo-com.svg" alt="user-icon" />
            <button
              className="wish-list-button"
              onClick={likedListModalHandler}
            >
              {languages[selectedLanguage]?.userWish}
            </button>
          </li>
        </ul>
        <div className="logout-container">
          <img
            src="./images/login-create/logout-svgrepo-com.svg"
            alt="logout-icon"
          />
          <button type="button" className="logout" onClick={logoutModalHandler}>
            {languages[selectedLanguage]?.userLogoutBtn}
          </button>
        </div>
      </aside>
    </>
  );
}

export default UserWindow;
