import React from "react";
import Frame from "../assets/Frame.png";

const Aboutus = () => {
  return (
    <div>
      <div>
        <div
          className="w-full absolute-right h-[650px] bg-cover bg-center inline-block bg-amber-500"
          style={{ backgroundImage: `url(${Frame})` }}
        >
          <div class="flex flex-col items-center justify-center mt-32 text-center">
            <div class="">
              <h1 class=" text-4xl text-green-800 font-bold">About Us</h1>
              <h2 class="mt-3.5 text-2xl text-green-800 font-bold">
                Why Choose Companio?
              </h2>
              <p class="mx-30 mt-15">
                Lorem ipsum dolor, sit amet consectetur adipisicing elit. Dolore
                et possimus vero ut sint voluptatibus nobis ipsam alias odit
                placeat? Quaerat illum iste officia incidunt, architecto
                repudiandae a magnam et.Lorem ipsum dolor sit amet consectetur
                adipisicing elit. Blanditiis laudantium eligendi est nostrum
                optio repellendus praesentium, quasi culpa omnis perferendis
                voluptate eos voluptatibus asperiores deleniti amet nesciunt
                corrupti impedit? Deserunt!
              </p>
            </div>
          </div>
          <br/><br/>
          <div className="flex flex-col md:flex-row justify-center items-center gap-6 p-8 px-30">
            {/* Mission Card */} 
            <div className="bg-green-100 shadow-md rounded-2xl p-6 w-full md:w-1/2 text-center">
              <div className="flex justify-center mb-4">
                <div className="bg-green-100 p-3 rounded-full">
                  <span className="text-green-600 text-2xl">🎯</span>
                </div>
              </div>
              <h2 className="text-xl font-semibold text-green-700 mb-3">
                Our Mission
              </h2>
              <p className="text-gray-600">
                Our mission is to create a global community where solo travelers
                can discover companions who share their passion for exploration.
                We aim to make travel more meaningful, and safe by connecting
                people with similar interests.
              </p>
            </div>

            {/* Vision Card */}
            <div className="bg-green-100 shadow-md rounded-2xl p-6 w-full md:w-1/2 text-center">
              <div className="flex justify-center mb-4">
                <div className="bg-green-100 p-3 rounded-full">
                  <span className="text-green-600 text-2xl">👁️</span>
                </div>
              </div>
              <h2 className="text-xl font-semibold text-green-700 mb-3">
                Our Vision
              </h2>
              <p className="text-gray-600">
                We envision a world where no traveler ever feels alone. Companio
                strives to be the most trusted platform for connecting explorers
                worldwide, making travel not just about destinations but also
                about people you meet along the way.
              </p>
            </div>
          </div>
        </div>
        <div></div>
      </div>
    </div>
  );
};

export default Aboutus;
