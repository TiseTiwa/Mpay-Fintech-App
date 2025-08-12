import React, { useEffect } from "react";
import binance from "../../assets/binance (1).png";
import quick from "../../assets/quick.png";
import trust from "../../assets/trust.png";
import paypal from "../../assets/paypal.png";
import ellipse from "../../assets/ellipse.png";
import card from "../../assets/card.png";
import iphone from "../../assets/iPhone 12 pro.png";
import user from "../../assets/user.png";
import support from "../../assets/support.png";
import secure from "../../assets/secure.png";

import vector from "../../assets/Vector.png";
import analytics from "../../assets/analytics.png";
import laptop from "../../assets/laptop.png";
import hotspot from "../../assets/hotspot.png";
import watch from "../../assets/watch.png";
import diamond from "../../assets/diamond.png";
import { Link } from "react-router-dom";
import dollar from "../../assets/dollar.png";
import arrow from "../../assets/arrow.png";
import tablet from "../../assets/tablet.png";
import receipt from "../../assets/receipt.png";
import simple from "../../assets/simple.png";
import credit from "../../assets/credit.png";
import spiral2 from "../../assets/Spiral 2.png";
import circle from "../../assets/Circles.png";
import quotes from "../../assets/quote.png";
import qotcon from "../../assets/Vector 62.png";
import woman from "../../assets/woman.png";
import payment from "../../assets/payment.png";
import circle2 from "../../assets/Circle2.png";

import spiralthree from "../../assets/Spiral 3.png";

// FOOTER

import logo from "../../assets/LOGO.png";
import play from "../../assets/playstore.png";
import apple from "../../assets/apple.png";
import ming from "../../assets/mingcute.png";
import social from "../../assets/Social media logos.png";
import ScrollReveal from "scrollreveal";

