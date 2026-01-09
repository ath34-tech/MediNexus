import api from "./axios";

/* ================= DOCTOR ================= */

export const doctorLogin = async (data) => {
  const res = await api.post("/api/doctor/login", data);
  return res.data;
};

export const doctorSignup = async (data) => {
  const res = await api.post("/api/doctor/signup", data);
  return res.data;
};

/* ================= USER / PATIENT ================= */

export const userLogin = async (data) => {
  const res = await api.post("/api/user/login", data);
  return res.data;
};

export const userSignup = async (data) => {
  const res = await api.post("/api/user/signup", data);
  return res.data;
};
