import * as Yup from "yup";

export const appointmentSchema = Yup.object({
  doctorPublicId: Yup.string().required("Doctor is required"),
  reason: Yup.string()
    .trim()
    .min(2, "Reason must be at least 2 characters")
    .required("Reason is required"),
  appointmentDate: Yup.string()
    .required("Appointment date is required")
    .test("future-date", "Appointment date must be in the future", (value) => {
      if (!value) return false;

      const selectedDate = new Date(value);

      return (
        !Number.isNaN(selectedDate.getTime()) &&
        selectedDate.getTime() > Date.now()
      );
    })
    .test(
      "slot-time",
      "Appointment time must be on a 30-minute slot",
      (value) => {
        if (!value) return false;

        const selectedDate = new Date(value);

        return (
          !Number.isNaN(selectedDate.getTime()) &&
          selectedDate.getMinutes() % 30 === 0 &&
          selectedDate.getSeconds() === 0
        );
      },
    ),
});
