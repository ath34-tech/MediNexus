import api from "./axios";

export const createPatientProfile = async (data) => {
  const res = await api.post("/api/patient-profile", data);
  return res.data;
};
