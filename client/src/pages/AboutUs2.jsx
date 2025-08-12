import React, { useEffect } from "react";
import circle3 from "../assets/Circles-3.png";
import user from "../assets/user.png";
import best from "../assets/support.png";
import security from "../assets/secure.png";
import guy from "../assets/guy.png";
import guyback from "../assets/guy-back.png";
import spirall from "../assets/Spiral 4.png";
import binance from "../assets/binance (1).png";
import quick from "../assets/quick.png";
import trust from "../assets/trust.png";
import paypal from "../assets/paypal.png";
import purple from "../assets/purple-circle.png";
import cardx from "../assets/CARD vv.png";
import phonex from "../assets/iPhone 13 Pro.png";
import guyy from "../assets/man-2.png";
import ladies from "../assets/ladies.png";
import app from "../assets/mob-app.png";
import pay from "../assets/paypal logo.png";
import visa from "../assets/visa.png";
import mastercard from "../assets/mastercard.png";
import photo1 from "../assets/photo-1.png";
import photo2 from "../assets/photo-2.png";
import photo3 from "../assets/photo-3.png";
import photo4 from "../assets/photo-4.png";
import photo5 from "../assets/photo-5.png";
import twitter from "../assets/twitter.png";
import facebook from "../assets/facebook.png";
import linked from "../assets/linkedin.png";
import insta from "../assets/insta.png";
import circular from "../assets/Circles-4.png";
import NewLetter from "../Components/NewLetter";
import Footer from "../Components/Footer";
import ScrollReveal from "scrollreveal";
import { useState } from "react";

