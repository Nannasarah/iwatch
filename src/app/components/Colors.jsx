"use client";
import { useState } from "react";
import { TbLineDotted } from "react-icons/tb";
// import Navy from "../../../public/navy.png";
// import Ocean from "../../../public/ocean.png";
// import Mint from "../../../public/mint.png";

const Colors = ({ selectedProductColor, handleProductColorClick }) => {
  return (
    <div className="col-start-3 col-end-4 row-start-2 row-end-3 flex flex-col items-center justify-center">
      <div
        className={`h-5 w-5 rounded-full border-2 border-white bg-[#434558] ${selectedProductColor === "/navy.png" ? "scale-110 border-[3px] border-white" : ""}`}
        onClick={() => handleProductColorClick("/navy.png")}
      ></div>
      <TbLineDotted
        color="white"
        size={20}
        style={{ transform: "rotate(90deg)" }}
      />
      <div
        className={`h-5 w-5 rounded-full border-2 border-white bg-[#6addcc] ${selectedProductColor === "/mint.png" ? "scale-110 border-[3px] border-white" : ""}`}
        onClick={() => handleProductColorClick("/mint.png")}
      ></div>
      <TbLineDotted
        color="white"
        size={20}
        style={{ transform: "rotate(90deg)" }}
      />
      <div
        className={`h-5 w-5 rounded-full border-2 border-white bg-[#d6f1fd] ${selectedProductColor === "/ocean.png" ? "scale-110 border-[3px] border-white" : ""}`}
        onClick={() => handleProductColorClick("/ocean.png")}
      ></div>
    </div>
  );
};

export default Colors;
