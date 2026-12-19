import { languages } from "../scripts/translation.js";

function UpdatingLoader({ selectedLanguage }) {
  return (
    <div className="spinner-overlay">
      <div className="loader-box">
        <div className="waiting-spinner"></div>
        <h3>
          {selectedLanguage === "en"
            ? languages.en.processing
            : languages.ja.processing}
        </h3>
        <p>
          {selectedLanguage === "en"
            ? languages.en.waitMoment
            : languages.ja.waitMoment}
        </p>
      </div>
    </div>
  );
}

export default UpdatingLoader;
