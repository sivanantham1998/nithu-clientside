import React from "react";

export default function Ref() {
  const [name, setName] = React.useState("");
  let count = React.useRef(0);
  React.useEffect(() => {
    count.current += 1;
  }, [name]);
  return (
    <div>
      <input
        type="text"
        placeholder="Enter here"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <h4>
        {name}
        <br />
        {count.current}
      </h4>
    </div>
  );
}
