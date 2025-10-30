import React from "react";

export default function MemoCallback() {
  const [count, setCount] = React.useState(0);

  const memoValue = React.useMemo(() => {
    return count * 2345328949032463;
  }, [count]);

  const callBack = React.useCallback(
    (a, b) => {
      return count * a * b;
    },
    [count]
  );
  return (
    <div>
      <h3>{count}</h3>
      <h4>{memoValue}</h4>
      <h4>call back {callBack(3, 4)}</h4>
      <button onClick={() => setCount(count + 1)}>Click to add</button>
    </div>
  );
}
