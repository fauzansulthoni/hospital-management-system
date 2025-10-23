import type { Dayjs } from "dayjs";

export interface MedicineProps {
  _id?: string;
  name: string;
  dosage: string;
  expiry: Dayjs;
  stock: number;
}
