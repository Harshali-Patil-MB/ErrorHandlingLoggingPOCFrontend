import API from "./axios";
import type { ApiResponse } from "../types/api";
import type { Doctor } from "../types/domain";

export interface CreateDoctorPayload {
  name: string;
  specialization: string;
  experience: number;
}

export async function getDoctors() {
  const response = await API.get<ApiResponse<Doctor[]>>("/doctors");
  return response.data;
}

export async function createDoctor(payload: CreateDoctorPayload) {
  const response = await API.post<ApiResponse<Doctor>>("/doctors", payload);
  return response.data;
}

export interface AvailableSlot {
  value: string;
  label: string;
  status: "AVAILABLE" | "BOOKED";
}

export interface AvailableSlotsResponse {
  doctor: Doctor;
  date: string;
  slots: AvailableSlot[];
}

export async function getDoctorAvailableSlots(
  publicId: string,
  date: string,
) {
  const response = await API.get<ApiResponse<AvailableSlotsResponse>>(
    `/doctors/${publicId}/available-slots`,
    {
      params: { date },
    },
  );

  return response.data;
}
