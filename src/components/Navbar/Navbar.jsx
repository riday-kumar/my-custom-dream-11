import React from "react";
import navImg from "../../assets/logo.png";
import currency from "../../assets/Currency.png";
const Navbar = ({ balance }) => {
  return (
    <div className="navbar">
      <div className="flex-1">
        <a>
          <img className="w-16 h-16" src={navImg} alt="" />
        </a>
      </div>
      <div className="flex gap-3">
        <span className="font-bold">{balance}</span>
        <span>
          <img src={currency} alt="" />
        </span>
      </div>
    </div>
  );
};

export default Navbar;
