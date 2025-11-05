import { FaApple } from "react-icons/fa";
import { CiSearch } from "react-icons/ci";
import { IoBagHandleOutline } from "react-icons/io5";

const Header = () => {
  return (
    <div className="col-start-1 col-end-5 row-start-1 row-end-2 flex items-center justify-between pt-[30px] pb-[30px]">
      <FaApple
        size={60}
        color="white"
        className="col-start-1 col-end-2 row-start-1 row-end-2"
      />
      <div className="nav-links">
        <a href="" className="ml-14 text-base text-white no-underline">
          Mac
        </a>
        <a href="" className="ml-14 text-base text-white no-underline">
          iPhone
        </a>
        <a href="" className="ml-14 text-base text-white no-underline">
          iPad
        </a>
        <a
          href=""
          className="ml-14 rounded-[30px] bg-white px-[30px] py-[5px] text-base text-[#b6ccda] no-underline"
        >
          iWatch
        </a>
        <a href="" className="ml-14 text-base text-white no-underline">
          Support{" "}
        </a>
      </div>
      <div className="flex items-center gap-2">
        <CiSearch size={25} color="white" />
        <p>|</p>
        <IoBagHandleOutline size={25} color="white" />
      </div>
    </div>
  );
};

export default Header;
