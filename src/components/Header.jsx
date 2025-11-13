import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

import menuIcon from "../assets/img/menu.svg";
import youtubeLogo from "../assets/img/youtube.svg";
import searchIcon from "../assets/img/search.svg";
import micIcon1 from "../assets/img/music.svg";
import micIcon from "../assets/img/mic.svg";
import gridIcon from "../assets/img/grid.svg";
import bellIcon from "../assets/img/bell.svg";
import userIcon from "../assets/img/user.svg";

const Header = () => {
  useEffect(() => {
    AOS.init({ duration: 800 });
  }, []);

  return (
    <nav
      data-aos="fade-down"
      className="bg-[#202020] text-white fixed z-50 w-full  h-14 flex items-center"
    >
  
      <div className="container max-w-[1500px] mx-auto px-4 flex items-center justify-between w-full">

   
        <div className="flex items-center space-x-3">
          <img src={menuIcon} alt="menu" className="w-6 h-6 cursor-pointer" />
          <img src={youtubeLogo} alt="YouTube" className="" />
        </div>

      
        <div className="hidden md:flex items-center max-w-lg w-full mx-4">
          <input
            type="text"
            placeholder="Search"
            className="flex bg-[#121212] border border-[#303030] text-white text-sm px-[100px] py-2 rounded-l-full focus:outline-none"
          />
          <button className="bg-[#303030] px-4 py-1.5 rounded-r-full border border-[#303030] hover:bg-[#3d3d3d]">
            <img src={searchIcon} alt="search" className="w-5 h-5" />
          </button>
          <button className="ml-3 bg-black rounded-full p-2 hover:bg-[#303030]">
            <img src={micIcon1} alt="mic" className="" />
          </button>
        </div>

        {/* === Right Section === */}
        <div className="flex items-center space-x-5">
          <button className="md:hidden bg-black rounded-full p-2 hover:bg-[#303030]">
            <img src={searchIcon} alt="search" className="" />
          </button>

          <img src={micIcon} alt="mic" className=" cursor-pointer" />
          <img src={gridIcon} alt="apps" className="cursor-pointer" />
          <img src={bellIcon} alt="bell" className="cursor-pointer" />
          <img
            src={userIcon}
            alt="profile"
            className=" rounded-full cursor-pointer"
          />
        </div>
      </div>
    </nav>
  );
};

export default Header;
