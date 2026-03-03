import { useState, useEffect } from "react";
import Header from "./components/header";
import SettingsWindow from "./components/SettingsWindow";
import Cards from "./components/Cards";

function App() {
  const [open, setOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    !darkMode
      ? (document.body.style.backgroundColor = "black")
      : (document.body.style.backgroundColor = "white");
  }, [darkMode]);

  return (
    <div className={!darkMode ? "dark-mode" : ""}>
      <Header open={open} setOpen={setOpen} />
      <SettingsWindow
        open={open}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />
      <Cards />
    </div>
  );
}

export default App;
