import Navigation from "./components/navigation/Navigation.jsx";
import Home from "./components/index/Home.jsx";
import { Routes, HashRouter, Route } from "react-router-dom";
import { useState } from "react";
function App() {
  //select language
  const [selectedLanguage, setSelectedLanguage] = useState(
    () => localStorage.getItem("language") || "en",
  );
  return (
    <>
      <HashRouter>
        <Navigation
          selectedLanguage={selectedLanguage}
          setSelectedLanguage={setSelectedLanguage}
        />
        <Routes>
          <Route
            path="/"
            element={<Home selectedLanguage={selectedLanguage} />}
          ></Route>
        </Routes>
      </HashRouter>
    </>
  );
}

export default App;
