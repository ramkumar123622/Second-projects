import React from "react";

export default function Flex() {
  return (
    <div className="flex gap-5 content-center h-screen justify-center flex-wrap">
      <div className=" h-60 basis-60 bg-green-400"></div>
      <div className=" h-60 basis-60 bg-blue-400"></div>
      <div className=" h-60 basis-60 bg-purple-400"></div>
      <div className=" h-60 basis-60 bg-yellow-400"></div>
      <div className=" h-60 basis-60 bg-blue-100 grow"></div>
      <div className=" h-60 basis-60 bg-purple-100 grow"></div>
    </div>
  );
}
