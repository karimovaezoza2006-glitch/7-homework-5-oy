// src/services/api.js
const BASE_URL = "https://jsonplaceholder.typicode.com";

export const getYouTubeData = async () => {
  const res = await fetch(`${BASE_URL}/photos?_limit=12`);
  return res.json();
};

export const getInstagramData = async () => {
  const res = await fetch(`${BASE_URL}/photos?_limit=16`);
  return res.json();
};

export const getFacebookData = async () => {
  const res = await fetch(`${BASE_URL}/posts?_limit=10`);
  return res.json();
};

export const getTwitterData = async () => {
  const res = await fetch(`${BASE_URL}/comments?_limit=10`);
  return res.json();
};
