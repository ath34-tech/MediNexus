import api from "./axios";

export const storeAiImagingResult = async (data) => {
  const res = await api.post("/api/ai/imaging", data);
  return res.data;
};
