import { useState, useMemo } from "react";
import Child from "./Child";

export default function Parent() {
  const [count, setCount] = useState(0);
  const [other, setOther] = useState(0);

  const info = useMemo(() => ({ value: other }), [other]);

  return (
    <div>
      <h2>Parent count: {count}</h2>
      <button onClick={() => setCount(count + 1)}>Parent +1</button>

      <hr />

      <Child value={info.value} />
      <button onClick={() => setOther(other + 1)}>Child prop +1</button>
    </div>
  );
}
