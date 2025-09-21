import React from "react";
import "./CSSCode.css";
import copy from "../assets/copy.svg";

export const CSSCode = ({ size, radius }) => {
  const cssString = `
.div1 {
  width: ${size[0]}px;
  height: ${size[1]}px;
  border-top-left-radius: ${radius[0]}px;
  border-top-right-radius: ${radius[1]}px;
  border-bottom-left-radius: ${radius[2]}px;
  border-bottom-right-radius: ${radius[3]}px;
}
  `;

  const handleCopy = (cssString) => {
    if (!navigator.clipboard) {
      const textarea = document.createElement("textarea");
      textarea.value = cssString;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      alert("Copied!");
      return;
    }

    navigator.clipboard
      .writeText(cssString)
      .then(() => {
        alert("Copied!");
      })
      .catch((err) => {
        console.error("Failed to copy: ", err);
      });
  };

  return (
    <pre className="code__container">
      <code>{cssString}</code>
      <button onClick={() => handleCopy(cssString)}>
        <img src={copy} alt="copy" />
      </button>
    </pre>
  );
};
