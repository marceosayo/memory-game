import { useState } from "react";

export default function SettingsWindow({ open, darkMode, setDarkMode }) {
  const [checkDarkMode, setCheckDarkMode] = useState(true);
  const [checkSoundFX, setCheckSoundFX] = useState(true);

  return (
    <div
      className="settings-window"
      style={{ display: open ? "flex" : "none" }}
    >
      <h2>Settings</h2>

      <span
        className="settings-window-item"
        onClick={() => setCheckDarkMode(!checkDarkMode)}
      >
        <p onClick={() => setDarkMode(!darkMode)}>Dark Mode</p>
        <button
          className="settings-window-item-btn"
          onClick={() => setDarkMode(!darkMode)}
        >
          {checkDarkMode ? "☐" : "☑"}
        </button>
      </span>

      <span className="settings-window-item">
        <a href="https://github.com/marceosayo" target="_blank">
          <p>Visit my GitHub</p>
          <button
            className="settings-window-item-btn"
            style={{ cursor: "pointer" }}
          >
            →
          </button>
        </a>
      </span>
    </div>
  );
}
