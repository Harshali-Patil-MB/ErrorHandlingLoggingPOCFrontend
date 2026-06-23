import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

import { useAppDispatch } from "../store/hooks";
import { logout } from "../store/authSlice";

export function LogoutPage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    dispatch(logout());
    navigate("/login", { replace: true });
  }, [dispatch, navigate]);

  return null;
}
