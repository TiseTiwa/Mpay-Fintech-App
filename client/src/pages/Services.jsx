import React, { useEffect, useState } from "react";
import spirall from "../assets/Spiral 5.png";
import user from "../assets/user.png";
import best from "../assets/support.png";
import security from "../assets/secure.png";
import lady from "../assets/lady-sup.png";
import team from "../assets/support-team.png";
import binance from "../assets/binance (1).png";
import quick from "../assets/quick.png";
import trust from "../assets/trust.png";
import paypal from "../assets/paypal.png";
import { Link } from "react-router-dom";
import dollar from "../assets/dollar.png";
import arrow from "../assets/arrow.png";
import tablet from "../assets/tablet.png";
import receipt from "../assets/receipt.png";
import simple from "../assets/simple.png";
import credit from "../assets/credit.png";
import umbrella from "../assets/umbrella.png";
import vector from "../assets/Vector.png";
import analytics from "../assets/analytics.png";
import laptop from "../assets/laptop.png";
import hotspot from "../assets/hotspot.png";
import watch from "../assets/watch.png";
import diamond from "../assets/diamond.png";
import payment from "../assets/payment.png";
import glass from "../assets/glasses.png";
import file from "../assets/file-lady.png";
import circlee from "../assets/Circles-5.png";
import ellipse from "../assets/ellipse.png";
import card from "../assets/CARD v.png";
import master from "../assets/master-c.png";
import visa from "../assets/visa-2.png";
import NewLetter from "../Components/NewLetter";
import Footer from "../Components/Footer";
import ScrollReveal from "scrollreveal";

