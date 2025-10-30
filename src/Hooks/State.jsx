import React from "react";

export default function State() {
  const [number, setNumber] = React.useState(0);
  React.useEffect(() => {
    document.title = "number is " + number;
    async function handleData() {
      const data = await fetch("https://jsonplaceholder.typicode.com/todos/");
      let demoData = await data.json();
      console.table(demoData);
    }

    handleData();
  }, [number]);

  React.useLayoutEffect(() => {
    function handleSize() {
      if (window.innerWidth <= 500) {
        console.log(true);
      } else {
        console.log(false);
      }
    }

    window.addEventListener("resize", handleSize);
    handleSize();
    return () => window.removeEventListener("resize", handleSize);
  }, [number]);
  return (
    <div>
      <h3>{number}</h3>
      <button onClick={() => setNumber(number + 2)}>click to change</button>
      <button onClick={() => setNumber(number - 2)}>Click to less</button>
      <button onClick={() => setNumber(2)}>Click to reset</button>
    </div>
  );
}
