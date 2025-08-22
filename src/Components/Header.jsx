import React from "react";
import Logo from "../assets/Logo.png";

const Header = () => {
  return (
    <div class="flex bg-white h-18">
      <div class="flex justify-left items-center bg-white w-[50%]">
        <div class="flex justify-center items-center">
          <img class="w-auto h-27 " src={Logo} alt="" />
        </div>
      </div>
      <div class="flex justify-center">
        <div class="flex justify-between items-center space-x-9 size-0.6 pl-20">
          <div class="font-semibold hover:cursor-pointer hover:text-green-600 hover:underline">
            About Us
          </div>
          <div class="font-semibold hover:cursor-pointerhover:cursor-pointer hover:text-green-600 hover:underline ">
            Destinations
          </div>
          <div class="font-semibold hover:cursor-pointer hover:text-green-600 hover:underline hover:bg-yellow-500over:cursor-pointer">
            Find Buddy
          </div>
          <div class="font-semibold hover:cursor-pointer hover:text-green-600 hover:underline hover:bg-yellow-500hover:cursor-pointer">
            Login
          </div>
          <div>
            <button className="bg-green-800 text-white px-5 py-2 rounded-full hover:bg-green-700 transition duration-300">
              Sign Up
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
