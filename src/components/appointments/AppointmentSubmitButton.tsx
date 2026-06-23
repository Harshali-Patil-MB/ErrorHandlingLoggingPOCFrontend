import { useFormikContext } from "formik";

type AppointmentFormValues = {
  doctorPublicId: string;
  reason: string;
  appointmentDate: string;
};

export function AppointmentSubmitButton({
  isSubmitting,
}: {
  isSubmitting: boolean;
}) {
  const { values } = useFormikContext<AppointmentFormValues>();

  const isDisabled = isSubmitting || !values.appointmentDate;

  return (
    <button className="button" type="submit" disabled={isDisabled}>
      {isSubmitting ? "Booking..." : "Book Appointment"}
    </button>
  );
}
