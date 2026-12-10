import "./createAccount.css";
import { languages } from "../../scripts/translation";
import { useState, useRef } from "react";
import { Link } from "react-router-dom";
import { validateEmail } from "../../scripts/emailValidator";
import { GOOGLE_APPS_SCRIPT_URL } from "../../scripts";

function CreateAccountModal({
  activeModal,
  setActiveModal,
  selectedLanguage,
  closeModalHandler,
}) {
  //processing message
  const [processing, setProcessing] = useState(false);
  //params
  const initialFormData = {
    firstName: "",
    familyName: "",
    email: "",
    password: "",
  };
  const [formData, setFormData] = useState(initialFormData);

  //input handler
  const inputHandler = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (name === "email") {
      setErrorBorder("");
    }
  };

  //button enabler
  const [isEULA, setIsEULA] = useState(false);
  const formChecked =
    formData.firstName.trim() !== "" &&
    formData.familyName.trim() !== "" &&
    formData.email.trim() !== "" &&
    formData.password !== "";

  //variables
  const [honeypot, setHoneypot] = useState("");
  const [errorBorder, setErrorBorder] = useState(false);
  const lastSent = useRef(0);

  //create account handler
  async function createAccountHandler(e) {
    e.preventDefault();
    if (honeypot !== "") {
      return;
    }
    const isValidEmail = validateEmail(formData.email);
    if (!isValidEmail) {
      setErrorBorder("error");
      return;
    }
    setErrorBorder("");
    //timer for 30s
    const now = Date.now();
    if (now - lastSent.current < 30000) {
      alert(`${languages[selectedLanguage].createTime}`);
      return;
    }

    const param = {
      formType: "create-account",
      firstName: formData.firstName,
      lastName: formData.familyName,
      email: formData.email,
      password: formData.password,
    };
    try {
      setProcessing(true);
      const response = await fetch(GOOGLE_APPS_SCRIPT_URL, {
        method: "POST",
        body: JSON.stringify(param),
      });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const result = await response.json(); //parse the JSON response
      if (!result.success) {
        alert(result.message);
        return;
      } else {
        lastSent.current = now;
        alert(result.message);
        setActiveModal("login-modal");
        setFormData(initialFormData);
        setIsEULA(false);
      }
    } catch (error) {
      console.log("Creating account error", error);
      alert(`${languages[selectedLanguage].createError}`);
    } finally {
      setProcessing(false);
    }
  }
  return (
    <>
      <div
        className={`create-account-con${activeModal ? " createAccntForm" : ""}`}
      >
        <div className="create-account-modal">
          <button
            type="button"
            className="close-create-account"
            onClick={closeModalHandler}
          >
            ×
          </button>
          <h2>{languages[selectedLanguage]?.createAccountTitle}</h2>
          <p>{languages[selectedLanguage]?.createAccountTitleText}</p>
          <form className="create-account-form" onSubmit={createAccountHandler}>
            <div className="name-container">
              <label for="firstName">
                <span>
                  {languages[selectedLanguage]?.createAccountFirstName}
                </span>
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={inputHandler}
                  id="firstName"
                  className="required-create-inputs"
                  placeholder={
                    languages[selectedLanguage]?.FirstNamePlaceholder
                  }
                />
              </label>

              <label for="lastName">
                <span>
                  {languages[selectedLanguage]?.createAccountLastName}
                </span>
                <input
                  type="text"
                  name="familyName"
                  value={formData.familyName}
                  onChange={inputHandler}
                  id="lastName"
                  className="required-create-inputs"
                  placeholder={languages[selectedLanguage]?.lastNamePlaceholder}
                />
              </label>
            </div>
            <label for="userEmail"></label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={inputHandler}
              id="userEmail"
              className={`required-create-inputs ${errorBorder ? errorBorder : ""}`}
              placeholder={languages[selectedLanguage]?.createEmailPlaceholder}
              autocomplete="email"
              noValidate
            />
            <label for="password"></label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={inputHandler}
              id="password"
              className="required-create-inputs"
              placeholder={languages[selectedLanguage]?.createPassPlaceholder}
              autocomplete="new-password"
            />
            <input
              type="text"
              name="website"
              className="login_honeypot"
              placeholder="Leave this field empty"
              autoComplete="off"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
            />
            <div className="eula-container">
              <label for="eula" className="eula">
                <input
                  type="checkbox"
                  id="eula"
                  checked={isEULA}
                  onChange={(e) => setIsEULA(e.target.checked)}
                  disabled={!formChecked}
                />
                EULA
              </label>
              <p>
                <span>{languages[selectedLanguage]?.createAccountAgree}</span>
                <Link to="#">
                  {languages[selectedLanguage]?.createAccountTerms}
                </Link>
                <span>{languages[selectedLanguage]?.createAccountAnd}</span>
                <Link to="#">
                  {languages[selectedLanguage]?.createAccountPolicy}
                </Link>
              </p>
            </div>
            <button
              type="submit"
              className="create-account-submit"
              disabled={!isEULA}
            >
              {processing
                ? languages[selectedLanguage].processing
                : languages[selectedLanguage]?.createAccountButton}
            </button>
          </form>
        </div>
        <div className="create-account-lower">
          <p className="or-divider">
            <span>OR</span>
          </p>
          <p className="sign-in-link">
            <span>{languages[selectedLanguage]?.createAccountAlready}</span>
            <button
              type="button"
              className="return-to-sign-in"
              onClick={() => setActiveModal("login-modal")}
            >
              {languages[selectedLanguage]?.createAccountToLogin}
            </button>
          </p>
        </div>
      </div>
    </>
  );
}

export default CreateAccountModal;
