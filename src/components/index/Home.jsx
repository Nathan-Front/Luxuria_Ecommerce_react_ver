import IndexFirstSection from "./IndexFirstSection.jsx";
import IndexSecondSection from "./IndexSecondSection.jsx";
import IndexThirdSection from "./IndexThirdSection.jsx";
import IndexFourthSection from "./IndexFourthSection.jsx";
function Home({
  selectedLanguage,
  settings,
  newArrivals,
  loader,
  loaderError,
  likedProducts,
  addToLikedHandler,
  likedLoading,
}) {
  return (
    <>
      <IndexFirstSection selectedLanguage={selectedLanguage} />
      <IndexSecondSection
        selectedLanguage={selectedLanguage}
        settings={settings}
      />
      <IndexThirdSection
        selectedLanguage={selectedLanguage}
        newArrivals={newArrivals}
        loader={loader}
        loaderError={loaderError}
        likedProducts={likedProducts}
        addToLikedHandler={addToLikedHandler}
        likedLoading={likedLoading}
      />
      <IndexFourthSection selectedLanguage={selectedLanguage} />
    </>
  );
}

export default Home;
