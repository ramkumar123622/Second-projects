import React from "react";

export default function Contact() {
  return (
    <div className="grid grid-cols-[1000px] mt-[50px]  p-10 justify-center  max-sm:grid-cols-1">
      <h1 className="text-4xl tracking-[5px]">Contact</h1>
      <p className=" mt-10">
        We offer full-service catering for any event, large or small. We
        understand your needs and we will cater the food to satisfy the biggerst
        criteria of them all, both look and taste. Do not hesitate to contact
        us.
      </p>
      <h1 className=" mt-5  text-gray-600 text-lg text-bold">
        Catering Service, 42nd Living St, 43043 New York, NY
      </h1>
      <p className=" mt-5">
        {" "}
        You can also contact us by phone 00553123-2323 or email
        catering@catering.com, or you can send us a message here:
      </p>
      <div className="border-b-1 border-gray-300 ">
        <input
          type="text"
          placeholder="Name"
          className="w-full border-b-transparent px-3 py-5  mt-5 mr-15 rounded-lg"
        />
      </div>

      <div className="border-b-1 border-gray-300 ">
        <input
          type="text"
          placeholder="How Many People"
          class=" w-full border  border-transparent px-3 py-5 mt-[15px]   rounded-lg focus:border-black "
        />
      </div>

      <div className="border-b-1 border-gray-300 ">
        <input
          type="date"
          Name="24-08-2025"
          placeholder="24-08-2025  20:00"
          class="w-full  border-b-2 border border-transparent rounded-lg px-3 py-4 mt-[15px]  focus:border-black "
        />
      </div>

      <div className="border-b-1 border-gray-300 ">
        <input
          type="text"
          placeholder="Message \ Special requirements"
          class="w-full  border-b-2 border border-transparent rounded-lg px-3 py-4 mt-[15px]  focus:border-black "
        />
      </div>

      <button className="hover:bg-gray-300 mt-10  ml-[5px] text-start bg-gray-200 w-40 px-3 py-4">
        SEND MESSAGE
      </button>
    </div>
  );
}
