import React from "react";

const History = () => {
  return (
    <div>
      <h2 className="font-semibold text-xl mb-4">History</h2>
      <ul className="text-gray-300 space-y-2">
        {[...Array(5)].map((_, i) => (
          <li key={i}>Ko‘rilgan video {i + 1}</li>
        ))}
      </ul>
    </div>
  );
};

export default History;
