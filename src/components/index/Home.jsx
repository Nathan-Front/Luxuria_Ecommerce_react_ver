import IndexFirstSection from "./IndexFirstSection.jsx";
import IndexSecondSection from "./IndexSecondSection.jsx";

function Home({ selectedLanguage, settings }) {
  return (
    <>
      <IndexFirstSection selectedLanguage={selectedLanguage} />
      <IndexSecondSection
        selectedLanguage={selectedLanguage}
        settings={settings}
      />
    </>
  );
}

export default Home;
