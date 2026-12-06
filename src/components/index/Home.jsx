import IndexFirstSection from "./IndexFirstSection.jsx";
import IndexSecondSection from "./IndexSecondSection.jsx";
import IndexThirdSection from "./IndexThirdSection.jsx";
import IndexFourthSection from "./IndexFourthSection.jsx";
function Home({ selectedLanguage, settings }) {
  return (
    <>
      <IndexFirstSection selectedLanguage={selectedLanguage} />
      <IndexSecondSection
        selectedLanguage={selectedLanguage}
        settings={settings}
      />
      <IndexThirdSection selectedLanguage={selectedLanguage} />
      <IndexFourthSection selectedLanguage={selectedLanguage} />
    </>
  );
}

export default Home;
