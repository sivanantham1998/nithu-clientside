import React, { useState } from "react";
export default function ReactForm() {
  const [data, setData] = useState({
    name: "",
    email: "",
  });
  const handleChange = (e) => {
    let { name, value } = e.target;
    setData({ ...data, [name]: value });
  };
  const handleSave = (e) => {
    e.preventDefault();
    if (!data.name) {
      alert("name is required");
    } else if (!data.email) {
      alert("email is required");
    } else {
      sessionStorage.setItem("user", JSON.stringify(data));
      alert("form submitted");
    }
  };
  return (
    <div>
      <form
        onSubmit={handleSave}
        onReset={() => setData({ name: "", email: "" })}
      >
        <input
          type="text"
          placeholder="enter your name"
          value={data.name}
          name="name"
          onChange={handleChange}
        />
        <input
          type="email"
          placeholder="enter email here"
          value={data.email}
          name="email"
          onChange={handleChange}
        />
        <input type="submit" />
        <input type="reset" />
      </form>

      {!data.name ? "Name is required" : ""}
      {!data.email ? "Email is required" : ""}
    </div>
  );
}
