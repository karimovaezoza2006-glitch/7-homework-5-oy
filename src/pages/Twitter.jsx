import React, { useEffect, useState } from "react";

const Twitter = () => {
  const [tweets, setTweets] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/comments?_limit=8")
      .then((res) => res.json())
      .then((data) =>
        setTweets(
          data.map((item) => ({
            ...item,
            avatar: `https://i.pravatar.cc/100?img=${item.id}`,
            image: `https://picsum.photos/seed/tw${item.id}/500/250`,
          }))
        )
      );
  }, []);

  return (
    <div>
      <h2 className="text-2xl font-bold mb-5">🐦 Twitter Feed</h2>
      <div className="flex flex-col gap-5">
        {tweets.map((t) => (
          <div
            key={t.id}
            className="bg-[#1f1f1f] rounded-2xl overflow-hidden shadow-lg p-4 flex flex-col gap-3"
          >
            <div className="flex items-center gap-3">
              <img
                src={t.avatar}
                alt="avatar"
                className="w-10 h-10 rounded-full"
              />
              <div>
                <h4 className="font-semibold text-gray-100">{t.email}</h4>
                <p className="text-gray-400 text-sm">@user{t.id}</p>
              </div>
            </div>
            <p className="text-gray-300 text-sm">{t.body}</p>
            <img
              src={t.image}
              alt=""
              className="w-full h-56 object-cover rounded-lg"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Twitter;
