import "./login.css";
import { languages } from "../../scripts/translation.js";
import { GOOGLE_APPS_SCRIPT_URL } from "../../scripts/index.js";
import { validateEmail } from "../../scripts/emailValidator.js";
import { useState } from "react";
function Login({
  activeModal,
  setActiveModal,
  closeModalHandler,
  selectedLanguage,
  setLoggedUser,
  setLoggedIn,
  createAccountModalHandler,
  setCartCount,
  setTempStorage,
  mergeUserCartAfterLogin,
}) {
  const [logging, setLogging] = useState(false);
  const [email, setEmail] = useState(() => {
    const savedEmail = localStorage.getItem("rememberUserName");
    return savedEmail ? JSON.parse(savedEmail) : "";
  });
  const [password, setPassword] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [errorBorder, setErrorBorder] = useState("");
  const [rememberMe, setRememberMe] = useState(
    localStorage.getItem("rememberMe") === "true",
  );
  const resetLoginForm = () => {
    const savedEmail = localStorage.getItem("rememberUserName");
    setEmail(savedEmail ? JSON.parse(savedEmail) : "");
    setPassword("");
    setErrorBorder("");
    setHoneypot("");
  };
  async function loginHandler(e) {
    e.preventDefault();
    if (honeypot !== "") {
      return;
    }
    if (email === "" || password === "") {
      alert(`${languages[selectedLanguage]?.inputFieldMessage}`);
      return;
    }
    const isValidEmail = validateEmail(email);
    if (!isValidEmail) {
      setErrorBorder("error");
      return;
    }
    const params = {
      formType: "login",
      email: email,
      password: password,
    };
    try {
      setLogging(true);
      const response = await fetch(GOOGLE_APPS_SCRIPT_URL, {
        method: "POST",
        body: JSON.stringify(params),
      });
      const result = await response.json();
      if (!result.success) {
        alert(result.message);
        return;
      }
      const paramReturn = {
        userID: result.user.userID,
        firstName: result.user.firstName,
        lastName: result.user.lastName,
        email: result.user.email,
        avatar: result.user.avatar,
        loggedIn: true,
      };
      if (rememberMe) {
        localStorage.setItem(
          "rememberUserName",
          JSON.stringify(result.user.email),
        );
      }
      //fetch and update cart count for user
      const cartResponse = await fetch(GOOGLE_APPS_SCRIPT_URL, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain",
        },
        body: JSON.stringify({
          formType: "get-cart-content",
          userID: result.user.userID,
        }),
      });
      const cartResult = await cartResponse.json();
      if (cartResult.success) {
        const tempCart = cartResult.cart || [];
        localStorage.setItem("luxuriaTemp", JSON.stringify(cartResult.cart));
        const totalCnt = cartResult.cart.reduce(
          (total, item) => total + Number(item.quantity),
          0,
        );

        setTempStorage(tempCart); //need update the temporary storage
        setCartCount(totalCnt);
      }

      const loggedUserIcon = "./images/nav/user-logged-in.svg";
      localStorage.setItem("savedUser", JSON.stringify(loggedUserIcon));
      localStorage.setItem("loggedIn", JSON.stringify(paramReturn));
      setLoggedIn(paramReturn);
      setLoggedUser(loggedUserIcon);
      mergeUserCartAfterLogin(result.user.userID);
      setActiveModal(null);
      setLogging(false);

      resetLoginForm();
    } catch (error) {
      console.log("failed to fetch user", error);
    }
  }
  return (
    <>
      <div className={`login-overlay${activeModal ? " loginForm" : ""}`}>
        <div className="login-modal">
          <button
            className="close-login"
            type="button"
            onClick={closeModalHandler}
          >
            ×
          </button>

          <h2>{languages[selectedLanguage].loginTitle}</h2>
          <p>{languages[selectedLanguage].loginTitleText}</p>
          <form className="login-form" onSubmit={loginHandler}>
            <input
              type="email"
              placeholder={languages[selectedLanguage].emailPlaceholder}
              autoComplete="email"
              id="email-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={errorBorder ? errorBorder : ""}
            />
            <input
              type="password"
              placeholder={languages[selectedLanguage].passwordPlaceholder}
              id="password-input"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <div>
              <input
                type="checkbox"
                value="lsRememberMe"
                id="rememberMe"
                onChange={(e) => setRememberMe(e.target.checked)}
              />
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
              autoComplete="off"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
            />
            <button type="submit" className="login-btn">
              {logging
                ? languages[selectedLanguage]?.processing
                : languages[selectedLanguage]?.loginLoginBtn}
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

            <button
              type="button"
              className="create-account-btn"
              onClick={createAccountModalHandler}
            >
              {languages[selectedLanguage]?.loginCreateAcc}
            </button>
          </p>
        </div>
      </div>
    </>
  );
}

export default Login;
