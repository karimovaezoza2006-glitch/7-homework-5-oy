import React from "react";
import homeIcon from "../assets/img/home.svg";
import exploreIcon from "../assets/img/explore.svg";
import subscriptionsIcon from "../assets/img/subscriptions.svg";
import libraryIcon from "../assets/img/library.svg";
import historyIcon from "../assets/img/history.svg";
import yourVideosIcon from "../assets/img/yourVideos.svg";
import watchLaterIcon from "../assets/img/watchlater.svg";
import likedVideosIcon from "../assets/img/likedvideos.svg";
import showMoreIcon from "../assets/img/showmore.svg";
import youtubePremiumIcon from "../assets/img/youtubepremium.svg";
import gamingIcon from "../assets/img/gaming.svg";
import liveIcon from "../assets/img/live.svg";
import sportsIcon from "../assets/img/sports.svg";

const Sidebar = () => {

  const mainSections = [
    { name: "Home", icon: homeIcon },
    { name: "Explore", icon: exploreIcon },
    { name: "Subscriptions", icon: subscriptionsIcon },
    { name: "Library", icon: libraryIcon },
    { name: "History", icon: historyIcon },
    { name: "Your Videos", icon: yourVideosIcon },
    { name: "Watch Later", icon: watchLaterIcon },
    { name: "Liked Videos", icon: likedVideosIcon },
    { name: "Show More", icon: showMoreIcon },
  ];

  // Subscriptions (obunachilar)
  const subscriptions = [
    "James Gouse",
    "Alan Cooper",
    "Marcus Levin",
    "Alexis Sears",
    "Jesica Lambert",
    "Anna White",
    "Skylar Dias",
  ];


  const moreYoutube = [
    { name: "Youtube Premium", icon: youtubePremiumIcon },
    { name: "Gaming", icon: gamingIcon },
    { name: "Live", icon: liveIcon },
    { name: "Sports", icon: sportsIcon },
  ];

  return (
    <aside className=" top-14 left-0 h-[calc(100vh-3.5rem)] w-1/4 bg-[#121212] text-gray-300 overflow-y-auto px-4 py-3 hidden md:block">
      {/* Asosiy bo'limlar */}
      <div className="mb-6">
        {mainSections.map((section, idx) => (
          <div
            key={idx}
            className="flex items-center gap-4 px-2 py-2 rounded hover:bg-[#2a2a2a] cursor-pointer"
          >
            <img src={section.icon} alt={section.name} className="w-5 h-5" />
            <span className="text-sm">{section.name}</span>
          </div>
        ))}
      </div>

      {/* Subscriptions */}
      <div className="mb-6 border-t border-[#303030] pt-4">
        <h3 className="uppercase text-xs text-gray-500 mb-3">Subscriptions</h3>
        {subscriptions.map((name, idx) => (
          <div
            key={idx}
            className="flex items-center gap-3 px-2 py-2 rounded hover:bg-[#2a2a2a] cursor-pointer"
          >
            <img
              src={`https://i.pravatar.cc/150?img=${idx + 1}`}
              alt={name}
              className="w-7 h-7 rounded-full object-cover"
            />
            <span className="text-sm">{name}</span>
          </div>
        ))}
      </div>

      {/* More from Youtube */}
      <div className="border-t border-[#303030] pt-4">
        <h3 className="uppercase text-xs text-gray-500 mb-3">More from YouTube</h3>
        {moreYoutube.map((item, idx) => (
          <div
            key={idx}
            className="flex items-center gap-4 px-2 py-2 rounded hover:bg-[#2a2a2a] cursor-pointer"
          >
            <img src={item.icon} alt={item.name} className="w-5 h-5" />
            <span className="text-sm">{item.name}</span>
          </div>
        ))}
      </div>
    </aside>
  );
};

export default Sidebar;
