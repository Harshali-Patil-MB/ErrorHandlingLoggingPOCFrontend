import { Navigate } from "react-router-dom";

import { store } from "../../store/store";

export function ProtectedRoute({ children }: { children: React.ReactElement }) {
  const token = store.getState().auth.token;

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

