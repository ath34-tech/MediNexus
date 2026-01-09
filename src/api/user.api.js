import api from "./axios";

// Fetch cases for logged-in user
export const fetchMyCases = async () => {
  const res = await api.get("/api/user/my-cases");
  return res.data;
};
