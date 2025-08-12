import React from "react";
import error from "../assets/404.jpg";
import { Link } from "react-router-dom";

const Error = () => {
  return (
    <div className="mx-auto text-center h-screen pt-[40px] bg-[#151518]">
      <img src={error} alt="" className="mx-auto w-full max-w-[300px]" />
      <h2 className="text-[50px] font-bold text-white">
        Error 404- Page not found
      </h2>
      <p>Sorry, the request page could not be found</p>
      <Link
        to="/"
        className="bg-[#7d72ff] text-white font-bold text-[14px] px-6 py-3 rounded-[30px]"
      >
        Go Home
      </Link>
    </div>
  );
};

export default Error;
