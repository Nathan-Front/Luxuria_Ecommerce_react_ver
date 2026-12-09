import "./createAccount.css";
import { languages } from "../../scripts/translation";
function CreateAccountModal({
  activeModal,
  setActiveModal,
  selectedLanguage,
  closeModalHandler,
}) {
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
          <form className="create-account-form">
            <div className="name-container">
              <label for="firstName">
                <span>
                  {languages[selectedLanguage]?.createAccountFirstName}
                </span>
                <input
                  type="text"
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
                  id="lastName"
                  className="required-create-inputs"
                  placeholder={languages[selectedLanguage]?.lastNamePlaceholder}
                />
              </label>
            </div>
            <label for="userEmail"></label>
            <input
              type="email"
              id="userEmail"
              className="required-create-inputs"
              placeholder={languages[selectedLanguage]?.createEmailPlaceholder}
              autocomplete="email"
            />
            <label for="password"></label>
            <input
              type="password"
              id="password"
              className="required-create-inputs"
              placeholder={languages[selectedLanguage]?.createPassPlaceholder}
              autocomplete="new-password"
            />

            <div className="eula-container">
              <label for="eula" className="eula">
                <input type="checkbox" id="eula" disabled />
                EULA
              </label>
              <p>
                <span>{languages[selectedLanguage]?.createAccountAgree}</span>
                <a href="#">
                  {languages[selectedLanguage]?.createAccountTerms}
                </a>
                <span>{languages[selectedLanguage]?.createAccountAnd}</span>
                <a href="#">
                  {languages[selectedLanguage]?.createAccountPolicy}
                </a>
              </p>
            </div>
            <input
              type="text"
              name="website"
              className="__honeypot"
              placeholder="Leave this field empty"
            />
            <button type="submit" className="create-account-submit" disabled>
              {languages[selectedLanguage]?.createAccountButton}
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
