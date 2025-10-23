import type { Dayjs } from "dayjs";
import type { DoctorProps } from "./doctor";
import type { PatientProps } from "./patient";
import type { MedicineProps } from "./medicine";

export interface PrescriptionMedicineProps {
  medicine: string | MedicineProps;
  dosage: string;
  duration: string;
}

export interface PrescriptionProps {
  _id?: string;
  doctor: string | DoctorProps;
  patient: string | PatientProps;
  medicines: PrescriptionMedicineProps[];
  prescribedAt: Dayjs;
}
