import API from "./axios";
import type { ApiResponse } from "../types/api";
import type { Appointment } from "../types/domain";

export interface CreateAppointmentPayload {
  doctorPublicId: string;
  reason: string;
  appointmentDate: string;
}

export async function createAppointment(payload: CreateAppointmentPayload) {
  const response = await API.post<ApiResponse<Appointment>>(
    "/appointments",
    payload,
  );
  return response.data;
}

export async function getMyAppointments() {
  const response = await API.get<ApiResponse<Appointment[]>>("/appointments");
  return response.data;
}

