import { useState } from "react";
import { ErrorMessage, Field, Form, Formik, type FormikHelpers } from "formik";

import { createDoctor } from "../api/doctor.api";
import { doctorSchema } from "../schemas/doctor.schemas";
import { getErrorMessage } from "../utils/error";
import { StatusBanner } from "../components/common/StatusBanner";

type DoctorFormValues = {
  name: string;
  specialization: string;
  experience: number | "";
};

export function DoctorCreatePage() {
  const [banner, setBanner] = useState<string>();
  const [kind, setKind] = useState<"success" | "error">("success");

  return (
    <section className="panel">
      <div className="panel-head">
        <p className="eyebrow">Doctor management</p>
        <h2>Create Doctor</h2>
        <p>Add a new doctor record to make appointments available to patients.</p>
      </div>

      <StatusBanner message={banner} kind={kind} />

      <Formik
        initialValues={{ name: "", specialization: "", experience: "" }}
        validationSchema={doctorSchema}
        onSubmit={async (
          values: DoctorFormValues,
          helpers: FormikHelpers<DoctorFormValues>,
        ) => {
          try {
            const response = await createDoctor({
              name: values.name,
              specialization: values.specialization,
              experience: Number(values.experience),
            });
            setKind("success");
            setBanner(response.message ?? "Doctor created successfully.");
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
              <span>Name</span>
              <Field name="name" placeholder="Dr Sharma" />
              <ErrorMessage name="name" component="div" className="field-error" />
            </label>

            <label className="field">
              <span>Specialization</span>
              <Field name="specialization" placeholder="Cardiology" />
              <ErrorMessage name="specialization" component="div" className="field-error" />
            </label>

            <label className="field">
              <span>Experience</span>
              <Field name="experience" type="number" min="0" max="60" />
              <ErrorMessage name="experience" component="div" className="field-error" />
            </label>

            <button className="button" type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Creating..." : "Create Doctor"}
            </button>
          </Form>
        )}
      </Formik>
    </section>
  );
}
