import React from "react";

export default function Grid() {
  return (
    <div className="p-5 grid grid-cols-[200px_200px_200px_200px] grid-rows-[150px_150px_150px_150px] max-w-[600px] gap-5 mx-auto">
      <div className="bg-gray-100 col-span-2 row-span-2 space-y-5 shadow-lg hover:scale-110 transition-all">
        <img
          className="h-[200px] w-[540px] mask-cover"
          src="https://media.istockphoto.com/id/1313673729/photo/building-in-shape-of-smiling-emoji-blinking-with-tongue-out-in-the-middle-of-downtown-city.jpg?s=1024x1024&w=is&k=20&c=ZC1HsikNdmYMKAbaM1ppu2FgDA76D5kXy43IHDFXlOE="
          alt=""
        />
        <h1 className="text-2xl pl-5 text-bold ">
          International Artist Feature:Malasiya
        </h1>
        <p className="mt-9 pl-5">MERRY WINKELER</p>
      </div>

      <div className="bg-gray-100  row-span-2 space-y-3 shadow-lg hover:scale-110 transition-all ">
        <img className=" h-[100px] w-[200px]" src="./public/image.png" alt="" />
        <h1 className=" pl-5 text-bold">
          How to conduct Remote usability testing
        </h1>
        <p className="mt-32 pl-5">HARRY BRIGNULL</p>
      </div>

      <div className="bg-gray-100  row-span-2 space-y-2 shadow-lg hover:scale-110 transition-all">
        <img
          className=" h-[100px] w-[200px]"
          src="./public/image copy 2.png"
          alt=""
        />
        <h1 className=" pl-5 text-bold">Created by You, July Edition</h1>
        <p className=" pl-5">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatibus,
          cumque.
        </p>
        <p className="pl-5 mt-7">MELODY NIEVES</p>
      </div>

      <div className="bg-gray-100 row-span-2 shadow-lg hover:scale-110 transition-all ">
        <img
          className=" h-[100px] w-[200px]"
          src="./public/image copy.png"
          alt=""
        />
        <h1 className="pl-5 text-bold">
          How to code a scrolling"Alien Lander" websites
        </h1>
        <p className=" pl-5">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatibus,
          cumque.
        </p>
        <p className="pl-5 mt-5">KEZZ BRACEY</p>
      </div>

      <div className="bg-gray-100 row-span-2 shadow-lg hover:scale-110 transition-all ">
        <img
          className=" h-[100px] w-[200px]"
          src="./public/image copy 3.png"
          alt=""
        />
        <h1 className=" pl-5 text-bold">
          How to create "Stanger Things" Text editor in Adobe Photoshop
        </h1>

        <p className="pl-5 mt-29">ROSE</p>
      </div>

      <div className="bg-gray-100  row-span-2 shadow-lg hover:scale-110 transition-all ">
        <img
          className=" h-[100px] w-[200px]"
          src="./public/image copy 4.png"
          alt=""
        />
        <h1 className=" pl-5 text-bold">
          5 Inspiration Business Portraits and how to Make Your Own
        </h1>

        <p className="pl-5 mt-29">MARIE GARDINER</p>
      </div>

      <div className="bg-gray-100 row-span-2 shadow-lg hover:scale-110 transition-all">
        <img
          className=" h-[100px] w-[200px]"
          src="./public/image copy 5.png"
          alt=""
        />
        <h1 className=" pl-5 text-bold">
          Notes From Behind The Firewall: The State of Web Design In China
        </h1>

        <p className="pl-5 mt-29 ">KENDRA SCHAEFER</p>
      </div>
    </div>
  );
}
