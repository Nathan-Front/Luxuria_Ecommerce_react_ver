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
  likedList,
  loggedIn,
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
        likedList={likedList}
        loggedIn={loggedIn}
      />
      <IndexFourthSection selectedLanguage={selectedLanguage} />
    </>
  );
}

export default Home;
