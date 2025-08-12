import React from "react";
import mpayLogo from "../assets/MPAY LOGO.png";
import { Link, useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";

const NavBar = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const handleLearnMoreClick = () => {
    if (!user) {
      navigate("/signup", { state: { from: "/learn" } });
    } else {
      navigate("/learn");
    }
  };
  return (
    <div className="px-[101px] py-[24px] flex items-center w-full justify-between">
      <img src={mpayLogo} alt="" />

      <div className=" flex items-center gap-[60px]">
        <div className="w-[378px] flex items-center justify-between font-normal text-white text-[16px]">
          <Link to="/">HOME</Link>
          <Link to="/about">ABOUT US</Link>
          <Link to="/services">SERVICES</Link>
          <Link to="/contact">CONTACT US</Link>
        </div>
        <button
          onClick={handleLearnMoreClick}
          className="cursor-pointer px-[33px] py-[10px] bg-[#7D72FF] rounded-[27px] font-normal text-white text-[16px] h-[55px]"
        >
          LEARN MORE
        </button>
      </div>
    </div>
  );
};

export default NavBar;
