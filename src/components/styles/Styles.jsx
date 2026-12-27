import StylesFirstSection from "./StylesFirstSection.jsx";
import StylesSecondSection from "./StylesSecondSection.jsx";
import StylesThirdSection from "./StylesThirdSection.jsx";
import StylesFourthSection from "./StylesFourthSection.jsx";
function Styles({
  selectedLanguage,
  loader,
  setLoader,
  loaderError,
  setLoaderError,
}) {
  return (
    <>
      <StylesFirstSection
        selectedLanguage={selectedLanguage}
        loader={loader}
        setLoader={setLoader}
        loaderError={loaderError}
        setLoaderError={setLoaderError}
      />
      <StylesSecondSection
        selectedLanguage={selectedLanguage}
        loader={loader}
        setLoader={setLoader}
        loaderError={loaderError}
        setLoaderError={setLoaderError}
      />
      <StylesThirdSection
        selectedLanguage={selectedLanguage}
        loader={loader}
        setLoader={setLoader}
        loaderError={loaderError}
        setLoaderError={setLoaderError}
      />
      <StylesFourthSection
        selectedLanguage={selectedLanguage}
        loader={loader}
        setLoader={setLoader}
        loaderError={loaderError}
        setLoaderError={setLoaderError}
      />
    </>
  );
}

export default Styles;
