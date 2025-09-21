import React, { useState } from "react";
import "./box.css";

export const Box = ({ size, radius }) => {
  return (
    <div
      className="main"
      style={{
        width: size[0] + "px",
        height: size[1] + "px",
        borderTopLeftRadius: radius[0] + "px",
        borderTopRightRadius: radius[1] + "px",
        borderBottomLeftRadius: radius[2] + "px",
        borderBottomRightRadius: radius[3] + "px",
      }}
    ></div>
  );
};
