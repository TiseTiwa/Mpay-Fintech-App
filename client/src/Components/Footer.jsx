import React from "react";
import { Link } from "react-router-dom";
import logo from "../assets/LOGO.png";
import play from "../assets/playstore.png";
import apple from "../assets/apple.png";
import ming from "../assets/mingcute.png";
import social from "../assets/Social media logos.png";

const Footer = () => {
  return (
    <div className="px-[101px] ">
      <div className="flex justify-start items-center gap-[233px]">
        <div className="text-start">
          <Link to="/">
            <img src={logo} alt="" />
          </Link>
          <p className="text-[18px] font-normal mt-[15px] text-[#FFFFFF] ">
            0ne Application for Every Transaction
          </p>
          <div className="flex justify-start items-center gap-[19px]">
            <img src={apple} alt="" />
            <img src={play} alt="" />
            <img src={ming} alt="" />
          </div>
        </div>

        <div className="flex justify-start items-center gap-[57px]">
          <div className="text-start">
            <h4 className="text-[20px] font-bold text-[#7D72FF] mb-[20px]">
              Other Pages
            </h4>
            <div className="flex flex-col gap-2 text-[16px] text-[#FFFFFFBF] ">
              <Link to="/">Home</Link>
              <Link to="/about">About Us</Link>
              <Link to="/contact">Contact Us</Link>
              <Link to="/services">Services</Link>
            </div>
          </div>

          <div className="text-start">
            <h4 className="text-[20px] font-bold text-[#7D72FF] mb-[20px]">
              Quick Links
            </h4>
            <div className="flex flex-col gap-2 text-[16px] text-[#FFFFFFBF] ">
              <p>Privacy Policy</p>
              <p>Disclaimer</p>
              <p>Security</p>
              <p>FAQ</p>
            </div>
          </div>

          <div className="text-start">
            <h4 className="text-[20px] font-bold text-[#7D72FF] mb-[20px]">
              Social Media
            </h4>
            <div>
              <p className="w-[266px] pe-[20px] pb-[20px] text-[#FFFFFF]">
                Our Support and Sales team are always available 24/7 to answer
                your queries
              </p>
              <img src={social} alt="" />
            </div>
          </div>
        </div>
      </div>

      <div className="mt-[84px] pb-8 ">
        <hr className="h-[3px] bg-[#9090901A]" />
        <div className="mt-[30px] pb-[10px] flex justify-between items-center">
          <p className="text-[14px] font-normal text-[#FFFFFFC7]">
            MPay by Mickietyronne
          </p>
          <p className="text-[14px] font-normal text-[#FFFFFFC7]">
            Copyright, &copy; 2023, All rights reserved
          </p>
        </div>
      </div>
    </div>
  );
};

export default Footer;
