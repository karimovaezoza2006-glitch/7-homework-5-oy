import React from "react";
import { NavLink } from "react-router-dom";

const socials = [
  { name: "All", path: "/" },
  { name: "Facebook", path: "/facebook" },
  { name: "Instagram", path: "/instagram" },
  { name: "Twitter", path: "/twitter" },
  { name: "YouTube", path: "/youtube" },
];

const Topbar = () => {
  return (
    <div className="flex items-center gap-3 overflow-x-auto bg-[#181818] text-gray-300 py-[50px] px-4 rounded-lg scrollbar-hide">
      {socials.map((s, i) => (
        <NavLink
          key={i}
          to={s.path}
          className={({ isActive }) =>
            `px-4 py-1 border rounded-full text-sm ${
              isActive
                ? "bg-white text-black"
                : "border-gray-600 hover:bg-[#2a2a2a]"
            }`
          }
        >
          {s.name}
        </NavLink>
      ))}
    </div>
  );
};

export default Topbar;
