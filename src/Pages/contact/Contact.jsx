import React from "react";

export default function Contact() {
  return (
    <div className="max-sm:grid-cols-1">
      <div className=" my-6 px-8  p-10 justify-center  max-sm:grid-cols-1">
        <h1 className="text-2xl tracking-[5px]">Contact</h1>
        <hr className="border-gray-200  mt-4" />
        <p className=" mt-10">
          Lets get in touch and talk about your next project.
        </p>

        <div className="space-y-5">
          <div className="border-1 border-gray-300 mt-10 rounded-lg ">
            <input
              type="text"
              placeholder="Name"
              className="w-full border-b-transparent p-2 rounded-lg"
            />
          </div>

          <div className="border-1 border-gray-300 rounded-lg ">
            <input
              type="Email"
              placeholder="Email"
              class=" w-full border  border-transparent  rounded-lg p-2 "
            />
          </div>

          <div className="border-1 border-gray-300 rounded-lg">
            <input
              type="text"
              Name="Subject"
              placeholder="Subject"
              class="w-full  border-b-2 border border-transparent rounded-lg p-2"
            />
          </div>

          <div className="border-1 border-gray-300 rounded-lg ">
            <input
              type="text"
              placeholder="Comment"
              class="w-full  border-2 border-transparent rounded-lg p-2 "
            />
          </div>
        </div>

        <button className="hover:bg-gray-300 mt-10  ml-[5px] text-start bg-black text-white w-40 px-2 py-2">
          SEND MESSAGE
        </button>
        <div className="mt-11">
          <img src="https://www.w3schools.com/w3images/map.jpg" alt="" />
        </div>
      </div>
      <h1 className=" text-white bg-black p-15 text-center text-2xl max-sm:w-full">
        {" "}
        Power by R.K.M
      </h1>
    </div>
  );
}
