import React from "react";
import { Link, Outlet } from "react-router-dom";
import logo from "../assets/LOGO.png";

const AuthLayout = () => {
  return (
    <div
      className="min-h-screen bg-[linear-gradient(234.43deg,_#27244C_29.15%,_#1D1B1E_63.75%)] flex flex-col justify-center py-[50px]
"
    >
      <Link to="/" className="cursor-pointer mx-auto">
        <img src={logo} alt="" />
      </Link>

      <Outlet />
    </div>
  );
};

export default AuthLayout;
