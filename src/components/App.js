
import React from "react";
import Tooltip from "./components/Tooltip";
import "./../styles/App.css";

const App = () => {
  return (
    <div className="App">
      <Tooltip text="This is a heading tooltip">
        <h1>Hover over me</h1>
      </Tooltip>

      <Tooltip text="This is a paragraph tooltip">
        <p>React is a JavaScript library</p>
      </Tooltip>

      <Tooltip text="This is a button tooltip">
        <button>Click Me</button>
      </Tooltip>
    </div>
  );
};

export default App;
