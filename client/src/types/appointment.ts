import type { Dayjs } from "dayjs";
import type { PatientProps } from "./patient";
import type { DoctorProps } from "./doctor";

export interface AppointmentProps {
  _id?: string;
  patient: string | PatientProps;
  doctor: string | DoctorProps;
  appointmentAt: Dayjs;
  status: string;
}
