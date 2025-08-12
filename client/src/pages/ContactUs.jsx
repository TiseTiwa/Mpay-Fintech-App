import React, { useEffect, useState } from "react";
import spiral from "../assets/Spiral-6.png";
import { Link } from "react-router-dom";
import mpayLogo from "../assets/MPAY LOGO.png";
import office from "../assets/user friendly log.png";
import phone from "../assets/support log.png";
import mail from "../assets/Email Address.png";
import NavBar from "../Components/NavBar";
import spiralthree from "../assets/Spiral 3.png";
import last from "../assets/last-girls.png";
import lastc from "../assets/last-circle.png";
import wavy from "../assets/wavy.png";
import NewLetter from "../Components/NewLetter";
import Footer from "../Components/Footer";
import ScrollReveal from "scrollreveal";
import toast from "react-hot-toast";
import axiosInstance from "../utils/axiosConfig";

const ContactUs = () => {
  useEffect(() => {
    ScrollReveal().reveal(".form", {
      duration: 500,
      origin: "right",
      distance: "700px",
      delay: 500,
      easing: "ease-in-out",
      opacity: 0,
    });
  }, []);

  // =============================== New Form state & handlers ========================

  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleFillForm = (event) => {
    setForm((eachForm) => ({
      ...eachForm,
      [event.target.name]: event.target.value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const { name, email, subject, message } = form;

    if (!name || !email || !subject || !message) {
      return toast.error("Please fill out all fields");
    }

    try {
      await axiosInstance.post("/api/contact", form);
      toast.success("Submitted successfully");
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      toast.error(err.response?.data.message || "Submission failed");
    }
  };

  return (
    <div className="bg-[linear-gradient(183.98deg,_#151519_3.25%,_#1C1B2D_15.55%)] ">
      <NavBar />
      <div className="relative  mb-[50px] px-[101px]">
        <h1 className="text-[70px] text-[#FFFFFF] font-semibold mt-[118px]">
          CONTACT US
        </h1>
        <img
          src={spiral}
          alt=""
          className="absolute top-[-220px] left-[-5px]"
        />
      </div>
      <div className="bg-[#151518] [clip-path:polygon(0_1%,100%_17%,100%_100%,0_100%)] relative z-1 ">
        <div className="grid grid-cols-2 px-[98px] gap-[79px] relative  pt-[170px] ">
          <div className="text-start relative pb-[80px]">
            <h2 className="text-[55px] font-semibold leading-[60px] text-[#FFFFFF] w-[630px]">
              Get In Touch
            </h2>
            <p className="w-[576px] text-[18px] font-normal leading-[25px] text-[#FFFFFFC7] mt-[20px] mb-[50px]">
              Augue nulla turpis consectetur pharetra fames. Fermentum rhoncus
              lectus condimentum augue. Faucibus a ac urna tellus purus. Ornare
              tellus vitae elit est tellus porta malesuada ut arcu.
            </p>

            <div className="flex flex-col mt-[52px] justify-start items-start gap-[38px]">
              <div className="flex items-center justify-start gap-[37px]">
                <img src={office} alt="" />
                <div className="text-start">
                  <h4 className="text-[#7D72FF] text-[22px] font-semibold leading-[25px] ">
                    Office Address
                  </h4>
                  <p className="text-[#FFFFFFC7] text-[18px] font-normal leading-[25px] w-[354px] ">
                    Augue nulla turpis consectetur pharetra fames. Fermentum
                    rhoncus lectus{" "}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-start gap-[37px]">
                <img src={phone} alt="" />
                <div className="flex flex-col items-center justify-start text-start">
                  <h4 className="text-[#7D72FF] text-[22px] font-semibold leading-[25px] w-[354px]">
                    Phone Number
                  </h4>
                  <p className="text-[#FFFFFFC7] text-[18px] font-normal leading-[25px] w-[354px] ">
                    +234 567 9805 606
                  </p>
                  <p className="text-[#FFFFFFC7] text-[18px] font-normal leading-[25px] w-[354px] ">
                    +1 54 567805 606
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-start gap-[37px]">
                <div className="w-[94px] h-[94px] rounded-full bg-[#7D72FF] flex items-center justify-center">
                  <img src={mail} alt="" />
                </div>
                <div className="text-start">
                  <h4 className="text-[#7D72FF] text-[22px] font-semibold leading-[25px] ">
                    Email Address
                  </h4>
                  <p className="text-[#FFFFFFC7] text-[18px] font-normal leading-[25px] w-[354px] ">
                    Support@mpay.com
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/*  */}
      </div>
      <div
        className="text-[#FFFFFF] bg-[linear-gradient(234.43deg,_#27244C_29.15%,_#1D1B1E_63.75%)] rounded-[15px] 
        w-[588px] ps-[60px] pt-[62px] pb-[31px] flex flex-col items-start absolute top-[570px] right-15 z-2 form"
      >
        <h3 className="text-[30px] font-semibold mb-8">Your Details</h3>
        <form
          onSubmit={handleSubmit}
          action="Submit"
          className="flex flex-col gap-[50px] items-start ps-[14px]"
        >
          <div className="flex flex-col w-[468px] items-start justify-start gap-[10px] border-b-3 border-[#5F57A1]">
            <label htmlFor="" className="text-[22px] font-semibold">
              Name <span className="text-[#7D72FF]">*</span>
            </label>
            <input
              name="name"
              value={form.name}
              onChange={handleFillForm}
              type="text"
              id=""
              placeholder="Your Name"
              className="w-full placeholder:text-[18px] mb-4 outline-none"
            />
          </div>

          <div className="flex flex-col w-[468px] items-start justify-start gap-[10px] border-b-3 border-[#5F57A1]">
            <label htmlFor="" className="text-[22px] font-semibold">
              Email Address <span className="text-[#7D72FF]">*</span>
            </label>
            <input
              name="email"
              value={form.email}
              onChange={handleFillForm}
              type="email"
              id=""
              placeholder="Your Email"
              className="w-full placeholder:text-[18px] mb-4 outline-none"
            />
          </div>

          <div className="flex flex-col w-[468px] items-start justify-start gap-[10px] border-b-3 border-[#5F57A1]">
            <label htmlFor="" className="text-[22px] font-semibold">
              Subject <span className="text-[#7D72FF]">*</span>
            </label>
            <input
              name="subject"
              value={form.subject}
              onChange={handleFillForm}
              type="text"
              id=""
              placeholder="Subject Message"
              className="w-full placeholder:text-[18px] mb-4 outline-none"
            />
          </div>

          <div className="flex flex-col w-[468px] items-start justify-start gap-[10px] border-b-3 border-[#5F57A1] ">
            <label htmlFor="" className="text-[22px] font-semibold">
              Comment/Questions <span className="text-[#7D72FF] ">*</span>
            </label>
            <textarea
              name="message"
              value={form.message}
              onChange={handleFillForm}
              id=""
              placeholder="Your Message..."
              rows="6"
              className="w-full placeholder:text-[18px] mb-4 outline-none"
            ></textarea>
          </div>

          <button 
          type="submit"
          className="w-[151px] bg-[#7D72FF] px-[40px] py-[10px] text-[20px] font-normal rounded-[27px] cursor-pointer">
            SUBMIT
          </button>
        </form>
      </div>

      <img src={lastc} alt="" className="absolute  right-0  top-[750px] z-4" />

      {/* ======================== */}
      <div className="grid grid-cols-2 ms-[101px]  items-end mb-[250px]">
        <div className="relative">
          <img src={last} alt="" className="relative mt-5" />
          <img
            src={wavy}
            alt=""
            className="absolute left-[-119px] top-[10px]"
          />
        </div>

        <div className="text-start flex flex-col ">
          <h2 className="text-[55px] text-[#FFFFFF] font-semibold">
            24/7 Availability
          </h2>
          <p className="text-[18px] font-normal text-[#FFFFFFC7] leading-[25px] w-[576px] mt-[30px]">
            Scelerisque urna sed turpis fermentum porttitor metus. Eget aliquam
            vivamus risus odio scelerisque urna diam rhoncus phasellus. Felis
            blandit in quis tellus ultrices enim ut porttitor. Sed consectetur
            tellus velit luctus. Eu odio at faucibus massa ac in lectus cras
            blandit. Bibendum sapien non quis rhoncus.
          </p>
        </div>
      </div>
      {/* =================================================== */}
      <div className="relative">
        <div className="absolute top-[-180px] z-1 left-0 right-0 ">
          <NewLetter />
        </div>

        <div className="relative pt-[200px] bg-[#151518]">
          {" "}
          <Footer />
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
