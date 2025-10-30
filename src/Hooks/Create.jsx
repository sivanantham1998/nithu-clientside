import React, { useEffect, useState } from "react";
export default function Create() {
  const [data, setData] = useState({
    name: "",
    age: "",
  });
  const [viewData, setViewData] = useState([]);
  const handleChange = (e) => {
    const { name, value } = e.target;
    setData({ ...data, [name]: value });
  };
  const loadForm = async (e) => {
    e.preventDefault();
    const res = await fetch(
      // "https://online-coimbatore-default-rtdb.firebaseio.com/userdata.json",
      "https://nithu-server.onrender.com",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      }
    );
    // console.log("data stored successfully", res);

    if (res.status === 200) alert("data stored successfully");
    setData({ name: "", age: "" });
  };

  useEffect(() => {
    const res = async () => {
      const response = await fetch(
        // "https://online-coimbatore-default-rtdb.firebaseio.com/userdata.json"
        "https://nithu-server.onrender.com"
      );
      const data = await response.json();
      console.table(data.data);
      // const view = Object.entries(data).map(([key, value]) => {
      //   return [key, value.name, value.age];
      // });

      // console.table(view);
      setViewData(data.data);
    };

    res();
  }, []);

  const d = async (id) => {
    // alert(id);
    let res = await fetch(`https://nithu-server.onrender.com/${id}`, {
      method: "DELETE",
    });

    if (res.status === 200) {
      alert("data deleted successfully");
    }
  };

  const edit = async (id, name, age) => {
    const newName = prompt("Enter new name");
    const newAge = prompt("Enter new age");

    const res = await fetch(`https://nithu-server.onrender.com/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name: newName, age: newAge }),
    });

    if (res.status === 200) {
      alert("data updated successfully");
    }
  };
  return (
    <div>
      <form onSubmit={loadForm}>
        <input
          type="text"
          placeholder="enter name here"
          value={data.name}
          name="name"
          onChange={handleChange}
        />
        <input
          type="number"
          placeholder="enter age here"
          value={data.age}
          name="age"
          onChange={handleChange}
        />
        <input type="submit" />
      </form>
      <table>
        <tr>
          <th>Id</th>
          <th>Name</th>
          <th>Age</th>
          <th>operation</th>
        </tr>
        {/* {viewData.map(([id, name, age], index) => {
         */}
        {viewData.map((item, index) => {
          return (
            <tr key={index}>
              <td>{item.name}</td>
              <td>{item.location}</td>
              {/* <td>{age}</td> */}
              <td>
                <button onClick={() => d(item._id)}>&#x1F5D9;</button>
                <button onClick={() => edit(item)}>&#x1F589;</button>
              </td>
            </tr>
          );
        })}
      </table>
    </div>
  );
}
