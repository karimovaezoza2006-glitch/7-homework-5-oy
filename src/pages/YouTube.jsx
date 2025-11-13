import React, { useEffect, useState } from "react";

const YouTube = () => {
  const [videos, setVideos] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/albums?_limit=9")
      .then((res) => res.json())
      .then((data) =>
        setVideos(
          data.map((item) => ({
            ...item,
            thumbnail: `https://picsum.photos/seed/video${item.id}/400/250`,
            channelImage: `https://i.pravatar.cc/100?img=${item.id}`,
          }))
        )
      );
  }, []);

  return (
    <div>
      <h2 className="text-2xl font-bold mb-5">▶ YouTube Videos</h2>
      <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-6">
        {videos.map((video) => (
          <div
            key={video.id}
            className="bg-[#1f1f1f] rounded-2xl overflow-hidden shadow-lg hover:scale-[1.02] transition-all"
          >
            <img
              src={video.thumbnail}
              alt={video.title}
              className="w-full h-44 object-cover"
            />
            <div className="flex items-center gap-3 p-3">
              <img
                src={video.channelImage}
                alt=""
                className="w-9 h-9 rounded-full"
              />
              <div>
                <h3 className="text-gray-100 font-semibold">
                  {video.title.slice(0, 25)}
                </h3>
                <p className="text-gray-400 text-sm">Mock Channel</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default YouTube;
