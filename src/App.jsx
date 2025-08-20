import React from "react";
import Child from "./Child";
import "./style/Home.css";

const App = () => {
  return (
    <>
      <div>
        <div>
          <h1>welcome javascript</h1>
          <Child name="anand" />
        </div>
      </div>
    </>
  );
};

export default App;
