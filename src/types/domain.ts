export interface User {
  id: number;
  publicId: string;
  name: string;
  email: string;
  role: string;
  createdAt: string;
  updatedAt: string;
}

export interface Doctor {
  id: number;
  publicId: string;
  name: string;
  specialization: string;
  experience: number;
  createdAt: string;
  updatedAt: string;
}

export interface Appointment {
  id: number;
  publicId: string;
  reason: string;
  appointmentDate: string;
  status: "BOOKED" | "CANCELLED";
  doctor: {
    publicId: string;
    name: string;
    specialization: string;
    experience: number;
  };
  createdAt: string;
  updatedAt: string;
}

