import React from "react";

const Footer = () => {
  return (
    <div className="bg-slate-800 text-white py-1 text-center w-full">
      <div className="logo font-bold text-2xl">
        <span className="text-green-700">&lt;</span>Pass
        <span className="text-green-700">Mate/&gt;</span>
      </div>
      <div className="flex justify-center text-md">
        Created with
        <img className="w-6 mx-2" src="icons/heart.png" alt="heart" /> by Dhruw
      </div>
    </div>
  );
};

export default Footer;
