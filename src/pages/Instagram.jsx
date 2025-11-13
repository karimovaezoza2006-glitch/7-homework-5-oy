import React, { useEffect, useState } from "react";

const Instagram = () => {
  const [photos, setPhotos] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/photos?_limit=12")
      .then((res) => res.json())
      .then((data) =>
        setPhotos(
          data.map((item) => ({
            ...item,
            image: `https://picsum.photos/seed/insta${item.id}/400/400`,
          }))
        )
      );
  }, []);

  return (
    <div>
      <h2 className="text-2xl font-bold mb-5">📸 Instagram Gallery</h2>
      <div className="grid md:grid-cols-4 sm:grid-cols-3 grid-cols-2 gap-4">
        {photos.map((photo) => (
          <div
            key={photo.id}
            className="rounded-xl overflow-hidden hover:scale-105 transition-all"
          >
            <img
              src={photo.image}
              alt={photo.title}
              className="w-full h-48 object-cover"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Instagram;
