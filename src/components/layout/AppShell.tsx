import { type ReactNode } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { logout } from "../../store/authSlice";

export function AppShell({ children }: { children: ReactNode }) {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);
  const token = useAppSelector((state) => state.auth.token);

  if (!token) {
    return <div className="auth-shell">{children}</div>;
  }

  const privateLinks = [
    { to: "/book-appointment", label: "Book Appointment" },
    { to: "/my-appointments", label: "My Appointments" },
    { to: "/doctors/new", label: "Create Doctor" },
  ];

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-badge">CP</div>
          <div>
            <p className="eyebrow">Clinical portal</p>
            <h1>Care Portal</h1>
          </div>
        </div>

        <p className="sidebar-copy">
          Manage patients, doctors, and appointments from a secure clinical workspace.
        </p>

        <nav className="nav">
          {privateLinks.map((item) => (
            <Link
              key={item.to}
              className={location.pathname === item.to ? "nav-link active" : "nav-link"}
              to={item.to}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="session-card">
          <p className="session-title">Session</p>
          <p className="session-value">{user ? user.email : "Not logged in"}</p>
          <div className="session-actions">
            {token ? (
              <>
                <button
                  className="button secondary"
                  type="button"
                  onClick={() => {
                    dispatch(logout());
                    navigate("/login");
                  }}
                >
                  Logout
                </button>
              </>
            ) : (
              <button className="button secondary" type="button" onClick={() => navigate("/login")}>
                Sign in
              </button>
            )}
          </div>
        </div>
      </aside>

      <main className="content">
        <div className="content-frame">{children}</div>
      </main>
    </div>
  );
}
