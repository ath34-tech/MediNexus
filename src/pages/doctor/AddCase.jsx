import { useNavigate, useSearchParams } from "react-router-dom";
import "./addCase.css";

export default function AddCase() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const patientId = params.get("patientId");

  const handleSubmit = (e) => {
    e.preventDefault();
    // later: API call
    navigate(-1);
  };

  return (
    <div className="form-page">
      <h2>Add New Case</h2>
      <p>Upload medical reports and scans for AI analysis.</p>

      <form className="form-card" onSubmit={handleSubmit}>
        {/* Patient */}
        <div className="form-group">
          <label>Patient</label>
          <input
            placeholder="Patient ID"
            defaultValue={patientId || ""}
            required
          />
        </div>

        {/* Case Info */}
        <div className="form-grid">
          <input placeholder="Cancer Type" required />
          <select required>
            <option value="">Case Priority</option>
            <option>High</option>
            <option>Medium</option>
            <option>Low</option>
          </select>
        </div>

        {/* File Uploads */}
        <div className="upload-section">
          <label>Upload Files (multiple)</label>
          <input type="file" multiple />
          <p className="hint">
            Supported: PDF, DICOM, Images, Genomics reports
          </p>
        </div>

        {/* Actions */}
        <div className="form-actions">
          <button type="submit">Submit Case</button>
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
