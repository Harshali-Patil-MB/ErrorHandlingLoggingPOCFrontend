import { useEffect, useState } from "react";
import { useFormikContext } from "formik";

import { getDoctorAvailableSlots } from "../../api/doctor.api";
import { getErrorMessage } from "../../utils/error";
import type { AvailableSlot } from "../../api/doctor.api";

type AppointmentFormValues = {
  doctorPublicId: string;
  reason: string;
  appointmentDate: string;
};

type SlotState = {
  date: string;
  slots: AvailableSlot[];
};

function formatDateLabel(value: string): string {
  return new Intl.DateTimeFormat("en-IN", {
    weekday: "short",
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(value));
}

export function AvailableSlotsPicker() {
  const { values, setFieldValue, errors, touched } =
    useFormikContext<AppointmentFormValues>();
  const [selectedDay, setSelectedDay] = useState("");
  const [slotState, setSlotState] = useState<SlotState>({
    date: "",
    slots: [],
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!values.doctorPublicId || !selectedDay) {
      setSlotState({ date: "", slots: [] });
      setFieldValue("appointmentDate", "");
      return;
    }

    let active = true;

    setLoading(true);
    setError("");

    getDoctorAvailableSlots(values.doctorPublicId, selectedDay)
      .then((response) => {
        if (!active) return;
        const nextSlots = response.data?.slots ?? [];
        setSlotState({ date: selectedDay, slots: nextSlots });
        setFieldValue("appointmentDate", "");
      })
      .catch((fetchError) => {
        if (!active) return;
        setError(getErrorMessage(fetchError));
        setSlotState({ date: "", slots: [] });
        setFieldValue("appointmentDate", "");
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [selectedDay, setFieldValue, values.doctorPublicId]);

  return (
    <div className="slot-picker">
      <label className="field">
        <span>Select Date</span>
        <input
          type="date"
          value={selectedDay}
          min={new Date().toISOString().slice(0, 10)}
          onChange={(event) => setSelectedDay(event.target.value)}
        />
      </label>

      {values.doctorPublicId ? null : (
        <p className="slot-hint">Choose a doctor first to see availability.</p>
      )}

      {selectedDay ? (
        <div className="slot-summary">
          <span>Availability for</span>
          <strong>{formatDateLabel(selectedDay)}</strong>
        </div>
      ) : null}

      {loading ? <div className="slot-loading">Loading available slots...</div> : null}
      {error ? <div className="slot-error">{error}</div> : null}

      {slotState.date && slotState.slots.length > 0 ? (
        <div className="slot-grid">
          {slotState.slots.map((slot) => (
            <button
              key={slot.value}
              type="button"
              className={
                slot.status === "BOOKED"
                  ? "slot-button booked"
                  : values.appointmentDate === slot.value
                    ? "slot-button active"
                    : "slot-button"
              }
              disabled={slot.status === "BOOKED"}
              onClick={() => setFieldValue("appointmentDate", slot.value)}
            >
              {slot.label}
              {slot.status === "BOOKED" ? " (Booked)" : ""}
            </button>
          ))}
        </div>
      ) : null}

      {slotState.date && !loading && slotState.slots.length === 0 && !error ? (
        <div className="slot-empty">No slots available for this day.</div>
      ) : null}

      {values.appointmentDate ? (
        <div className="slot-selected">
          Selected slot: <strong>{new Date(values.appointmentDate).toLocaleString()}</strong>
        </div>
      ) : null}

      <div className="slot-legend">
        <span className="legend-item available">Available</span>
        <span className="legend-item booked">Booked</span>
      </div>

      {touched.appointmentDate && errors.appointmentDate ? (
        <div className="field-error">{errors.appointmentDate}</div>
      ) : null}
    </div>
  );
}
