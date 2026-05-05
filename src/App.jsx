import React, { createContext, useContext } from "react";

// 1. Create Context
const MyContext = createContext();

function App() {
  const data = "Hello from Parent 🚀";

  return (
    <MyContext.Provider value={data}>
      <Child />
    </MyContext.Provider>
  );
}

// 2. Child Component
function Child() {
  return (
    <div>
      <h2>Child Component</h2>
      <NestedChild />
    </div>
  );
}

// 3. Nested Child (Consumer)
function NestedChild() {
  const value = useContext(MyContext);

  return (
    <div>
      <h3>Nested Child</h3>
      <p>{value}</p>
    </div>
  );
}

export default App;