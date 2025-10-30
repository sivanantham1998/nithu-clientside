import React from "react";

export default function Props({ arr }) {
  console.log(arr);
  return (
    <div>
      <ol>
        <li>{arr[0]}</li>
        <li>{arr[1]}</li>
        <li>{arr[2]}</li>
        <li>{arr[3]}</li>
      </ol>
    </div>
  );
}
