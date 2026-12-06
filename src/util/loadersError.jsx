import { languages } from "../scripts/translation.js";

function LoadersError({ selectedLanguage }) {
  return (
    <div className="section-error">
      <p>{languages[selectedLanguage].fetchErrorText1}</p>
      <span>{languages[selectedLanguage].fetchErrorText2}</span>
    </div>
  );
}

export default LoadersError;
