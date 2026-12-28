import AboutFirstSection from "./AboutFirstSection.jsx";
import AboutSecondSection from "./AboutSecondSection.jsx";
import AboutThirdSection from "./AboutThirdSection.jsx";
function About({
  selectedLanguage,
  loader,
  setLoader,
  loaderError,
  setLoaderError,
}) {
  return (
    <>
      <AboutFirstSection
        selectedLanguage={selectedLanguage}
        loader={loader}
        setLoader={setLoader}
        loaderError={loaderError}
        setLoaderError={setLoaderError}
      />
      <AboutSecondSection
        selectedLanguage={selectedLanguage}
        loader={loader}
        setLoader={setLoader}
        loaderError={loaderError}
        setLoaderError={setLoaderError}
      />
      <AboutThirdSection
        selectedLanguage={selectedLanguage}
        loader={loader}
        setLoader={setLoader}
        loaderError={loaderError}
        setLoaderError={setLoaderError}
      />
    </>
  );
}

export default About;
