import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toggleTheme } from "../redux/themeSlice";
import '../App.css'

export default function Darkmode() {
  const dispatch = useDispatch();
  const mode = useSelector((state) => state.theme.mode);

  // Circle color state
  const [circleColor, setCircleColor] = useState("gray");
  const colors = ["red", "blue", "green", "yellow", "purple", "orange"];

  // Sync html class for Tailwind dark mode
  useEffect(() => {
    const root = document.documentElement;
    mode === "dark"
      ? root.classList.add("dark")
      : root.classList.remove("dark");
  }, [mode]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white dark:bg-gray-900 text-black dark:text-white p-6">
      
      {/* Header */}
      <h1 className="text-4xl font-bold mb-6 text-center">
        Redux Dark Mode & Color Circle
      </h1>

      {/* Dark Mode Toggle */}
      <button
        onClick={() => dispatch(toggleTheme())}
        className="toggle-btn px-6 py-3 mb-12 rounded-lg border dark:border-gray-600 hover:bg-gray-200 dark:hover:bg-gray-800 transition"
      >
        {mode === "dark" ? " Dark Mode" : " Light Mode"}
      </button>
    <br /><br />
      {/* Circle Section */}
      <div className="flex flex-col items-center gap-6">
        {/* Circle */}
        <div
          style={{
            width: "150px",
            height: "150px",
            borderRadius: "50%",
            backgroundColor: circleColor,
            border: "4px solid black",
            transition: "background-color 0.3s",
          }}
        />
<br />
        {/* Color Buttons */}
        <div className="flex flex-wrap justify-center gap-10 mt-4">
          {colors.map((c) => (
            <button
              key={c}
              onClick={() => setCircleColor(c)}
              style={{
                width: "40px",
                height: "40px",
                borderRadius: "50%",
                backgroundColor: c,
                border: "2px solid #222",
                cursor: "pointer",
                transition: "transform 0.2s",
              }}
              onMouseOver={(e) => (e.currentTarget.style.transform = "scale(1.2)")}
              onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1)")}
            /> 
          ))}
        </div>
      </div>
    </div>
  );
}
