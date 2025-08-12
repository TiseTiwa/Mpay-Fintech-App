import React, { useEffect } from "react";
import outcome from "../assets/outcome.png";
import iphone from "../assets/iPhone 13.png";
import oval from "../assets/oval.png";
import spiral from "../assets/Spiral.png";
import { Link, useNavigate } from "react-router-dom";
import mpayLogo from "../assets/MPAY LOGO.png";
import ScrollReveal from "scrollreveal";
import useAuth from "../hooks/useAuth";

const HeroSection = () => {
  useEffect(() => {
    ScrollReveal().reveal(".spiral-hero", {
      duration: 400,
      origin: "right",
      distance: "300px",
      delay: 200,
      easing: "ease-in-out",
      opacity: 0,
    });

    ScrollReveal().reveal(".outcome", {
      duration: 500,
      origin: "top",
      distance: "800px",
      delay: 700,
      easing: "ease-in-out",
      opacity: 0,
    });

    ScrollReveal().reveal(".phone-hero", {
      duration: 500,
      origin: "bottom",
      distance: "800px",
      delay: 1000,
      easing: "ease-in-out",
      opacity: 0,
    });
  }, []);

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
    <div>
      <div className="px-[101px] py-[24px] flex items-center w-full justify-between">
        <img src={mpayLogo} alt="" />

        <div className=" flex items-center gap-[60px]">
          <div className="w-[378px] flex items-center justify-between font-normal text-white text-[16px]">
            <Link to="/">HOME</Link>
            <Link to="/about">ABOUT US</Link>
            <Link to="/services">SERVICES</Link>
            <Link to="/contact">CONTACT US</Link>
          </div>
          <button onClick={handleLearnMoreClick} className="cursor-pointer px-[33px] py-[10px] bg-[#7D72FF] rounded-[27px] font-normal text-white text-[16px] h-[55px]">
            LEARN MORE
          </button>
        </div>
      </div>

      {/* ========================= */}
      <div className="flex px-[101px] items-center h-[950px] relative">
        <div className="text-start flex flex-col items-start">
          <h1 className="text-[55px] text-white leading-[70px] h-[169px] font-semibold w-[652px]  ">
            <span className="text-[#7D72FF]">FASTEST</span> PAYMENT METHOD EVER
          </h1>
          <p className="text-[16px] text-[#FFFFFFB2] font-normal leading-[25px] w-[499px] pe-[50px]">
            Massa cursus cum in at tincidunt nisl id nisl. In ac viverra quis
            massa in pharetra praesent. Nisl in torto bgbdsudhg hdhjdkjAugue
            nulla turpis consectetur pharetra fames. Fermentum rhoncus lectus
            condimentum augue. Faucibus a ac urna tellus purus. Ornare tellus
            vitae elit est tellus porta malesuada ut arcu.
          </p>
          <button onClick={handleLearnMoreClick} className="cursor-pointer mt-[55px] px-[50px] py-[15px] bg-[#7D72FF] rounded-[27px] h-[65px] text-[#FFFFFF] font-semibold text-[16px]">
            LEARN MORE
          </button>
        </div>

        {/* {=========================================} */}
        <div className="mt-[29px] absolute top-0 right-[101px] z-0">
          <img
            src={outcome}
            alt=""
            className="absolute right-[10px] top-[65px] z-[4] outcome"
          />
          <img
            src={iphone}
            alt=""
            className="absolute right-[100px] top-[180px] z-[3] phone-hero"
          />
          <img
            src={oval}
            alt=""
            className="absolute right-[-10px] top-[55px] z-[2]"
          />
          <img
            src={spiral}
            alt=""
            className="relative right-[-100px] spiral-hero "
          />
        </div>
      </div>

      {/* ============================== */}
    </div>
  );
};

export default HeroSection;
