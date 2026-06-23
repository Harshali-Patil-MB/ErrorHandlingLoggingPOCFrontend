import { useState } from "react";
import { ErrorMessage, Field, Form, Formik, type FormikHelpers } from "formik";
import { useNavigate } from "react-router-dom";

import { register } from "../api/auth.api";
import { registerSchema } from "../schemas/auth.schemas";
import { getErrorMessage } from "../utils/error";
import { StatusBanner } from "../components/common/StatusBanner";

type RegisterFormValues = {
  name: string;
  email: string;
  password: string;
};

export function RegisterPage() {
  const navigate = useNavigate();
  const [banner, setBanner] = useState<string>();
  const [kind, setKind] = useState<"success" | "error">("success");
  const [showPassword, setShowPassword] = useState(false);

  return (
    <section className="panel">
      <div className="panel-head">
        <p className="eyebrow">Patient onboarding</p>
        <h2>Register</h2>
        <p>Create a patient account to access appointments and care updates.</p>
      </div>

      <StatusBanner message={banner} kind={kind} />

      <Formik
        initialValues={{ name: "", email: "", password: "" }}
        validationSchema={registerSchema}
        onSubmit={async (values: RegisterFormValues, helpers: FormikHelpers<RegisterFormValues>) => {
          try {
            const response = await register(values);
            setKind("success");
            setBanner(response.message ?? "User registered successfully.");
            helpers.resetForm();
            navigate("/login");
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
              <Field name="name" placeholder="Jane Doe" />
              <ErrorMessage name="name" component="div" className="field-error" />
            </label>

            <label className="field">
              <span>Email</span>
              <Field name="email" type="email" placeholder="jane@example.com" />
              <ErrorMessage name="email" component="div" className="field-error" />
            </label>

            <label className="field">
              <span>Password</span>
              <div className="password-field">
                <Field
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                />
                <button
                  className="password-toggle"
                  type="button"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  onClick={() => setShowPassword((value) => !value)}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
              <ErrorMessage name="password" component="div" className="field-error" />
            </label>

            <button className="button" type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Registering..." : "Register"}
            </button>
          </Form>
        )}
      </Formik>
    </section>
  );
}
