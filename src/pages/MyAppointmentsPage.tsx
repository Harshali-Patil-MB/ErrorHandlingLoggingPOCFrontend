import { useEffect, useState } from "react";

import { getMyAppointments } from "../api/appointment.api";
import { StatusBanner } from "../components/common/StatusBanner";
import { formatDateTime } from "../utils/date";
import { getErrorMessage } from "../utils/error";
import type { Appointment } from "../types/domain";

export function MyAppointmentsPage() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [banner, setBanner] = useState<string>();
  const [kind, setKind] = useState<"success" | "error">("success");

  useEffect(() => {
    let active = true;

    getMyAppointments()
      .then((response) => {
        if (!active) return;
        setAppointments(response.data ?? []);
      })
      .catch((error) => {
        if (!active) return;
        setKind("error");
        setBanner(getErrorMessage(error));
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="panel">
      <div className="panel-head">
        <p className="eyebrow">Appointments</p>
        <h2>My Appointments</h2>
        <p>Read-only view of the logged-in patient’s appointments.</p>
      </div>

      <StatusBanner message={banner} kind={kind} />

      <div className="table-card">
        {appointments.length === 0 ? (
          <div className="empty-state">No appointments found.</div>
        ) : (
          <div className="appointment-list">
            {appointments.map((appointment) => (
              <article key={appointment.publicId} className="appointment-card">
                <div>
                  <p className="card-kicker">{appointment.status}</p>
                  <h3>{appointment.doctor.name}</h3>
                  <p className="muted">{appointment.doctor.specialization}</p>
                </div>

                <div className="card-grid">
                  <div>
                    <span className="label">Reason</span>
                    <p>{appointment.reason}</p>
                  </div>
                  <div>
                    <span className="label">Date</span>
                    <p>{formatDateTime(appointment.appointmentDate)}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
