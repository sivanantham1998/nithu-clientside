import React from "react";
import { demoContext } from "../App";

export default function Context() {
  const taskContext = React.useContext(demoContext);
  console.log(taskContext);
  return (
    <div>
      <h3>{taskContext}</h3>
    </div>
  );
}
