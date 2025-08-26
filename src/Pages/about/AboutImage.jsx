import React from "react";

export default function AboutImage({
  name,
  proffession,
  image,
  intro,
  botton,
}) {
  return (
    <div className=" space-y-3 px-2 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      <img src={image} />
      <h1 className="text-2xl">{name}</h1>
      <h1 className="text-gray-500 text-xl">{proffession}</h1>
      <p>{intro}</p>
      <button className="border-1 rounded-2xl py-2 px-20 w-full">
        {botton}
      </button>
    </div>
  );
}
