import "../../src/app/globals.css";
import React from "react";

const logo = "/logo(lit).svg";

const Tarslogo = () => {
  return (
    <div className="flex flex-col gap-7 items-center py-[3rem]">
      <div>
        <img src={logo} className="p-[min(3vw,3rem)]" alt="TARS Logo" />
      </div>
      <div className="shimmer block text-center font-[Maztech] text-[3.5rem] sm:text-[5rem] md:text-[5rem] leading-none">
        <span className="block">T</span>
        <span className="block">A</span>
        <span className="block">R</span>
        <span className="block">S</span>
      </div>
    </div>
  );
};

export default Tarslogo;
