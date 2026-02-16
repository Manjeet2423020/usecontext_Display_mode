import { useState } from "react";
import "./App.css";
import { createContext } from "react";
import ChildA from "./components/ChildA";

const ThemeContext = createContext();

function App() {
  const [theme, setTheme] = useState("light");
  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <div
        id="container"
        style={{ backgroundColor: theme === "white" ? "white" : "black" }}
      >
        <ChildA />
      </div>
    </ThemeContext.Provider>
  );
}

export default App;
export { ThemeContext };
