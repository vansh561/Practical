// Parent.tsx
import React from "react";
import { MyContext } from "./MyContext";
import Child from "./Child";

const Parent = () => {
  const data = "Hello from Parent ";

  return (
    <MyContext.Provider value={data}>
      <Child />
    </MyContext.Provider>
  );
};

export default Parent;