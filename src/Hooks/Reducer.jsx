import React from "react";
export default function Reducer() {
  const [state, reducerFun] = React.useReducer(
    (state, action) => {
      if (action.operation === "addition") {
        return { count: state.count + 1 };
      } else if (action.operation === "minus") {
        return { count: state.count - 2 };
      }
    },
    {
      count: 0,
    }
  );
  return (
    <div>
      <h2>Reducer function {state.count}</h2>
      <button onClick={() => reducerFun({ operation: "addition" })}>
        Click to add
      </button>
      <button onClick={() => reducerFun({ operation: "minus" })}>
        Click to reduce
      </button>
    </div>
  );
}
