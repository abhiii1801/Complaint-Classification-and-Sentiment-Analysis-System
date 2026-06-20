import axios from "axios";

const BASE_URL = "http://localhost:8000";

export const predictComplaint = async (text) => {
  const res = await axios.post(`${BASE_URL}/predict`, { text });
  return res.data;
};

export const fetchAnalytics = async () => {
  const res = await axios.get(`${BASE_URL}/analytics`);
  return res.data;
};
