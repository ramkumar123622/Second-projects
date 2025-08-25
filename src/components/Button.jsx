import React from "react";

export default function Button({ btn, color }) {
  console.log(btn, color);
  return (
    <div>
      <button className={`${color} p-2 px-20 mb-5`}>{btn}</button>
    </div>
  );
}
