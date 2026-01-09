import { Link } from "react-router-dom";
import "./landing.css";

export default function Landing() {
  return (
    <section className="landing-section">
      <div className="landing-inner">
        <h1>
          AI-powered tumor board assistance for faster,
          clearer clinical decisions.
        </h1>

        <p>
          MediNexus helps clinicians upload patient cases and receive
          structured, multi-agent AI medical summaries across radiology,
          pathology, and genomics.
        </p>

        <div className="hero-actions">
          <Link to="/login">
            <button>Get Started</button>
          </Link>

          <button className="secondary">Learn More</button>
        </div>
      </div>
    </section>
  );
}
