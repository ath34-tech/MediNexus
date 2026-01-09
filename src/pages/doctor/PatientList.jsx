import { useNavigate } from "react-router-dom";
import "./patientList.css";

export default function PatientList() {
  const navigate = useNavigate();

  // Static data for now
  const patients = [
    {
      id: "P-001",
      name: "John Doe",
      age: 58,
      gender: "Male",
      diagnosis: "Lung Cancer",
      lastVisit: "2 days ago",
    },
    {
      id: "P-002",
      name: "Anita Sharma",
      age: 46,
      gender: "Female",
      diagnosis: "Breast Cancer",
      lastVisit: "1 week ago",
    },
    {
      id: "P-003",
      name: "Robert Lee",
      age: 63,
      gender: "Male",
      diagnosis: "Colon Cancer",
      lastVisit: "3 days ago",
    },
  ];

  return (
    <div className="patient-page">
      {/* Header */}
      <div className="patient-header">
        <div>
          <h2>Patients</h2>
          <p>Manage patient records and associated cases.</p>
        </div>

        <button onClick={() => navigate("/doctor/add-patient")}>
          + Add Patient
        </button>
      </div>

      {/* Table */}
      <div className="patient-table">
        <table>
          <thead>
            <tr>
              <th>Patient Name</th>
              <th>Age</th>
              <th>Gender</th>
              <th>Diagnosis</th>
              <th>Last Visit</th>
            </tr>
          </thead>

          <tbody>
            {patients.map((p) => (
              <tr
                key={p.id}
                onClick={() => navigate(`/doctor/patient/${p.id}`)}
              >
                <td>{p.name}</td>
                <td>{p.age}</td>
                <td>{p.gender}</td>
                <td>{p.diagnosis}</td>
                <td>{p.lastVisit}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
