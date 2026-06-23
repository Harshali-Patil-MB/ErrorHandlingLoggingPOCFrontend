import { useState } from "react";
import { ErrorMessage, Field, Form, Formik, type FormikHelpers } from "formik";
import { Link, useNavigate } from "react-router-dom";

import { login } from "../api/auth.api";
import { loginSchema } from "../schemas/auth.schemas";
import { getErrorMessage } from "../utils/error";
import { StatusBanner } from "../components/common/StatusBanner";
import { useAppDispatch } from "../store/hooks";
import { setCredentials } from "../store/authSlice";

type LoginFormValues = {
  email: string;
  password: string;
};

export function LoginPage() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [banner, setBanner] = useState<string>();
  const [kind, setKind] = useState<"success" | "error">("success");
  const [showPassword, setShowPassword] = useState(false);

  return (
    <section className="panel">
      <div className="panel-head">
        <p className="eyebrow">Patient access</p>
        <h2>Login</h2>
        <p>Sign in to continue to your dashboard.</p>
      </div>

      <StatusBanner message={banner} kind={kind} />

      <Formik
        initialValues={{ email: "", password: "" }}
        validationSchema={loginSchema}
        onSubmit={async (values: LoginFormValues, helpers: FormikHelpers<LoginFormValues>) => {
          try {
            const response = await login(values);
            const authData = response.data;

            if (!authData) {
              throw new Error("Missing login response data");
            }

            dispatch(
              setCredentials({
                token: authData.accessToken,
                user: authData.user,
              }),
            );
            setKind("success");
            setBanner(response.message ?? "Login successful.");
            navigate("/book-appointment");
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
              {isSubmitting ? "Signing in..." : "Login"}
            </button>
          </Form>
          )}
      </Formik>

      <div className="auth-footer">
        <span>Don't have an account?</span>
        <Link to="/register">Register</Link>
      </div>
    </section>
  );
}
