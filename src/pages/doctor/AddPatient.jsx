import { useNavigate } from "react-router-dom";
import "./addPatient.css";

export default function AddPatient() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // later: API call
    navigate("/doctor/patients");
  };

  return (
    <div className="form-page">
      <h2>Add New Patient</h2>
      <p>Create a patient record before adding cases.</p>

      <form className="form-card" onSubmit={handleSubmit}>
        <div className="form-grid">
          <input placeholder="Full Name" required />
          <input type="number" placeholder="Age" required />
          <select required>
            <option value="">Gender</option>
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
          </select>
          <input placeholder="Primary Diagnosis" required />
        </div>

        <div className="form-actions">
          <button type="submit">Add Patient</button>
          <button
            type="button"
            className="secondary"
            onClick={() => navigate(-1)}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