const Services = () => {
  useEffect(() => {
    ScrollReveal().reveal(".lady", {
      duration: 500,
      origin: "left",
      distance: "700px",
      delay: 400,
      easing: "ease-in-out",
      opacity: 0,
    });

    ScrollReveal().reveal(".team", {
      duration: 1000,
      delay: 300,
      opacity: "1",
      distance: "100px",
      easing: "ease-in-out",
      origin: "right",

      scale: 0.5, // Starts small (0.7x size)

      beforeReveal: (el) => {
        el.style.position = "absolute";
        el.style.transform = " scale(0.2)";
        el.style.opacity = "0";
      },

      afterReveal: (el) => {
        el.style.transform = " scale(1)";
        el.style.opacity = "1";
      },
    });

    ScrollReveal().reveal(".money", {
      duration: 1500,
      origin: "left",
      distance: "900px",
      delay: 500,
      easing: "ease-in-out",
      opacity: 0,
    });

    ScrollReveal().reveal(".service", {
      duration: 1000,
      origin: "bottom",
      distance: "200px",
      delay: 200,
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

    ScrollReveal().reveal(".numbers", {
      duration: 1500,
      origin: "right",
      distance: "900px",
      delay: 500,
      easing: "ease-in-out",
      opacity: 0,
    });

    ScrollReveal().reveal(".final", {
      duration: 500,
      origin: "left",
      distance: "500px",
      delay: 500,
      easing: "ease-in-out",
      opacity: 0,
    });
  }, []);

  const [timer, setTimer] = useState(10);
  useEffect(() => {
    setTimeout(() => {
      setTimer((timer) => timer + 10);
    }, 5000);
  }, []);

  return (
    <div className="relative">
      <div className="px-[101px] mt-[119px] relative mb-[160px]">
        <h1 className="text-[70px] leading-[70px] font-semibold mb-[20px] text-[#FFFFFF]">
          OUR SERVICES
        </h1>
        <p className="text-[18px] font-normal leading-[25px] text-[#FFFFFFc7] w-[576px] mx-auto">
          Augue nulla turpis consectetur pharetra fames. Fermentum rhoncus
          lectus condimentum augue. Faucibus a ac urna tellus purus. Ornare
          tellus vitae elit est tellus porta malesuada ut arcu.
        </p>
        <img
          src={spirall}
          alt=""
          className="absolute top-[-225px] left-[0px] z-2"
        />
      </div>

      <div className="bg-[#151518] [clip-path:polygon(0_0%,100%_1.5%,100%_100%,0_100%)]  ">
        <div className="flex items-center justify-between w-[1148px]  ms-[130px] pt-[150px]">
          <div className="flex flex-col items-center gap-[23px]">
            <img src={user} alt="" />
            <div>
              <h4 className="text-[#7D72FF] text-[22px] font-semibold mb-[15px]">
                User Friendly
              </h4>
              <p className="text-[18px] font-normal leading-[25px] text-[#FFFFFFBD] w-[286px]">
                Augue nulla turpis consectetur pharetra fames. rhoncus lectus{" "}
              </p>
            </div>
          </div>

          <div className="flex flex-col items-center gap-[23px]">
            <img src={best} alt="" />
            <div>
              <h4 className="text-[#7D72FF] text-[22px] font-semibold mb-[15px]">
                Best Support
              </h4>
              <p className="text-[18px] font-normal leading-[25px] text-[#FFFFFFBD] w-[286px]">
                Augue nulla turpis consectetur pharetra fames. rhoncus lectus{" "}
              </p>
            </div>
          </div>

          <div className="flex flex-col items-center gap-[23px]">
            <img src={security} alt="" />
            <div>
              <h4 className="text-[#7D72FF] text-[22px] font-semibold mb-[15px]">
                Secure
              </h4>
              <p className="text-[18px] font-normal leading-[25px] text-[#FFFFFFBD] w-[286px]">
                Augue nulla turpis consectetur pharetra fames. rhoncus lectus{" "}
              </p>
            </div>
          </div>
        </div>

        {/* ================================= */}

        <div className="grid grid-cols-2 ms-[83px] gap-[150px] items-end relative mb-[200px]">
          <div className="relative">
            <img src={lady} alt="" className="relative top-[70px] lady" />
            <img
              src={team}
              alt=""
              className="absolute bottom-[-170px] left-[220px] team"
               style={{
                transformOrigin: "top left",
              }}
            />
          </div>

          <div className="flex flex-col text-start ">
            <h2 className="text-[55px] text-[#FFFFFF] leading-[60px] font-semibold pe-[40px] mb-[15px]">
              {" "}
              <span className="text-[#7D72FF]">Best</span> Support & Always
              Ready to Help
            </h2>
            <p className="text-[18px] text-[#FFFFFFC7] leading-[25px] w-[474px] font-normal ">
              Scelerisque urna sed turpis fermentum porttitor metus. Eget
              aliquam vivamus risus odio scelerisque urna diam rhoncus
              phasellus. Felis blandit in quis tellus ultrices enim ut
              porttitor. Sed consectetur tellus velit luctus. Eu odio at
              faucibus massa ac in lectus cras blandit. Bibendum sapien non quis
              rhoncus.
            </p>
          </div>
        </div>

        {/* ============================ */}

        <div className="flex items-center p-[44px]  justify-between mb-[150px] ms-[38px] money">
          <img src={binance} alt="" />
          <img src={quick} alt="" />
          <img src={trust} alt="" />
          <img src={paypal} alt="" />
        </div>

        {/* ============================= */}

        <div className="relative z-2">
          <div>
            <h2 className="text-[55px] font-semibold text-[#FFFFFF] mb-[20px]">
              Our Services
            </h2>
            <p className="text-[18px] font-normal leading-[25px] text-[#FFFFFFC7] w-[481px] mb-[89px] mx-auto">
              Augue nulla turpis consectetur pharetra fames. Fermentum rhoncus
              lectus condimentum augue. Faucibus a ac urna{" "}
            </p>
          </div>

          <div className="grid grid-cols-3  mb-[250px] px-[101px] gap-[20px] items-start justify-start z-4 relative service">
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

            <div className="text-start px-[32px] py-[20px] rounded-[10px] bg-[linear-gradient(222.23deg,_#1E1B30_23.79%,_#1C1B1B_67.85%)] shadow-[0px_4px_4px_10px_#141417]">
              <img src={umbrella} alt="" className="w-[40px] h-[42px] " />
              <h4 className="text-[#7D72FF] text-[22px] font-semibold mt-[20px]">
                Insurance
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
        </div>

        {/* ===================================== */}

        <div className="grid grid-cols-2 px-[101px] mb-[150px] ">
          <div className="text-start">
            <h2 className="text-[55px] leading-[60px] text-[#FFFFFF] font-semibold">
              {" "}
              <span className="text-[#7D72FF]">Hot</span> Promo, Discount, and
              Cashback
            </h2>
            <p className="text-[18px] leading-[25px] text-[#FFFFFFC7] font-normal pe-[100px] mt-[35px] mb-[20px]">
              Scelerisque urna sed turpis fermentum porttitor metus. Eget
              aliquam vivamus risus odio scelerisque urna diam rhoncus
              phasellus. Felis blandit in quis tellus ultrices enim ut
              porttitor. Sed consectetur tellus velit luctus. E
            </p>

            <p className="text-[18px] leading-[25px] text-[#FFFFFFC7] font-normal pe-[100px] mb-[20px]">
              Scelerisque urna sed turpis fermentum porttitor metus. Eget
              aliquam vivamus risus odio scelerisque urna diam rhoncus
              phasellus. Felis blandit in{" "}
            </p>

            <img src={payment} alt="" />
          </div>

          {/* ======== */}
          <div className="relative">
            <img src={vector} alt="" className="relative right-0" />
            <img
              src={analytics}
              alt=""
              className="absolute bottom-[-70px]  right-[340px]"
            />
            <img
              src={laptop}
              alt=""
              className="absolute right-[20px] top-[-20px] laptop"
            />
            <img
              src={hotspot}
              alt=""
              className="absolute right-[-10px] top-[150px] hotspot "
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

        {/* ========================= */}

        <div className="flex gap-[170px] ms-[150px] items-center mb-[181px] numbers">
          <div className="flex flex-col items-center">
            <div className="flex items-start gap-1 ">
              <h2 className="text-[60px] text-[#FFFFFF] font-semibold ">90  </h2>
              <p className="text-[40px] text-[#7D72FF] font-semibold">+</p>
            </div>
            <p className="text-[18px] font-normal text-[#FFFFFFC7]">
              Powered Merchant
            </p>
          </div>

          <div className="flex flex-col items-center">
            <div className="flex items-start gap-1">
              <h2 className="text-[60px] text-[#FFFFFF] font-semibold">50</h2>
              <p className="text-[40px] text-[#7D72FF] font-semibold">+</p>
            </div>
            <p className="text-[18px] font-normal text-[#FFFFFFC7]">
              Trusted Partners
            </p>
          </div>

          <div className="flex flex-col items-center">
            <div className="flex items-start gap-1">
              <h2 className="text-[60px] text-[#FFFFFF] font-semibold">70</h2>
              <p className="text-[40px] text-[#7D72FF] font-semibold">+</p>
            </div>
            <p className="text-[18px] font-normal text-[#FFFFFFC7]">
              Professional Team
            </p>
          </div>

          <div className="flex flex-col items-center">
            <div className="flex items-start gap-1">
              <h2 className="text-[60px] text-[#FFFFFF] font-semibold">90</h2>
              <p className="text-[40px] text-[#7D72FF] font-semibold">+</p>
            </div>
            <p className="text-[18px] font-normal text-[#FFFFFFC7]">
              Happy Customers
            </p>
          </div>
        </div>

        {/* =============================== */}

        <div className="flex px-[101px] justify-between items-end mb-[250px] ">
          <img src={glass} alt="" />

          <div className="text-start">
            <h2 className="text-[55px] font-semibold text-[#FFFFFF] mb-[20px]">
              Payment & Transfer
            </h2>
            <p className="text-[18px] text-[#FFFFFFC7] leading-[25px] font-normal w-[474px] mb-[15px]">
              Scelerisque urna sed turpis fermentum porttitor metus. Eget
              aliquam vivamus risus odio scelerisque urna diam rhoncus
              phasellus. Felis blandit in quis tellus ultrices enim ut
              porttitor. Sed consectetur tellus velit luctus. E
            </p>
            <p className="text-[18px] text-[#FFFFFFC7] leading-[25px] font-normal w-[474px]">
              Scelerisque urna sed turpis fermentum porttitor metus. Eget
              aliquam vivamus risus odio scelerisque urna diam rhoncus
              phasellus. Felis blandit in quis tellus ultrices enim ut
              porttitor. Sed consectetur tellus velit luctus. E
            </p>
          </div>
        </div>

        {/* =========================== */}

        <div className="relative">
          <div className="flex px-[101px] justify-between items-end mb-[200px] relative z-1">
            <div className="text-start">
              <h2 className="text-[55px] font-semibold text-[#FFFFFF] mb-[20px]">
                Save & Budget
              </h2>
              <p className="text-[18px] text-[#FFFFFFC7] leading-[25px] font-normal w-[474px] mb-[15px]">
                Scelerisque urna sed turpis fermentum porttitor metus. Eget
                aliquam vivamus risus odio scelerisque urna diam rhoncus
                phasellus. Felis blandit in quis tellus ultrices enim ut
                porttitor. Sed consectetur tellus velit luctus. E
              </p>
              <p className="text-[18px] text-[#FFFFFFC7] leading-[25px] font-normal w-[474px]">
                Scelerisque urna sed turpis fermentum porttitor metus. Eget
                aliquam vivamus risus odio scelerisque urna diam rhoncus
                phasellus. Felis blandit in quis tellus ultrices enim ut
                porttitor. Sed consectetur tellus velit luctus. E
              </p>
            </div>

            <img src={file} alt="" />
          </div>
          <img
            src={circlee}
            alt=""
            className="absolute right-0 top-[50px] z-0"
          />
        </div>

        {/* ================================ */}

        <div className="px-[101px] grid grid-cols-2 gap-[200px]  items-center relative mb-[100px]">
          <div className="relative">
            <img src={ellipse} alt="" className="relative left-0" />
            <img
              src={card}
              alt=""
              className="absolute left-[10px]  top-[10px] final"
            />
          </div>

          <div className="text-start">
            <h2 className="text-[55px] text-[#FFFFFF] font-semibold">
              {" "}
              <span className="text-[#7D72FF]">MPAY</span> Card
            </h2>
            <p className="text-[18px] text-[#FFFFFFC7] leading-[25px] font-normal w-[474px]">
              Scelerisque urna sed turpis fermentum porttitor metus. Eget
              aliquam vivamus risus odio scelerisque urna diam rhoncus
              phasellus. Felis blandit in quis tellus ultrices enim ut
              porttitor. Sed consectetur tellus velit luctus. E
            </p>

            <div className="flex gap-[50px]">
              <img src={master} alt="" />
              <img src={visa} alt="" />
            </div>
          </div>
        </div>

        {/* =============================== */}

        <NewLetter />

        {/* ============================= */}
        <Footer />
      </div>
    </div>
  );
};

export default Services;
