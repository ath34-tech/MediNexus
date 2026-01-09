import api from "./axios";

/* ================= PATIENTS ================= */

// Fetch all patients for logged-in doctor
export const fetchMyPatients = async () => {
  const res = await api.get("/api/doctor/my-patients");
  return res.data;
};

// Add patient (doctor creates patient profile)
export const addPatient = async (data) => {
  const res = await api.post("/api/patient-profile", data);
  return res.data;
};

/* ================= CASES ================= */

// Add case / report for a patient
export const addPatientReport = async (patientId, data) => {
  const res = await api.post(
    `/api/doctor/patient/${patientId}/report`,
    data
  );
  return res.data;
};
