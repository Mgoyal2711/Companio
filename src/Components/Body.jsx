import React from "react";
import HeroPage from "../assets/HeroPage.png";

const Body = () => {
  return (
    <div>
      <div>
        <div
          className="w-full absolute-right h-[650px] bg-cover bg-center inline-block bg-amber-500"
          style={{ backgroundImage: `url(${HeroPage})` }}
        >
          <div class="ml-7 text-green-600  inline-block ">
            <br />
            <br />
            <br />
            <h2 class="text-3xl font-semibold">TRAVEL SOLO, NEVER ALONE</h2>
            <br />
            <h1 class="to-green-600 font-bold text-7xl">Find your</h1>
            <h1 class="to-green-600 font-bold text-7xl">Companio, and</h1>
            <h1 class="to-green-600 font-bold text-7xl">Explore together</h1>
            <br />
            <br />
            <h3 class="text-1.5xl text-black font-medium">
              Find like-minded travel companions, explore new
            </h3>
            <h3 class="text-1.5xl text-black font-medium">
              destinations together, and create unforgettable memories
            </h3>
            <h3 class="text-1.5xl text-black font-medium">with Compani.</h3>
          </div>
          <div class=" mt-20 ml-18 flex">
            <div>
              <button className="bg-green-800 text-white px-5 py-2 rounded-full hover:bg-green-700 transition duration-300">
                Find Buddy
              </button>
            </div>
            <div>
              <button className="ml-10 text-black px-5 py-2 rounded-full hover:bg-green-300 transition duration-300">
                AI Companio
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Body;
