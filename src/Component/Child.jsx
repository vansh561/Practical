// Child.tsx
import React from "react";
import NestedChild from "./NestedChild";

const Child = () => {
  return (
    <div>
      <h2>CHILD COMPONENT</h2>
      <NestedChild />
    </div>
  );
};

export default Child;