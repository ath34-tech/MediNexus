import { useParams, useNavigate } from "react-router-dom";
import "./caseDetail.css";

export default function CaseDetail() {
  const { caseId } = useParams();
  const navigate = useNavigate();

  // Static mock data (design-first)
  const caseData = {
    patientName: "John Doe",
    age: 58,
    cancerType: "Lung Cancer",
    status: "Completed",
    updatedAt: "2 days ago",

    radiology:
      "CT scan reveals a 3.2 cm mass in the right upper lobe with irregular margins, suggestive of malignancy. No evidence of distant metastasis.",

    pathology:
      "Biopsy confirms non-small cell lung carcinoma (adenocarcinoma). Tumor cells exhibit moderate differentiation.",

    genomics:
      "EGFR exon 19 deletion detected. ALK and KRAS mutations not observed.",

    finalSummary:
      "Findings are consistent with Stage II non-small cell lung carcinoma. Targeted therapy against EGFR mutation may be considered along with surgical intervention.",
  };

  return (
    <div className="case-page">
      {/* Header */}
      <div className="case-header">
        <div>
          <h2>Case Details</h2>
          <p>
            {caseData.patientName} • {caseData.cancerType}
          </p>
        </div>

        <span
          className={`status ${
            caseData.status === "Completed" ? "done" : "processing"
          }`}
        >
          {caseData.status}
        </span>
      </div>

      {/* Metadata */}
      <div className="case-meta">
        <div>
          <strong>Patient:</strong> {caseData.patientName}
        </div>
        <div>
          <strong>Age:</strong> {caseData.age}
        </div>
        <div>
          <strong>Case ID:</strong> {caseId}
        </div>
        <div>
          <strong>Last Updated:</strong> {caseData.updatedAt}
        </div>
      </div>

      {/* AI Sections */}
      <div className="case-section">
        <h3>Radiology Summary</h3>
        <p>{caseData.radiology}</p>
      </div>

      <div className="case-section">
        <h3>Pathology Summary</h3>
        <p>{caseData.pathology}</p>
      </div>

      <div className="case-section">
        <h3>Genomics Summary</h3>
        <p>{caseData.genomics}</p>
      </div>

      <div className="case-section highlight">
        <h3>Final Combined Summary</h3>
        <p>{caseData.finalSummary}</p>
      </div>

      {/* Back */}
      <button
        className="secondary"
        onClick={() => navigate(-1)}
      >
        ← Back
      </button>
    </div>
  );
}
