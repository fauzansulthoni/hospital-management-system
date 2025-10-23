import type { AppointmentProps } from "./appointment";
import type { Timestamps } from "./global";
import type { PrescriptionProps } from "./prescription";

export interface MedicalRecordProps extends Timestamps {
  _id?: string;
  diagnosis: string;
  prescription?: string | PrescriptionProps;
  test_result?: string | AppointmentProps;
}
