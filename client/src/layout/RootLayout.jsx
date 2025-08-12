import React from "react";
import NavBar from "../Components/NavBar";
import { Outlet } from "react-router-dom";


const RootLayout = () => {
  return (
    <div className="bg-[linear-gradient(175.85deg,_#151519_3.38%,_#282543_9.45%)]">
      <NavBar />
      <Outlet />
     
    </div>
  );
};

export default RootLayout;


