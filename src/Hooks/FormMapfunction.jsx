import React, { useState } from "react";
export default function FormMapfunction() {
  const [name, setName] = useState("");
  const [data, setData] = useState([]);
  function save(e) {
    e.preventDefault();
    setData([...data, name]);
    setName("");
  }

  return (
    <div>
      <form onSubmit={save}>
        <input
          type="text"
          placeholder="enter name here"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input type="submit" />
      </form>

      <ol>
        {data.map((item, index) => {
          return <li>{item}</li>;
        })}
      </ol>
    </div>
  );
}
