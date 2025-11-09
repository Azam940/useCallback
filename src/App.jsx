import React, { useState, useCallback } from "react";
import Child from "./Child";

function Parent() {
  const [count, setCount] = useState(0);

  const increment = useCallback(() => {
    console.log("Childdagi funksiya ishladi");
  }, []);

  return (
    <div>
      <h2>Count: {count}</h2>

      <button onClick={() => setCount(count + 1)}>Increment</button>

      <Child onClick={increment} />
    </div>
  );
}

export default Parent;
