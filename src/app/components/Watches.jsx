"use client";
import { useState } from "react";
import Image from "next/image";
// import Navy from "../../../public/navy.png";
// import Ocean from "../../../public/ocean.png";
// import Mint from "../../../public/mint.png";

const Watches = ({ selectedProductColor, handleProductColorClick }) => {
  return (
    <div className="col-start-2 col-end-3 row-start-2 row-end-4">
      <Image
        className="col-start-2 col-end-3 row-start-2 row-end-4 pb-10"
        src={selectedProductColor}
        alt="Picture of the author"
        width={500}
        height={500}
      />
      <div className="flex items-end justify-between gap-5 self-end pt-[30px] pb-[30px]">
        <div
          className="flex h-[70px] w-[150px] items-center justify-center rounded-[10px] bg-[#434558]"
          onClick={() => handleProductColorClick("/navy.png")}
          style={{ cursor: "pointer" }}
        >
          <Image
            className="mb-[30px] h-[100px] w-[100px] object-contain"
            src="/navy.png"
            alt="watch"
            width={100}
            height={100}
          />
        </div>
        <div
          className="flex h-[70px] w-[150px] items-center justify-center rounded-[10px] bg-[#6addcc]"
          onClick={() => handleProductColorClick("/mint.png")}
          style={{ cursor: "pointer" }}
        >
          <Image
            className="mb-[30px] h-[100px] w-[100px] object-contain"
            src="/mint.png"
            alt="watch"
            width={100}
            height={100}
          />
        </div>
        <div
          className="flex h-[70px] w-[150px] items-center justify-center rounded-[10px] bg-[#d6f1fd]"
          onClick={() => handleProductColorClick("/ocean.png")}
          style={{ cursor: "pointer" }}
        >
          <Image
            className="mb-[30px] h-[100px] w-[100px] object-contain"
            src="/ocean.png"
            alt="watch"
            width={100}
            height={100}
          />
        </div>
      </div>
    </div>
  );
};

export default Watches;
