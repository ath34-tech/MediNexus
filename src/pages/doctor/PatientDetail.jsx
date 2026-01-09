import { useParams, useNavigate } from "react-router-dom";
import "./patientDetail.css";

export default function PatientDetail() {
  const { patientId } = useParams();
  const navigate = useNavigate();

  // Static mock data (design-first)
  const patient = {
    id: patientId,
    name: "John Doe",
    age: 58,
    gender: "Male",
    diagnosis: "Lung Cancer",
    cases: [
      {
        id: "C-001",
        status: "Completed",
        createdAt: "2 days ago",
      },
      {
        id: "C-002",
        status: "Processing",
        createdAt: "5 hours ago",
      },
    ],
  };

  return (
    <div className="patient-detail-page">
      {/* Header */}
      <div className="patient-detail-header">
        <div>
          <h2>{patient.name}</h2>
          <p>Patient ID: {patient.id}</p>
        </div>

        <button
          onClick={() =>
            navigate(`/doctor/add-case?patientId=${patient.id}`)
          }
        >
          + Add Case
        </button>
      </div>

      {/* Patient Info */}
      <div className="patient-info">
        <div>
          <strong>Age:</strong> {patient.age}
        </div>
        <div>
          <strong>Gender:</strong> {patient.gender}
        </div>
        <div>
          <strong>Diagnosis:</strong> {patient.diagnosis}
        </div>
      </div>

      {/* Cases */}
      <h3 className="cases-title">Cases</h3>

      <div className="cases-table">
        <table>
          <thead>
            <tr>
              <th>Case ID</th>
              <th>Status</th>
              <th>Created</th>
            </tr>
          </thead>

          <tbody>
            {patient.cases.map((c) => (
              <tr
                key={c.id}
                onClick={() => navigate(`/doctor/case/${c.id}`)}
              >
                <td>{c.id}</td>
                <td>
                  <span
                    className={`status ${
                      c.status === "Completed"
                        ? "done"
                        : "processing"
                    }`}
                  >
                    {c.status}
                  </span>
                </td>
                <td>{c.createdAt}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Back */}
      <button
        className="secondary back-btn"
        onClick={() => navigate(-1)}
      >
        ← Back
      </button>
    </div>
  );
}
