import "./indexFourthSection.css";
import { languages } from "../../scripts/translation.js";
function IndexFourthSection({ selectedLanguage }) {
  return (
    <>
      <section className="index-fourth-sect">
        <div className="fourth-upper-con"></div>

        <ul className="fourth-bottom-con">
          <li data-indexcard="card 1">
            <img
              src="./images/index/fourthSection/green-world-package-packet-svgrepo-com.svg"
              alt="sustainable-icon"
            />
            <div>
              <span>{languages[selectedLanguage]?.sustainable}</span>
              <small>{languages[selectedLanguage]?.sustainableText}</small>
            </div>
          </li>
          <li data-indexcard="card 2">
            <img
              src="./images/index/fourthSection/premium-svgrepo-com.svg"
              alt="premium-icon"
            />
            <div>
              <span>{languages[selectedLanguage]?.premium}</span>
              <small>{languages[selectedLanguage]?.premiumText}</small>
            </div>
          </li>
          <li data-indexcard="card 3">
            <img
              src="./images/index/fourthSection/location-arrow-svgrepo-com.svg"
              alt="location-icon"
            />
            <div>
              <span>{languages[selectedLanguage]?.designedIn}</span>
              <small>{languages[selectedLanguage]?.designedInText}</small>
            </div>
          </li>
          <li data-indexcard="card 4">
            <img src="./images/nav/heart-svgrepo-com.svg" alt="heart-icon" />
            <div>
              <span>{languages[selectedLanguage]?.customerLove}</span>
              <small>{languages[selectedLanguage]?.customerLoveText}</small>
            </div>
          </li>
        </ul>
      </section>
    </>
  );
}

export default IndexFourthSection;
