import type { Dayjs } from "dayjs";

export interface PatientProps {
  _id?: string;
  name: string;
  personalId: string;
  DOB: Dayjs;
  gender: string;
  contact: string;
  emergencyContact: string;
}
