import { useState } from "react";

export default function App() {
  const [theme, setTheme] = useState("light");

  const toggleTheme = () => {
    const nextTheme = theme === "light" ? "dark" : "light";

    setTheme(nextTheme);
    document.documentElement.setAttribute("data-theme", nextTheme);
  };

  return (
    <>
      <button onClick={toggleTheme}>
        Ganti Theme
      </button>

      <div className="card">
        <h1>Hello CSS Variable</h1>
        <p>Theme saat ini: {theme}</p>
      </div>
    </>
  );
}