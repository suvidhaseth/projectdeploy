import React from "react";
import banner from "./images/images.jpg";

const Child = (props) => {
  return (
    <div>
      <h1 className="text-danger">welcome {props.name}</h1>
      <img src={banner} alt="banner" />
    </div>
  );
};

export default Child;
