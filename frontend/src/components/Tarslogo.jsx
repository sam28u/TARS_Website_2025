import "../../src/app/globals.css";
import React from "react";

const logo = "/logo(lit).svg";

const Tarslogo = () => {
  return (
    <div className="flex gap-7 flex-col items-center pb-[3rem] ">
      <div>
        <img src={logo} className=" p-min(3vw , 3rem)" alt="TARS Logo" />
      </div>
      <div className="flex flex-col gap-[1rem] md:gap-[2.5rem] items-center font-[Maztech] text-[3.5rem] sm:text-[5rem] md:text-[5rem] leading-none">
        <span className="shimmer inline-block">T</span>
        <span className="shimmer inline-block">A</span>
        <span className="shimmer inline-block">R</span>
        <span className="shimmer inline-block">S</span>
      </div>
    </div>
  );
};

export default Tarslogo;



