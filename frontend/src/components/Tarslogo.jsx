import "../../src/app/globals.css";
import React from 'react';

const logo = '/logo(lit).svg';
const tars = '/TARS(lit).svg';

const Tarslogo = () => {
  return (
    <div className="flex flex-col gap-7 items-center py-[3rem]">
      <div>
        <img
          src={logo}
          className="p-[min(3vw,3rem)] shimmer"
          alt="TARS Logo"
        />
      </div>
      <div>
        <div className="shimmer flex flex-col items-center font-[Maztech] text-[3.5rem] sm:text-[5rem] md:text-[5rem] leading-none">
          <span>T</span>
          <span>A</span>
          <span>R</span>
          <span>S</span>
        </div>
      </div>
    </div>
  );
};

export default Tarslogo;