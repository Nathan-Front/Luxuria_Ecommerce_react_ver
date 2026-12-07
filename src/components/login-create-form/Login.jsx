import "./login.css";
import { languages } from "../../scripts/translation.js";
function Login({ loginModal, closeLogin, selectedLanguage }) {
  return (
    <>
      <div className={`login-overlay${loginModal ? " loginForm" : ""}`}>
        <div className="login-modal">
          <button className="close-login" type="button" onClick={closeLogin}>
            ×
          </button>

          <h2>{languages[selectedLanguage].loginTitle}</h2>
          <p>{languages[selectedLanguage].loginTitleText}</p>
          <form className="login-form">
            <input
              type="email"
              placeholder={languages[selectedLanguage].emailPlaceholder}
              autocomplete="email"
              id="email-input"
            />
            <input
              type="password"
              placeholder={languages[selectedLanguage].passwordPlaceholder}
              id="password-input"
              autocomplete="current-password"
            />

            <div>
              <input type="checkbox" value="lsRememberMe" id="rememberMe" />
              <label for="rememberMe">
                {languages[selectedLanguage].loginRememberMe}
              </label>
              <a href="#">{languages[selectedLanguage].loginForgotPass}</a>
            </div>
            <input
              type="text"
              name="website"
              className="login_honeypot"
              placeholder="Leave this field empty"
            />
            <button type="submit" className="login-btn">
              {languages[selectedLanguage]?.loginLoginBtn}
            </button>
          </form>
        </div>
        <div className="login-form-lower">
          <p className="or-divider">
            <span>{languages[selectedLanguage]?.loginContinue}</span>
          </p>
          <button type="button" className="google-login-btn">
            <img
              src="./images/login-create/google-svgrepo-com.svg"
              alt="google-icon"
            />
            <span>{languages[selectedLanguage]?.loginGoogle}</span>
          </button>
          <p className="to-create-acnt">
            <span>{languages[selectedLanguage]?.loginNoAccount}</span>

            <button type="button" className="create-account-btn">
              {languages[selectedLanguage]?.loginCreateAcc}
            </button>
          </p>
        </div>
      </div>
    </>
  );
}

export default Login;
