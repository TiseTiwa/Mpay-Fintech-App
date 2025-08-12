import React from "react";
import { Link } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import Spinners from "../utils/Spinners";
import { useForm } from "react-hook-form";

const Register = () => {
  const { handleUserRegistration, authenticating } = useAuth();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const btnText = authenticating ? <Spinners /> : "Create an account";

  const onRegistrationSubmit = (data) => {
    handleUserRegistration(data);
  };

  return (
    <div className="mt-[50px]">
      <form
        action=""
        className="bg-[#27244C] mx-auto w-full max-w-[600px] p-[32px] rounded-2xl text-start"
        onSubmit={handleSubmit(onRegistrationSubmit)}
      >
        <h1 className="text-[55px] font-bold text-[#FFFFFF]">Sign Up</h1>
        <div className="mt-[40px] flex flex-col gap-[24px] ">
          <div>
            <input
              type="email"
              placeholder="Email Address"
              className={`relative w-full pt-1 px-4 pb-5 bg-[#27244c] border-b-3 
               border-b-[#5a698f] cursor-pointer outline-none text-[#FFFFFF] text-[16px]
                font-semibold focus:border-b-[#FFFFFF] caret-[#5f57a1]
                placeholder:text-[#SF57A1] placeholder:text-[16px] placeholder:font-semibold ${
                  errors.email ? "border-b-red-700" : ""
                }`}
              {...register("email", { required: true })}
            />
          </div>

          <div>
            <input
              type="password"
              placeholder="Password"
              className={`relative w-full pt-1 px-4 pb-5 bg-[#27244c] border-b-3 
               border-b-[#5a698f] cursor-pointer outline-none text-[#FFFFFF] text-[16px]
                font-semibold focus:border-b-[#FFFFFF] caret-[#5f57a1]
                placeholder:text-[#SF57A1] placeholder:text-[16px] placeholder:font-semibold ${
                  errors.password ? "border-b-red-700" : ""
                }`}
              {...register("password", { required: true })}
            />
          </div>

          <div>
            <input
              type="password"
              placeholder="Repeat Password"
              className={`relative w-full pt-1 px-4 pb-5 bg-[#27244c] border-b-3 
               border-b-[#5a698f] cursor-pointer outline-none text-[#FFFFFF] text-[16px]
                font-semibold focus:border-b-[#FFFFFF] caret-[#5f57a1]
                placeholder:text-[#SF57A1] placeholder:text-[16px] placeholder:font-semibold ${
                  errors.repeatPassword ? "border-b-red-700" : ""
                }`}
              {...register("repeatPassword", { required: true })}
            />
          </div>

          <button
            className="bg-[#5f57a1] text-[#FFFFFF] font-bold text-[15px]
           py-[15px] rounded-[6px] hover:bg-[#ffffff] hover:text-[#10141e]"
          >
            {btnText}{" "}
          </button>
        </div>

        <div className="mt-[24px] flex justify-center gap-2">
          <p className="text-[14px] font-normal text-[#ffffff] ">
            Already have an accaount?
          </p>
          <Link
            to="/signin"
            className="text-[#5f57a1] text-[14px] font-bold cursor-pointer"
          >
            Login
          </Link>
        </div>
      </form>
    </div>
  );
};

export default Register;
