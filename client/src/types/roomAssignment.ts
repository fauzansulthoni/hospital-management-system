import type { Dayjs } from "dayjs";
import type { PatientProps } from "./patient";
import type { StaffProps } from "./staff";
import type { RoomProps } from "./room";

export interface RoomAssignmentProps {
  _id?: string;
  patient?: string | PatientProps;
  staff?: string | StaffProps;
  room?: string | RoomProps;
  startDate: Dayjs;
  endDate: Dayjs;
}
