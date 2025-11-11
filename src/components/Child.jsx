import React from "react";

function Child({ value }) {
  console.log("Child render!");
  return <h3>Child value: {value}</h3>;
}

export default React.memo(Child);
