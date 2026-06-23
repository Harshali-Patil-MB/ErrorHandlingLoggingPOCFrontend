import { Link } from "react-router-dom";

import { store } from "../store/store";

export function HomePage() {
  const token = store.getState().auth.token;

  return (
    <section className="hero">
      <div className="hero-copy">
        <p className="eyebrow">Patient experience</p>
        <h2>A clean, secure portal for patient registration and appointment management.</h2>
        <p>
          Register patients, sign in, create doctors, and schedule appointments with a simple clinical workflow.
        </p>
        <div className="hero-actions">
          <Link className="button" to="/register">
            Register patient
          </Link>
          <Link className="button secondary" to={token ? "/book-appointment" : "/login"}>
            {token ? "Book appointment" : "Sign in"}
          </Link>
        </div>
      </div>

      <div className="hero-panel">
        <div className="metric">
          <span>Patients</span>
          <strong>Registration and login</strong>
        </div>
        <div className="metric">
          <span>Appointments</span>
          <strong>Book and review visits</strong>
        </div>
        <div className="metric">
          <span>Doctors</span>
          <strong>Manage doctor records</strong>
        </div>
      </div>
    </section>
  );
}