const AboutUs2 = () => {
  // ==================== COUNT UP ===========================
  // Hold the live count values for eah of the four stats

  const [counts, setCounts] = useState([10, 10, 10, 10]);

  // The final numbers we want to count up to for each stats
  const targetValue = [100, 400, 100, 200];

  // flag to prevent re-runing the aanimation after it done
  const [hasAnimated, setHasAnimated] = useState(false);

  // run one (and on hasAnimated changes) to install scroll listener

  useEffect(() => {
    // function to trigger on every scroll event

    const handleScroll = () => {
      // If we have already animated, do nothing
      if (hasAnimated) {
        return;
      }

      // find the container element for our counters
      const section = document.querySelector(".serviceCount");

      // if its not in display yet, run away
      if (!section) {
        return;
      }

      // get the distance from the top of viewport to the element before animation begins
      const { top } = section.getBoundingClientRect();

      // if the element is scrolled into view from the top by (50px threshold)

      if (top < window.innerHeight - 100) {
        // if mark as animated ao we dont retrigger
        setHasAnimated(true);

        const targets = [100, 400, 100, 200];
        const steps = [10, 50, 10, 20];
        const duration = 1000;

        targets.forEach((target, id) => {
          // total time (milli sec) we want the count animation to take
          const increment = steps[id];
          const stepsCount = target / increment;
          const stepTime = duration / stepsCount;

          // calculate how often the increment by 10

          // start counting from ten

          let currentNumber = 0;

          // set up an interval to tick current up
          const timer = setInterval(() => {
            // increment by 10
            currentNumber += increment;

            // update state for this particular counter
            setCounts((previousNumber) => {
              // copy the old array
              const next = [...previousNumber];
              // replace at our index with the new current
              next[id] = Math.min(currentNumber, target);
              return next;
            });

            // once we reach the target, stop the interval

            if (currentNumber >= target) {
              clearInterval(timer);
            }
          }, stepTime);
        });
      }
    };

    // attach the scroll handler to window
    window.addEventListener("scroll", handleScroll);
    // also run it immediately in case  the section is already visible

    handleScroll();
    // cleanup:  remove listener when component unmounts or deps change
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [hasAnimated]);

  // ================== SCROLL REVEAL ============================
  useEffect(() => {
    ScrollReveal().reveal(".growing-image", {
      duration: 1000,
      delay: 300,
      opacity: "2",
      distance: "0px",
      easing: "ease-in-out",
      scale: 0.2, // Starts small (0.7x size)

      // 🎯 Apply exaggerated corner rounding before reveal
      beforeReveal: (el) => {
        el.style.opacity = "0.80";

        el.style.borderTopLeftRadius = "250px";
        el.style.borderBottomRightRadius = "250px";
      },

      // ✅ Return to normal corners after reveal
      afterReveal: (el) => {
        el.style.opacity = "1";
        el.style.borderTopLeftRadius = "0px";
        el.style.borderBottomRightRadius = "0px";
        el.style.borderTopRightRadius = "0px";
        el.style.borderBottomLeftRadius = "0px";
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

    ScrollReveal().reveal(".cardx", {
      duration: 500,
      origin: "left",
      distance: "500px",
      delay: 700,
      easing: "ease-in-out",
      opacity: 0,
    });

    ScrollReveal().reveal(".phonex", {
      duration: 200,
      origin: "top",
      distance: "200px",
      delay: 500,
      easing: "ease-in-out",
      opacity: 0,
    });

    ScrollReveal().reveal(".guyy", {
      duration: 800,
      origin: "bottom",
      distance: "1000px",
      delay: 1000,
      easing: "ease-in-out",
      opacity: 0,
    });

    ScrollReveal().reveal(".app", {
      duration: 800,
      origin: "bottom",
      distance: "1000px",
      delay: 200,
      easing: "ease-in-out",
      opacity: 0,
    });

    ScrollReveal().reveal(".pay", {
      duration: 800,
      origin: "top",
      distance: "1000px",
      delay: 600,
      easing: "ease-in-out",
      opacity: 0,
    });

    ScrollReveal().reveal(".mastercard", {
      duration: 800,
      origin: "bottom",
      distance: "1000px",
      delay: 600,
      easing: "ease-in-out",
      opacity: 0,
    });

    ScrollReveal().reveal(".visa", {
      duration: 800,
      origin: "right",
      distance: "1000px",
      delay: 1000,
      easing: "ease-in-out",
      opacity: 0,
    });

    ScrollReveal().reveal(".about", {
      duration: 1000,
      origin: "bottom",
      distance: "200px",
      delay: 200,
      easing: "ease-in-out",
      opacity: 0,
    });

    ScrollReveal().reveal(".numbers", {
      duration: 1500,
      origin: "right",
      distance: "900px",
      delay: 500,
      easing: "ease-in-out",
      opacity: 0,
    });
  }, []);

  return (
    <div className="relative ">
      <div className="px-[101px] mt-[131px] relative">
        <h1 className="text-[70px] leading-[70px] font-semibold mb-[20px] text-[#FFFFFF]">
          ABOUT US
        </h1>
        <p className="text-[18px] font-normal leading-[25px] text-[#FFFFFFc7] w-[403px] mx-auto">
          Augue nulla turpis consectetur pharetra fames. rhoncus lectus Augue
          nulla turpis consectetur pharetra{" "}
        </p>
        <img
          src={circle3}
          alt=""
          className="absolute top-[-240px] left-0 z-2"
        />
      </div>

      {/* ===================================== */}
      <div className="bg-[#151518] [clip-path:polygon(0_0.8%,100%_3%,100%_100%,0_100%)] ">
        <div className="px-[90px] grid grid-cols-2 relative mb-[120px] items-center w-full justify-between">
          <div className="text-start mt-[248px] ">
            <h2 className="text-[55px] font-semibold text-[#FFFFFF] mb-[15px]">
              Crafted by the Creative Genzies
            </h2>
            <p className="text-[18px] font-normal leading-[25px] text-[#FFFFFFBD] pe-[40px] mb-[35px] ">
              Purus sit imperdiet egestas penatibus. Duis odio metus tristique
              orci rutrum ipsum mattis. Auctor vel commodo consectetur placerat
              semper vel. Nunc volutpat eget facilisis dui tellus. Elementum
              ornare non sollicitudin hendrerit nunc mi proin nibh. Adipiscing
              at mi ultrices et sagittis nibh libero. Pha
            </p>

            {/* =============== */}
            <div className="flex flex-col justify-start items-center gap-[65px] ">
              <div className="flex justify-start items-center gap-[35px]">
                <img src={user} alt="" />
                <div>
                  <h4 className="text-[22px] font-semibold text-[#7D72FF] mb-[15px]">
                    User Friendly
                  </h4>
                  <p className="text-[18px] font-normal leading-[25px] text-[#FFFFFFBD] pe-[140px]">
                    Augue nulla turpis consectetur pharetra fames. rhoncus
                    lectus Augue nulla turpis consectetur pharetra{" "}
                  </p>
                </div>
              </div>

              <div className="flex justify-start items-center gap-[35px]">
                <img src={best} alt="" />
                <div>
                  <h4 className="text-[22px] font-semibold text-[#7D72FF] mb-[15px]">
                    {" "}
                    Best Support
                  </h4>
                  <p className="text-[18px] font-normal leading-[25px] text-[#FFFFFFBD] pe-[140px]">
                    Augue nulla turpis consectetur pharetra fames. rhoncus
                    lectus Augue nulla turpis consectetur pharetra{" "}
                  </p>
                </div>
              </div>

              <div className="flex justify-start items-center gap-[35px]">
                <img src={security} alt="" />
                <div>
                  <h4 className="text-[22px] font-semibold text-[#7D72FF] mb-[15px]">
                    Security
                  </h4>
                  <p className="text-[18px] font-normal leading-[25px] text-[#FFFFFFBD] pe-[140px]">
                    Augue nulla turpis consectetur pharetra fames. rhoncus
                    lectus Augue nulla turpis consectetur pharetra{" "}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative ms-[70px]">
            <img
              src={guy}
              alt=""
              className="relative z-4  growing-image"
              style={{
                transformOrigin: "top left",
              }}
            />
            <img
              src={guyback}
              alt=""
              className="absolute right-[5px] top-[48px] z-2"
            />
          </div>

          <img
            src={spirall}
            alt=""
            className="absolute right-0 bottom-[-255px]"
          />
        </div>

        {/* =============================== */}

        <div className="px-[101px] mb-[50px]">
          <h2 className="text-[55px] font-semibold text-[#FFFFFF] mb-[17px]">
            Our Mission
          </h2>
          <p className="text-[18px] font-normal leading-[25px] w-[820px] mx-auto text-[#FFFFFFC7] ">
            Purus sit imperdiet egestas penatibus. Duis odio metus tristique
            orci rutrum ipsum mattis. Auctor vel commodo consectetur placerat
            semper vel. Nunc volutpat eget facilisis dui tellus. Elementum
            ornare non sollicitudin hendrerit nunc mi proin nibh. Adipiscing at
            mi ultrices et sagittis nibh libero. PhaPurus sit imperdiet egestas
            penatibus. Duis odio metus tristique orci rutrum ipsum mattis.
            Auctor vel commodo consectetur placerat semper vel. Nunc volutpat
            eget facilisis dui tellus. Elementum ornare non sollicitudin
            hendrerit nunc mi proin nibh. Adipiscing at mi ultrices et sagittis
            nibh libero. PhaPurus sit imperdiet egestas penatibus
          </p>
        </div>

        {/* ============================================== */}

        <div className="flex items-center p-[44px] ms-[101px] justify-between mb-[150px] money">
          <img src={binance} alt="" />
          <img src={quick} alt="" />
          <img src={trust} alt="" />
          <img src={paypal} alt="" />
        </div>

        {/* =============================================== */}

        <div className="px-[101px] grid grid-cols-2 gap-[120px] pb-[200px]">
          <div className="relative">
            <img src={purple} alt="" className="relative" />
            <img
              src={cardx}
              alt=""
              className="absolute left-[-30px] top-[50px] cardx "
            />
            <img
              src={phonex}
              alt=""
              className="absolute left-[90px] top-[20px] phonex"
            />
            <img
              src={guyy}
              alt=""
              className="absolute left-[235px] bottom-[100px] guyy"
            />
          </div>

          <div className="text-start mt-10">
            <h2 className="text-[55px] font-semibold leading-[60px] text-[#FFFFFF]">
              Committed to Give You the Best Service
            </h2>
            <p className="font-normal text-[18px] leading-[25px] text-[#FFFFFFC7] mb-[40px] mt-4">
              Purus sit imperdiet egestas penatibus. Duis odio metus tristique
              orci rutrum ipsum mattis. Auctor vel commodo consectetur placerat
              semper vel. Nunc volutpat eget facilisis dui tellus. Elementum
              ornare non sollicitudin hendrerit nunc mi proin nibh. Adipiscing
              at mi ultrices et sagittis nibh libero. Pha
            </p>

            <div className="grid grid-cols-2 gap-10 stat-box serviceCount">
              <div>
                <div className="flex items-start gap-1">
                  <h2 className="text-[60px] text-[#FFFFFF] font-semibold">
                    {counts[0]}
                  </h2>
                  <p className="text-[40px] text-[#7D72FF] font-semibold">+</p>
                </div>
                <p className="text-[18px] font-normal text-[#FFFFFFC7]">
                  Active user
                </p>
              </div>

              <div>
                <div className="flex items-start gap-1">
                  <h2 className="text-[60px] text-[#FFFFFF] font-semibold">
                    {counts[1]}{" "}
                  </h2>
                  <p className="text-[40px] text-[#7D72FF] font-semibold">+</p>
                </div>
                <p className="text-[18px] font-normal text-[#FFFFFFC7]">
                  App Download
                </p>
              </div>

              <div>
                <div className="flex items-start gap-1">
                  <h2 className="text-[60px] text-[#FFFFFF] font-semibold">
                    {counts[2]}
                  </h2>
                  <p className="text-[40px] text-[#7D72FF] font-semibold">%</p>
                </div>
                <p className="text-[18px] font-normal text-[#FFFFFFC7]">
                  Satisfied Users
                </p>
              </div>

              <div>
                <div className="flex items-start gap-1">
                  <h2 className="text-[60px] text-[#FFFFFF] font-semibold">
                    {counts[3]}
                  </h2>
                  <p className="text-[40px] text-[#7D72FF] font-semibold">+</p>
                </div>
                <p className="text-[18px] font-normal text-[#FFFFFFC7]">
                  Partner Joined
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ================================================= */}

        <div className="grid grid-cols-2 px-[101px] mb-[191px] ">
          <div className="text-start">
            <h2 className="text-[55px] leading-[60px] text-[#FFFFFF] font-semibold">
              {" "}
              <span className="text-[#7D72FF]">Fastest</span>, Easiest and Most
              Reliable Payment Platform
            </h2>
            <p className="text-[18px] leading-[25px] text-[#FFFFFFC7] font-normal pe-[100px] mt-[35px] mb-[20px]">
              Scelerisque urna sed turpis fermentum porttitor metus. Eget
              aliquam vivamus risus odio scelerisque urna diam rhoncus
              phasellus. Felis blandit in quis tellus ultrices enim ut
              porttitor. Sed consectetur tellus velit luctus. E
            </p>

            <p className="text-[18px] leading-[25px] text-[#FFFFFFC7] font-normal pe-[100px]">
              Scelerisque urna sed turpis fermentum porttitor metus. Eget
              aliquam vivamus risus odio scelerisque urna diam rhoncus
              phasellus. Felis blandit in{" "}
            </p>
          </div>

          {/* ======== */}
          <div className="relative ml-10 ">
            <img src={ladies} alt="" className="relative" />
            <img
              src={app}
              alt=""
              className="absolute bottom-[-12px] left-[85px] app"
            />
            <img
              src={pay}
              alt=""
              className="absolute right-[-20px] top-[-30px] pay"
            />
            <img
              src={visa}
              alt=""
              className="absolute right-[-25px] bottom-[170px] visa"
            />
            <img
              src={mastercard}
              alt=""
              className="absolute right-[5px] bottom-[35px] mastercard"
            />
          </div>
        </div>

        {/* ========================= */}

        <div className="relative z-2 mb-[181px] flex flex-col justify-start ">
          <div>
            <h2 className="text-[55px] font-semibold text-[#FFFFFF] mb-[20px]">
              Our Team
            </h2>
            <p className="text-[18px] font-normal leading-[25px] text-[#FFFFFFC7] w-[678px] mb-[70px] mx-auto">
              Scelerisque urna sed turpis fermentum porttitor metus. Eget
              aliquam vivamus risus odio scelerisque urna diam rhoncus
              phasellus. Felis blandit in quis tellus ultrices enim ut
              porttitor. Sed consectetur tellus velit luctus. E
            </p>
          </div>

          {/* ============ */}
          <div className="grid grid-cols-3 px-[98px] items-center gap-[48px] relative z-4 about">
            {/* ====== */}
            <div className="bg-[linear-gradient(222.23deg,_#292551_23.79%,_#1D1C1F_67.85%)] py-[35px] flex flex-col items-center">
              <img src={photo1} alt="" />
              <h4 className="text-[24px] font-normal text-[#7D72FF] mt-[27px]">
                Tyronne Michael
              </h4>
              <p className="text-[18px] text-[#FFFFFFC7] font-normal my-[21px]">
                CEO/Founder
              </p>

              <div className="flex items-center gap-4 ">
                <img src={twitter} alt="" />
                <img src={facebook} alt="" />
                <img src={linked} alt="" />
                <img src={insta} alt="" />
              </div>
            </div>

            <div className="bg-[linear-gradient(222.23deg,_#292551_23.79%,_#1D1C1F_67.85%)] py-[35px] flex flex-col items-center">
              <img src={photo2} alt="" />
              <h4 className="text-[24px] font-normal text-[#7D72FF] mt-[27px]">
                TAkpeki Tega
              </h4>
              <p className="text-[18px] text-[#FFFFFFC7] font-normal my-[21px]">
                Operation Manager
              </p>

              <div className="flex items-center gap-4">
                <img src={twitter} alt="" />
                <img src={facebook} alt="" />
                <img src={linked} alt="" />
                <img src={insta} alt="" />
              </div>
            </div>

            <div className="bg-[linear-gradient(222.23deg,_#292551_23.79%,_#1D1C1F_67.85%)] py-[35px] flex flex-col items-center">
              <img src={photo3} alt="" />
              <h4 className="text-[24px] font-normal text-[#7D72FF] mt-[27px]">
                Aishat Chinedu
              </h4>
              <p className="text-[18px] text-[#FFFFFFC7] font-normal my-[21px]">
                Sales and Marketing
              </p>

              <div className="flex items-center gap-4">
                <img src={twitter} alt="" />
                <img src={facebook} alt="" />
                <img src={linked} alt="" />
                <img src={insta} alt="" />
              </div>
            </div>

            <div className="bg-[linear-gradient(222.23deg,_#292551_23.79%,_#1D1C1F_67.85%)] py-[35px] flex flex-col items-center">
              <img src={photo4} alt="" />
              <h4 className="text-[24px] font-normal text-[#7D72FF] mt-[27px]">
                Aishat Chinedu{" "}
              </h4>
              <p className="text-[18px] text-[#FFFFFFC7] font-normal my-[21px]">
                Lead Blockchain Developer
              </p>

              <div className="flex items-center gap-4">
                <img src={twitter} alt="" />
                <img src={facebook} alt="" />
                <img src={linked} alt="" />
                <img src={insta} alt="" />
              </div>
            </div>

            <div className="bg-[linear-gradient(222.23deg,_#292551_23.79%,_#1D1C1F_67.85%)] py-[35px] flex flex-col items-center">
              <img src={photo5} alt="" />
              <h4 className="text-[24px] font-normal text-[#7D72FF] mt-[27px]">
                Babatunde Victor{" "}
              </h4>
              <p className="text-[18px] text-[#FFFFFFC7] font-normal my-[21px]">
                IT Support Executive
              </p>

              <div className="flex items-center gap-5">
                <img src={twitter} alt="" />
                <img src={facebook} alt="" />
                <img src={linked} alt="" />
                <img src={insta} alt="" />
              </div>
            </div>
          </div>

          <img
            src={circular}
            alt=""
            className="absolute right-0 z-0 bottom-[60px]"
          />
        </div>

        {/* ================================ */}

        <div className="flex gap-[180px] ms-[150px] items-center mb-[181px] numbers">
          <div className="flex flex-col items-center">
            <div className="flex items-start gap-1">
              <h2 className="text-[60px] text-[#FFFFFF] font-semibold">90</h2>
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

        {/* ================================================= */}

        <NewLetter />

        {/* ============================= */}
        <Footer />
      </div>
    </div>
  );
};

export default AboutUs2;
