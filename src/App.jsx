import { useState } from "react";
import logoSvg from "./assets/logo.svg";
import "./App.css";
// components
import { Box } from "./components/Box";
import { CSSCode } from "./components/CSSCode";

function App() {
  const [dimensions, setDimensions] = useState([150, 150]);
  const [radius, setRadius] = useState([10, 10, 10, 10]);

  function handleSizeChange(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const width = Number(formData.get("width"));
    const height = Number(formData.get("height"));
    setDimensions([width, height]);
  }

  function handleRadiusChange(e) {
    e.preventDefault();
    const formData = new FormData(e.target);

    const corners = [
      Number(formData.get("TL")),
      Number(formData.get("TR")),
      Number(formData.get("BL")),
      Number(formData.get("BR")),
    ];
    setRadius(corners);
    console.log(corners);
  }

  const handleRandomize = () => {
    const max = dimensions[0]; // current box width
    const randoms = Array.from(
      { length: 4 },
      () => Math.floor(Math.random() * (max - 5 + 1)) + 5
    );
    setRadius(randoms);
  };
  return (
    <div className="container">
      <div className="logo">
        <img src={logoSvg} alt="" />
        <h2>Radify</h2>
      </div>
      <Box size={dimensions} radius={radius} />
      <div className="controls">
        <form className="controls__a">
          <input
            type="number"
            name="width"
            value={dimensions[0]}
            onChange={(e) => {
              const newDimensions = [...dimensions];
              newDimensions[0] = Number(e.target.value);
              setDimensions(newDimensions);
            }}
          />
          <input
            type="number"
            name="height"
            value={dimensions[1]}
            onChange={(e) => {
              const newDimensions = [...dimensions];
              newDimensions[1] = Number(e.target.value);
              setDimensions(newDimensions);
            }}
          />
        </form>

        <form className="controls__b">
          {radius.map((value, index) => {
            const names = ["TL", "TR", "BR", "BL"];
            return (
              <input
                key={index}
                type="number"
                name={names[index]}
                value={value}
                onChange={(e) => {
                  const newRadius = [...radius];
                  newRadius[index] = Number(e.target.value);
                  setRadius(newRadius);
                }}
              />
            );
          })}
          <button type="button" onClick={handleRandomize}>
            Randomize
          </button>
        </form>
      </div>

      <div className="code">
        <CSSCode size={dimensions} radius={radius} />
      </div>
    </div>
  );
}

export default App;
