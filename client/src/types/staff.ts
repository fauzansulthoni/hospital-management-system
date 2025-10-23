import type { DepartmentProps } from "./department";

export interface StaffProps {
  _id?: string;
  name: string;
  personalId: string;
  gender: string;
  department: string | DepartmentProps;
  contact: string;
}
