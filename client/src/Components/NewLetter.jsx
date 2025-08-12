import React from "react";
import { Link } from "react-router-dom";
import spiralthree from "../assets/Spiral 3.png";

const NewLetter = () => {
  return (
    <div className="mb-[158px] ">
      <div className="relative mx-[101px] bg-[#7D72FF] py-[62px] rounded-[20px] ">
        <div className="flex justify-start items-center gap-[60px]">
          <h2 className="text-[55px] leading-[60px] font-semibold text-[#FFFFFF] w-[541px] text-start  ml-[110px]">
            Keep Updated About Our Product
          </h2>
          <div className="relative z-2">
            <input
              type="text"
              placeholder="YOUR EMAIL ADDRESS"
              className="py-[16px] pe-[150px] ps-[49px] placeholder:text-[16px] placeholder:font-normal
               placeholder:text-[#7D72FF] bg-[#FFFFFF] rounded-[25px]"
            />
            <Link
              className="absolute text-[16px] bg-[#7D72FF]  font-normal text-[#FFFFFF] py-[11.5px] px-[51.5px] 
            rounded-[25px] right-1 top-[3px]"
            >
              SUBMIT
            </Link>
          </div>
        </div>
        <img
          src={spiralthree}
          alt=""
          className="absolute right-0 top-[10px] z-0"
        />
      </div>
    </div>
  );
};

export default NewLetter;