const MainHome = () => {
  useEffect(() => {
    ScrollReveal().reveal(".money", {
      duration: 1500,
      origin: "left",
      distance: "900px",
      delay: 500,
      easing: "ease-in-out",
      opacity: 0,
    });

    ScrollReveal().reveal(".spiral-hero", {
      duration: 400,
      origin: "right",
      distance: "200px",
      delay: 200,
      easing: "ease-in-out",
      opacity: 0,
    });

    ScrollReveal().reveal(".ellipse-hero", {
      duration: 300,
      origin: "left",
      distance: "200px",
      delay: 400,
      easing: "ease-in-out",
      opacity: 0,
    });

    ScrollReveal().reveal(".card-hero", {
      duration: 500,
      origin: "right",
      distance: "120px", // Looks like it peeks out, not fully slides in
      delay: 600,
      easing: "ease-in-out",
      opacity: 0,
   
      
    });

    ScrollReveal().reveal(".laptop", {
      duration: 800,
      origin: "top",
      distance: "100px",
      delay: 500,
      easing: "cubic-bezier(1,-1,0.5, 3.55)",
      opacity: 0,

      afterReveal: (el) => {
        el.classList.add("bounce-twice-fast");
      },
    });

    ScrollReveal().reveal(".hotspot", {
      duration: 800,
      origin: "right",
      distance: "100px",
      delay: 500,
      easing: "cubic-bezier(1, -1, 0.5, 3.55)",
      opacity: 0,

      afterReveal: (el) => {
        el.classList.add("bounce-twice-fast");
      },
    });

    ScrollReveal().reveal(".watch", {
      duration: 800,
      origin: "bottom",
      distance: "100px",
      delay: 500,
      easing: "cubic-bezier(1, -1, 0.5, 3.55)",
      opacity: 0,
      afterReveal: (el) => {
        el.classList.add("bounce-twice-fast");
      },
    });

    ScrollReveal().reveal(".diamond", {
      duration: 800,
      origin: "bottom",
      distance: "100px",
      delay: 500,
      easing: "cubic-bezier(1, -1, 0.5, 3.55)",
      opacity: 0,
      afterReveal: (el) => {
        el.classList.add("bounce-twice-fast");
      },
    });

    ScrollReveal().reveal(".service", {
      duration: 1500,
      origin: "bottom",
      distance: "200px",
      delay: 500,
      easing: "ease-in-out",
      opacity: 0,
    });
  }, []);

  return (
    <div className="">
      <div className="flex items-center ms-[101px] p-[44px] justify-between money">
        <img src={binance} alt="" />
        <img src={quick} alt="" />
        <img src={trust} alt="" />
        <img src={paypal} alt="" />
      </div>

      {/* ======================= */}

      <div className="grid grid-cols-2 items-center gap-[80px] mt-[150px] px-[101px] mb-[158px]"
      
      
      
      >
        <div className="relative">
          <img src={ellipse} alt="" className="relative left-0 ellipse-hero" />
          <img
            src={card}
            alt=""
            className="absolute left-[-70px]  top-[180px] card-hero"
          />
          <img
            src={iphone}
            alt=""
            className="absolute left-[140px]  top-[60px]"
          />
        </div>

        <div className="text-start  ">
          <h2 className="text-[55px] font-semibold leading-[60px] text-[#FFFFFF] mb-[25px] w-[630px] ">
            Manage Everything in Your{" "}
            <span className="text-[#7D72FF] "> Hand</span>
          </h2>
          <p className="text-[18px] font-normal text-[#FFFFFFC7] leading-[25px] w-[576px] ">
            Augue nulla turpis consectetur pharetra fames. Fermentum rhoncus
            lectus condimentum augue. Faucibus a ac urna tellus purus. Ornare
            tellus vitae elit est tellus porta malesuada ut arcu.
          </p>

          <div className="mt-[52px] flex flex-col justify-start items-center gap-[38px] ">
            <div className="flex justify-start items-center gap-[37px]">
              <div>
                <img src={user} alt="" />
              </div>
              <div>
                <h4 className="text-[#7D72FF] text-[22px] font-semibold leading-[25px] ">
                  User Friendly
                </h4>
                <p className="text-[#FFFFFFC7] text-[18px] font-normal leading-[25px] w-[354px]  ">
                  Augue nulla turpis consectetur pharetra fames. Fermentum
                  rhoncus lectus
                </p>
              </div>
            </div>

            <div className="flex justify-start items-center gap-[37px]">
              <div>
                <img src={support} alt="" />
              </div>
              <div>
                <h4 className="text-[#7D72FF] text-[22px] font-semibold leading-[25px]  ">
                  Best Support
                </h4>
                <p className="text-[#FFFFFFC7] text-[18px] font-normal leading-[25px] w-[354px] ">
                  Augue nulla turpis consectetur pharetra fames. Fermentum
                  rhoncus lectus
                </p>
              </div>
            </div>

            <div className="flex justify-start items-center gap-[37px]">
              <div>
                <img src={secure} alt="" />
              </div>
              <div>
                <h4 className="text-[#7D72FF] text-[22px] font-semibold leading-[25px]">
                  Secure
                </h4>
                <p className="text-[#FFFFFFC7] text-[18px] font-normal leading-[25px] w-[354px] ">
                  Augue nulla turpis consectetur pharetra fames. Fermentum
                  rhoncus lectus
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ==================================================== */}

      <div className="grid grid-cols-2 mb-[285px] px-[101px]">
        <div className="mt-[182px] text-start ">
          <h2 className="text-[55px] font-semibold leading-[60px] text-[#FFFFFF] h-[133px]">
            Enjoy <span className="text-[#7D72FF]">Enormous</span> Business
            Promos
          </h2>
          <p className="text-[#FFFFFFC7] text-[18px] font-normal leading-[25px] mb-[40px] pe-[150px] ">
            Augue nulla turpis consectetur pharetra fames. Fermentum rhoncus
            lectus condimentum augue. Faucibus a ac urna tellus purus. Ornare
            tellus vitae elit est tellus porta malesuada ut arcu.
          </p>
          <button className="py-[15px] px-[50px] bg-[#7D72FF] rounded-[27px] h-[65px] text-[16px] text-[#FFFFFF]">
            GET STARTED
          </button>
        </div>

        <div className="relative">
          <img src={vector} alt="" className="relative right-0" />
          <img
            src={analytics}
            alt=""
            className="absolute bottom-[-40px]  right-[380px] stats"
          />
          <img
            src={laptop}
            alt=""
            className="absolute right-[20px] top-[-20px] laptop"
          />
          <img
            src={hotspot}
            alt=""
            className="absolute right-[-10px] top-[150px] hotspot"
          />
          <img
            src={watch}
            alt=""
            className="absolute right-[35px] bottom-[70px] watch"
          />
          <img
            src={diamond}
            alt=""
            className="absolute right-[220px] bottom-[-10px] diamond"
          />
        </div>
      </div>

      {/* ========================================== */}
      <div className="relative z-2 ">
        <div>
          <h2 className="text-[55px] font-semibold text-[#FFFFFF] mb-[20px]">
            Our Services
          </h2>
          <p className="text-[18px] font-normal leading-[25px] text-[#FFFFFFC7] w-[481px] mb-[89px] mx-auto">
            Augue nulla turpis consectetur pharetra fames. Fermentum rhoncus
            lectus condimentum augue. Faucibus a ac urna{" "}
          </p>
        </div>

        <div className="grid grid-cols-3  mb-[279px] px-[101px] gap-[20px] items-start justify-start z-4 relative service">
          <div className="text-start px-[32px] py-[20px] rounded-[10px] bg-[linear-gradient(222.23deg,_#1E1B30_23.79%,_#1C1B1B_67.85%)] shadow-[0px_4px_4px_10px_#141417]">
            <img src={dollar} alt="" className="h-[59px]" />

            <h4 className="text-[#7D72FF] text-[22px] font-semibold mt-[20px]">
              Payment Management
            </h4>
            <p className="text-[#FFFFFFC7] text-[16px] leading-[25px] mt-[15px] font-normal">
              Augue nulla turpis consectetur pharetra fames. Fermentum rhoncus
              lectus condimentum aug
            </p>
            <Link className="flex justify-start items-center gap-2.5 text-[18px] text-[#7D72FF] mt-[25px]">
              Learn More
              <img src={arrow} alt="" />
            </Link>
          </div>

          <div className="text-start px-[32px] py-[20px] rounded-[10px] bg-[linear-gradient(222.23deg,_#1E1B30_23.79%,_#1C1B1B_67.85%)] shadow-[0px_4px_4px_10px_#141417]">
            <img src={tablet} alt="" />
            <h4 className="text-[#7D72FF] text-[22px] font-semibold mt-[20px]">
              Personal Dashboard
            </h4>
            <p className="text-[#FFFFFFC7] text-[16px] leading-[25px] mt-[15px] font-normal">
              Augue nulla turpis consectetur pharetra fames. Fermentum rhoncus
              lectus condimentum aug
            </p>
            <Link className="flex justify-start items-center gap-2.5 text-[18px] text-[#7D72FF] mt-[25px]">
              Learn More
              <img src={arrow} alt="" />
            </Link>
          </div>

          <div className="text-start px-[32px] py-[20px] rounded-[10px] bg-[linear-gradient(222.23deg,_#1E1B30_23.79%,_#1C1B1B_67.85%)] shadow-[0px_4px_4px_10px_#141417]">
            <img src={receipt} alt="" />
            <h4 className="text-[#7D72FF] text-[22px] font-semibold mt-[20px]">
              {" "}
              Integrated Payment
            </h4>
            <p className="text-[#FFFFFFC7] text-[16px] leading-[25px] mt-[15px] font-normal">
              Augue nulla turpis consectetur pharetra fames. Fermentum rhoncus
              lectus condimentum aug
            </p>
            <Link className="flex justify-start items-center gap-2.5 text-[18px] text-[#7D72FF] mt-[25px]">
              Learn More
              <img src={arrow} alt="" />
            </Link>
          </div>

          <div className="text-start px-[32px] py-[20px] rounded-[10px] bg-[linear-gradient(222.23deg,_#1E1B30_23.79%,_#1C1B1B_67.85%)] shadow-[0px_4px_4px_10px_#141417]">
            <img src={simple} alt="" />
            <h4 className="text-[#7D72FF] text-[22px] font-semibold mt-[20px]">
              Business Tracking
            </h4>
            <p className="text-[#FFFFFFC7] text-[16px] leading-[25px] mt-[15px] font-normal">
              Augue nulla turpis consectetur pharetra fames. Fermentum rhoncus
              lectus condimentum aug
            </p>
            <Link className="flex justify-start items-center gap-2.5 text-[18px] text-[#7D72FF] mt-[25px]">
              Learn More
              <img src={arrow} alt="" />
            </Link>
          </div>

          <div className="text-start px-[32px] py-[20px] rounded-[10px] bg-[linear-gradient(222.23deg,_#1E1B30_23.79%,_#1C1B1B_67.85%)] shadow-[0px_4px_4px_10px_#141417]">
            <img src={credit} alt="" className="w-[42px] h-[42px] " />
            <h4 className="text-[#7D72FF] text-[22px] font-semibold mt-[20px]">
              Credit and Debit card
            </h4>
            <p className="text-[#FFFFFFC7] text-[16px] leading-[25px] mt-[15px] font-normal">
              Augue nulla turpis consectetur pharetra fames. Fermentum rhoncus
              lectus condimentum aug
            </p>
            <Link className="flex justify-start items-center gap-2.5 text-[18px] text-[#7D72FF] mt-[25px]">
              Learn More
              <img src={arrow} alt="" />
            </Link>
          </div>
        </div>

        <img src={circle} alt="" className="absolute left-0 top-[-645px] z-0" />
        <img
          src={spiral2}
          alt=""
          className="absolute right-0 bottom-[-450px] z-0"
        />
      </div>

      {/* =================================== */}
      <div className="relative px-[101px] z-3 mb-[267px]">
        <img src={quotes} alt="" className="absolute left-[50%]" />
        <img src={qotcon} alt="" className="" />

        <div className="absolute top-[30%] left-[25%]">
          <p className="text-[26px] font-normal leading-[35px] text-[#FFFFFFC7] w-[757px]">
            Augue nulla turpis consectetur pharetra fames. Fermentum rhoncus
            lectus condimentum augue. Faucibus a ac urna tellus purus. Ornare
            tellus vitae elit est tellus porta malesuada ut arcu.
          </p>
          <div className="flex items-start justify-center gap-[20px] mt-2.5">
            <img src={woman} alt="" />
            <div className="text-start">
              <h4 className="text-[26px] font-normal text-[#000000]">
                Babatunde Alisha
              </h4>
              <p className="text-[22px] font-normal text-[#FFFFFFC7]">
                Customer
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ================================================== */}
      <div className="relative px-[101px] mb-[200px]">
        <div className="text-start w-[542px] ">
          <h2 className="text-[55px] font-semibold leading-[60px] mb-[20px] text-[#FFFFFF]">
            Support Payment From Every Platform
          </h2>
          <p className="text-[18px] w-[481px] text-[#FFFFFFC7] mb-[30px] leading-[25px]">
            Augue nulla turpis consectetur pharetra fames. Fermentum rhoncus
            lectus condimentum augue. Faucibus a ac urna tellus purus. Ornare
            tellus vitae elit est tellus porta malesuada ut arcu.
          </p>
          <h5 className="text-[16px] font-semibold mb-[25px] text-[#FFFFFF]">
            Supported Payment
          </h5>
          <img src={payment} alt="" />
        </div>
        <img
          src={circle2}
          alt=""
          className="absolute  right-0 top-[-200px] z-1"
        />
      </div>
      {/* =================NEWSLETTER========================= */}

      <div className="mb-[158px]">
        <div className="relative mx-[90px] bg-[#7D72FF] py-[62px] rounded-[20px] ">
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
      {/* ===============FOOTER================== */}

      <div className="px-[101px] ">
        <div className="flex justify-start items-center gap-[200px]">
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
    </div>
  );
};

export default MainHome;
