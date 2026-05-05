// NestedChild.tsx
import React, { useContext } from "react";
import { MyContext } from "./MyContext";

const NestedChild = () => {
  const data = useContext(MyContext);

  return (
    <div>
      <h3>Nested Child</h3>
      <p>{data}</p>
    </div>
  );
};

export default NestedChild;