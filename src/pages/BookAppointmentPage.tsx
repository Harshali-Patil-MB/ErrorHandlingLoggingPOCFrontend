import { useEffect, useState } from "react";
import { ErrorMessage, Field, Form, Formik, type FormikHelpers } from "formik";

import { createAppointment } from "../api/appointment.api";
import { getDoctors } from "../api/doctor.api";
import { appointmentSchema } from "../schemas/appointment.schemas";
import { getErrorMessage } from "../utils/error";
import { StatusBanner } from "../components/common/StatusBanner";
import type { Doctor } from "../types/domain";
import { AvailableSlotsPicker } from "../components/appointments/AvailableSlotsPicker";
import { AppointmentSubmitButton } from "../components/appointments/AppointmentSubmitButton";

type AppointmentFormValues = {
  doctorPublicId: string;
  reason: string;
  appointmentDate: string;
};

export function BookAppointmentPage() {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [banner, setBanner] = useState<string>();
  const [kind, setKind] = useState<"success" | "error">("success");
  useEffect(() => {
    let active = true;

    getDoctors()
      .then((response) => {
        if (!active) return;
        setDoctors(response.data ?? []);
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
        <h2>Book Appointment</h2>
        <p>Select a doctor, describe the issue, and pick a date/time.</p>
      </div>

      <StatusBanner message={banner} kind={kind} />

      <Formik
        initialValues={{
          doctorPublicId: "",
          reason: "",
          appointmentDate: "",
        }}
        validationSchema={appointmentSchema}
        onSubmit={async (
          values: AppointmentFormValues,
          helpers: FormikHelpers<AppointmentFormValues>,
        ) => {
          try {
            const payload = {
              ...values,
              appointmentDate: new Date(values.appointmentDate).toISOString(),
            };
            const response = await createAppointment(payload);
            setKind("success");
            setBanner(response.message ?? "Appointment created successfully.");
            helpers.resetForm();
          } catch (error) {
            setKind("error");
            setBanner(getErrorMessage(error));
          } finally {
            helpers.setSubmitting(false);
          }
        }}
      >
        {({ isSubmitting }) => (
          <Form className="form-grid">
            <label className="field">
              <span>Doctor</span>
              <Field as="select" name="doctorPublicId">
                <option value="">Select a doctor</option>
                {doctors.map((doctor) => (
                  <option key={doctor.publicId} value={doctor.publicId}>
                    {doctor.name} - {doctor.specialization}
                  </option>
                ))}
              </Field>
              <ErrorMessage name="doctorPublicId" component="div" className="field-error" />
            </label>

            <label className="field">
              <span>Reason</span>
              <Field name="reason" placeholder="Fever, cough, follow-up..." />
              <ErrorMessage name="reason" component="div" className="field-error" />
            </label>

            <AvailableSlotsPicker />

            <AppointmentSubmitButton isSubmitting={isSubmitting} />
          </Form>
        )}
      </Formik>
    </section>
  );
}
