import React from "react";

const Navbar = () => {
  return (
    <nav className="bg-slate-800 text-white">
      <div className="mycontainer flex items-center justify-between px-4 py-5 h-14">
        <div className="logo font-bold text-2xl">
          <span className="text-green-500">&lt;</span>Pass
          <span className="text-green-500">Mate/&gt;</span>
        </div>
        {/* <ul>
          <li className="flex gap-4">
            <a href="#">Home</a>
            <a href="#">About</a>
            <a href="#">Contact</a>
          </li>
        </ul> */}
        <div className="button text-white bg-green-700 my-5 mx-2 rounded-full flex justify-between items-center">
          <img
            className="invert w-10 p-1"
            src="/icons/github.png"
            alt="github logo"
          />
          <span className="font-bold px-2">GitHub</span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
