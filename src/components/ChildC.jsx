import React, { useContext } from "react";
import { ThemeContext } from "../App";

const ChildC = () => {
  const { theme, setTheme } = useContext(ThemeContext);

  function handleClick() {
    if (theme === "white") setTheme("black");
    else setTheme("white");
  }
  return (
    <div>
      <button onClick={handleClick}>Change Theme</button>
    </div>
  );
};

export default ChildC;
