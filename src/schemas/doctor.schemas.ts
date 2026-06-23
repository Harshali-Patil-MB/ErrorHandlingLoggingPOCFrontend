import * as Yup from "yup";

export const doctorSchema = Yup.object({
  name: Yup.string()
    .trim()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name must be under 100 characters")
    .required("Name is required"),
  specialization: Yup.string()
    .trim()
    .min(2, "Specialization must be at least 2 characters")
    .max(100, "Specialization must be under 100 characters")
    .required("Specialization is required"),
  experience: Yup.number()
    .typeError("Experience is required")
    .integer("Experience must be an integer")
    .min(0, "Experience cannot be negative")
    .max(60, "Experience must be 60 or less")
    .required("Experience is required"),
});

