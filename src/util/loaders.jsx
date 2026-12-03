import { languages } from "../scripts/translation.js";
import { useState } from "react";
function Loaders() {
  //select language
  const [selectedLanguage, setSelectedLanguage] = useState(
    () => localStorage.getItem("language") || "en",
  );
  return (
    <div className="product-loading">
      <div className="product-spinner"></div>
      <p>
        {selectedLanguage === "en"
          ? languages.en.retrieveDataText
          : languages.ja.retrieveDataText}
      </p>
    </div>
  );
}

export default Loaders;
