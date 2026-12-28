import GuidesFirstSection from "./GuidesFirstSection.jsx";
import GuidesSecondSection from "./GuidesSecondSection.jsx";
function Guides({
  selectedLanguage,
  loader,
  setLoader,
  loaderError,
  setLoaderError,
}) {
  return (
    <>
      <GuidesFirstSection
        selectedLanguage={selectedLanguage}
        loader={loader}
        setLoader={setLoader}
        loaderError={loaderError}
        setLoaderError={setLoaderError}
      />
      <GuidesSecondSection
        selectedLanguage={selectedLanguage}
        loader={loader}
        setLoader={setLoader}
        loaderError={loaderError}
        setLoaderError={setLoaderError}
      />
    </>
  );
}

export default Guides;
