import React from "react";
import { BsArrowRight } from "react-icons/bs";

const Button = ({ title }) => {
  return (
    <button className="bg-green-600 flex items-center  gap-1 text-white px-6 py-3 rounded-full hover:bg-green-700 transition">
      {title}
      <span className="text-2xl"><BsArrowRight /></span>
    </button>
  );
};

export default Button;
