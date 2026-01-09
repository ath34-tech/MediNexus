import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { fetchMyPatients } from "../api/doctor.api";
import "./dashboard.css";

export default function Dashboard() {
  const navigate = useNavigate();

  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMyPatients()
      .then((data) => {
        setPatients(data);
        console.log("Fetched patients:", data);
      })
      .catch((err) => {
        console.error("Failed to fetch patients", err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <div className="dashboard-page">
      {/* Header */}
      <div className="dashboard-header">
        <div>
          <h2>Patients & Cases</h2>
          <p>Manage patient cases and view AI-generated summaries.</p>
        </div>

        <button onClick={() => navigate("/doctor/add-patient")}>
          + Add Patient
        </button>
      </div>

      {/* Filters (UI only for now) */}
      <div className="dashboard-filters">
        <input placeholder="Search patient name" />

        <select>
          <option>Status</option>
          <option>Processing</option>
          <option>Completed</option>
        </select>

        <select>
          <option>Gender</option>
          <option>Male</option>
          <option>Female</option>
          <option>Other</option>
        </select>
      </div>

      {/* Table */}
      <div className="dashboard-table">
        {loading ? (
          <p style={{ padding: 16 }}>Loading patients...</p>
        ) : patients.length === 0 ? (
          <p style={{ padding: 16 }}>No patients found.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Patient</th>
                <th>Age</th>
                <th>Gender</th>
                <th>Email</th>
              </tr>
            </thead>

            <tbody>
              {patients.map((p) => (
                <tr
                  key={p._id}
                  onClick={() =>
                    navigate(`/doctor/patient/${p._id}`)
                  }
                >
                  <td>{p.name}</td>
                  <td>{p.age}</td>
                  <td>{p.gender}</td>
                  <td>{p.user?.email || "-"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
