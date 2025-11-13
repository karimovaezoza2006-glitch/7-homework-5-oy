import React, { useEffect, useState } from "react";

const Facebook = () => {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts?_limit=8")
      .then((res) => res.json())
      .then((data) =>
        setPosts(
          data.map((item) => ({
            ...item,
            image: `https://picsum.photos/seed/fb${item.id}/400/250`,
            avatar: `https://i.pravatar.cc/100?img=${item.id}`,
          }))
        )
      );
  }, []);

  return (
    <div>
      <h2 className="text-2xl font-bold mb-5">📘 Facebook Feed</h2>
      <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-6">
        {posts.map((post) => (
          <div
            key={post.id}
            className="bg-[#1f1f1f] rounded-2xl overflow-hidden shadow-lg hover:scale-[1.02] transition-all"
          >
            <div className="flex items-center gap-3 p-3">
              <img
                src={post.avatar}
                alt="user"
                className="w-10 h-10 rounded-full object-cover"
              />
              <h4 className="font-semibold text-gray-200">{post.title.slice(0, 20)}...</h4>
            </div>
            <img src={post.image} alt="" className="w-full h-44 object-cover" />
            <div className="p-4 text-gray-300 text-sm">{post.body}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Facebook;
