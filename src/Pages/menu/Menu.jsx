import React from "react";

export default function Menu() {
  return (
    <div className="grid  mt-[50px] grid-cols-[500px_500px] justify-center max-sm:grid-cols-1 ">
      <div className="p-10">
        <h1 className="text-4xl mt-5 tracking-[5px] text-center ">Our Menu</h1>
        <h1 className="text-xl tracking-[5px] mt-10">Bread Basket</h1>
        <p className=" text-gray-500 text-[15px] mt-5">
          Assortment of fresh baked fruit breads and muffins 5.50
        </p>

        <h1 className="text-xl tracking-[5px] mt-10">
          Honey Almond Granola with Fruits
        </h1>
        <p className=" text-gray-500 text-[15px] mt-5">
          Natural cereal of honey toasted oats, raisins, almonds and dates 7.00
        </p>

        <h1 className="text-xl tracking-[5px] mt-10">Belgian Waffle</h1>
        <p className=" text-gray-500 text-[15px] mt-5">
          Vanilla flavored batter with malted flour 7.50
        </p>

        <h1 className="text-xl tracking-[5px] mt-10">Scrambled eggs</h1>
        <p className=" text-gray-500 text-[15px] mt-5">
          Scrambled eggs, roasted red pepper and garlic, with green onions 7.50
        </p>

        <h1 className="text-xl tracking-[5px] mt-10">Blueberry Pancakes</h1>
        <p className=" text-gray-500 text-[15px] mt-5">
          With syrup, butter and lots of berries 8.50
        </p>
      </div>
      <div className="p-10">
        <img src="https://www.w3schools.com/w3images/tablesetting.jpg" alt="" />
      </div>
    </div>
  );
}
