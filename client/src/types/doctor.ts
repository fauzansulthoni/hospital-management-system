import type { DepartmentProps } from "./department";

export interface DoctorProps {
  _id?: string;
  name: string;
  personalId: string;
  gender: string;
  speciality: string;
  department: string | DepartmentProps;
  contact: string;
}
