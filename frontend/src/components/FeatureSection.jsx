import React from "react";

const FeatureSection = () => {
  return (
    <div className="bg-gray-900 text-white py-16 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        <div>
          <h2 className="text-4xl font-bold mb-4">
            Powerful Features <br /> To Boost Your Learning
          </h2>
          <p className="text-gray-300 mb-6">
            Our platform offers interactive lessons, progress tracking, and
            expert guidance to help you learn smarter and faster. Stay motivated
            with gamified challenges and achieve your goals with ease.
          </p>
          <button className="bg-white text-gray-900 px-6 py-3 rounded-full font-semibold hover:bg-gray-200 duration-300">
            Explore Features
          </button>
        </div>

        <div className="flex justify-center">
          <div className="bg-gray-200 rounded-lg w-72 h-48 md:w-96 md:h-56 flex items-center justify-center overflow-hidden">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTw-R2iRzPp80xhQRf--HhXya_O2RHj_QZMnA&s"
              alt="Online learning"
              className="rounded-xl shadow-lg w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeatureSection;
