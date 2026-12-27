import OccasionsFirstSection from "./OccasionsFirstSection.jsx";
import OccasionsSecondSection from "./OccasionsSecondSection.jsx";
import OccasionsThirdSection from "./OccasionsThirdSection.jsx";
import OccasionsFourthSection from "./OccasionsFourthSection.jsx";
import OccasionsFifthSection from "./OccasionsFifthSection.jsx";
function Occasions({
  selectedLanguage,
  loader,
  setLoader,
  loaderError,
  setLoaderError,
}) {
  return (
    <>
      <OccasionsFirstSection
        selectedLanguage={selectedLanguage}
        loader={loader}
        setLoader={setLoader}
        loaderError={loaderError}
        setLoaderError={setLoaderError}
      />
      <OccasionsSecondSection
        selectedLanguage={selectedLanguage}
        loader={loader}
        setLoader={setLoader}
        loaderError={loaderError}
        setLoaderError={setLoaderError}
      />
      <OccasionsThirdSection
        selectedLanguage={selectedLanguage}
        loader={loader}
        setLoader={setLoader}
        loaderError={loaderError}
        setLoaderError={setLoaderError}
      />
      <OccasionsFourthSection
        selectedLanguage={selectedLanguage}
        loader={loader}
        setLoader={setLoader}
        loaderError={loaderError}
        setLoaderError={setLoaderError}
      />
      <OccasionsFifthSection
        selectedLanguage={selectedLanguage}
        loader={loader}
        setLoader={setLoader}
        loaderError={loaderError}
        setLoaderError={setLoaderError}
      />
    </>
  );
}

export default Occasions;
