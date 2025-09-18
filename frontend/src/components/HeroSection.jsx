import React from "react";
import Card from "./Cards.jsx";

const Herosection = () => {
  return (
    <div>
      <div className="flex flex-col items-center justify-center text-center mt-20 px-4">
        <h1 className="text-5xl font-bold mb-4">Learn Anytime, Anywhere</h1>
        <p className="text-lg mb-6 text-gray-600 max-w-3xl py-4">
          Join our online learning platform to access top-quality courses, expert instructors, and interactive learning experiences that help you
          grow your skills at your own pace.
        </p>

        <button className="bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-800 duration-500">
          Start Learning
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 w-full max-w-6xl mx-auto px-4">
        <Card
          pic="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
          title="Expert Instructors"
          description="Learn from industry professionals with years of experience."
        />
        <Card
          pic="https://cdn-icons-png.flaticon.com/512/942/942799.png"
          title="Flexible Learning"
          description="Access courses anytime, anywhere, and learn at your own pace."
        />
        <Card
          pic="https://cdn-icons-png.flaticon.com/512/3135/3135810.png"
          title="Certifications"
          description="Earn certificates to showcase your achievements and boost your career."
        />
      </div>
    </div>
  );
};

export default Herosection;
