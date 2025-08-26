import React from "react";

export default function ProjectImage({ label, image }) {
  return (
    <div className="relative p-2">
      <img src={image} alt="" />
      <h1 className="absolute top-2 p-3 text-white bg-black">{label}</h1>
    </div>
  );
}
