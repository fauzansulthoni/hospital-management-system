import React, { useEffect, useOptimistic, useState } from "react";
import PageContentWrapper from "../../../components/layout/starter/Page/PageContentWrapper";
import {
  Chip,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  TableSortLabel,
} from "@mui/material";
import type { AppointmentProps } from "../../../types/appointment";
import { getFilteredAppointments } from "../../../store/appointmentSlice";
import { useAppDispatch, useAppSelector } from "../../../store/hooks";
import dayjs from "dayjs";

import type { MedicalRecordProps } from "../../../types/medicalRecord";
import MedicineRow from "./MedicineRow";

const colorMap: {
  [key: string]:
    | "default"
    | "primary"
    | "secondary"
    | "error"
    | "info"
    | "success"
    | "warning";
} = {
  pending: "warning",
  approved: "success",
  canceled: "error",
  rescheduled: "info",
};

const CurrentMedicalRecord = () => {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const handleChangePage = (_event: unknown, newPage: number) => {
    setPage(newPage);
    setFilter((prev) => ({ ...prev, page: newPage + 1 }));
  };

  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
    setFilter((prev) => ({ ...prev, limit: +event.target.value }));
  };
  const dispatch = useAppDispatch();

  const { userWithRole } = useAppSelector((state) => state.user);
  const endDate = new Date();
  endDate.setMonth(endDate.getMonth() + 1);
  endDate.setHours(23, 59, 59, 999);
  const initialFilter = {
    page: page + 1,
    limit: rowsPerPage,
    patientId:
      userWithRole && userWithRole.userRole ? userWithRole.userRole._id : "", // TODO: get from auth user
    status: "",
    sort: [{ field: "createdAt", order: "asc" }],
    withMedicalRecord: true,
    startDateRaw: new Date().toISOString(),
    endDateRaw: endDate.toISOString(),
  };

  const [filter, setFilter] = useState(initialFilter);

  interface AppointmentPropsWithAdditional extends AppointmentProps {
    rowIndex?: number;
    medicalRecord?: MedicalRecordProps;
  }
  type fetchedAppointmentsType = {
    items: AppointmentPropsWithAdditional[];
    total: number;
  };

  const fetchedAppointments: fetchedAppointmentsType = useAppSelector(
    (state) => state.appointment.appointmentListFiltered
  );
  //   const [appointments, setAppointments] = useState<AppointmentProps[]>([]);
  type AppointmentOptimisticAction =
    | { type: "add"; payload: AppointmentPropsWithAdditional }
    | { type: "update"; payload: Partial<AppointmentPropsWithAdditional> }
    | { type: "delete"; payload: AppointmentPropsWithAdditional };
  const [optimisticAppointment, _modifyOptimisticAppointment] = useOptimistic(
    fetchedAppointments.items,
    (state, action: AppointmentOptimisticAction) => {
      switch (action.type) {
        case "add":
          return [...state, action.payload];
        case "update":
          return state.map((appointment) =>
            appointment._id === action.payload._id
              ? { ...appointment, ...action.payload }
              : appointment
          );
        case "delete":
          return state.filter(
            (appointment) => appointment._id !== action.payload._id
          );
      }
    }
  );
  const isLoadingMedicalRecord = useAppSelector(
    (state) => state.medicalRecord.isLoading
  );

  useEffect(() => {
    dispatch(getFilteredAppointments(filter));
  }, [dispatch, filter, isLoadingMedicalRecord]);

  const handleSort = (field: keyof AppointmentProps | "createdAt") => {
    setFilter((prev) => {
      const existing = prev.sort.find((s) => s.field === field);
      const newOrder = existing?.order === "asc" ? "desc" : "asc";

      const updatedSort = [
        { field, order: newOrder },
        ...prev.sort.filter((s) => s.field !== field),
      ];

      return { ...prev, sort: updatedSort };
    });
  };
  const getSortDirection = (field: string): "asc" | "desc" => {
    const found = filter.sort.find((s) => s.field === field);
    return found?.order === "desc" ? "desc" : "asc";
  };

  return (
    <>
      <PageContentWrapper>
        <Paper sx={{ width: "100%", overflow: "hidden" }}>
          <TableContainer>
            <Table stickyHeader aria-label="sticky table">
              <TableHead>
                <TableRow>
                  <TableCell sx={{ width: 70 }}>
                    <TableSortLabel
                      active={
                        filter.sort[0].field === "createdAt" ? true : false
                      }
                      direction={getSortDirection("createdAt")}
                      onClick={() => handleSort("createdAt")}
                    >
                      No
                    </TableSortLabel>
                  </TableCell>
                  <TableCell>
                    {" "}
                    <TableSortLabel
                      active={filter.sort[0].field === "doctor" ? true : false}
                      direction={getSortDirection("doctor")}
                      onClick={() => handleSort("doctor")}
                    >
                      Doctor Name
                    </TableSortLabel>
                  </TableCell>
                  <TableCell>
                    {" "}
                    <TableSortLabel
                      active={
                        filter.sort[0].field === "appointmentAt" ? true : false
                      }
                      direction={getSortDirection("appointmentAt")}
                      onClick={() => handleSort("appointmentAt")}
                    >
                      Appointment At
                    </TableSortLabel>
                  </TableCell>
                  <TableCell>
                    {" "}
                    <TableSortLabel
                      active={filter.sort[0].field === "status" ? true : false}
                      direction={getSortDirection("status")}
                      onClick={() => handleSort("status")}
                    >
                      Status
                    </TableSortLabel>
                  </TableCell>
                  <TableCell>Diagnosis</TableCell>
                  <TableCell>Prescription</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {optimisticAppointment.map((appointment, index) => {
                  const num = appointment.rowIndex;
                  return (
                    <TableRow hover key={index}>
                      <TableCell sx={{ width: 70 }}>{num}</TableCell>
                      <TableCell>
                        {typeof appointment.doctor === "object" &&
                          appointment.doctor.name}
                      </TableCell>
                      <TableCell>
                        {appointment.appointmentAt
                          ? dayjs(appointment.appointmentAt).format(
                              "DD/MM/YYYY"
                            )
                          : "-"}
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={appointment.status}
                          color={colorMap[appointment.status ?? "primary"]}
                          variant="outlined"
                        />
                      </TableCell>
                      <TableCell>
                        {appointment.medicalRecord?.diagnosis}
                      </TableCell>
                      <TableCell>
                        {typeof appointment.medicalRecord?.prescription !==
                          "string" &&
                          Array.isArray(
                            appointment.medicalRecord?.prescription?.medicines
                          ) &&
                          appointment.medicalRecord.prescription.medicines.map(
                            (medicine, medId) => (
                              <MedicineRow
                                key={medId}
                                name={
                                  typeof medicine.medicine === "object"
                                    ? medicine.medicine.name
                                    : ""
                                }
                                dosage={medicine.dosage}
                                duration={medicine.duration}
                              />
                            )
                          )}
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </TableContainer>
          <TablePagination
            rowsPerPageOptions={[10, 25, 100]}
            component="div"
            count={fetchedAppointments.total}
            rowsPerPage={rowsPerPage}
            page={page}
            onPageChange={handleChangePage}
            onRowsPerPageChange={handleChangeRowsPerPage}
          />
        </Paper>
      </PageContentWrapper>
    </>
  );
};

export default CurrentMedicalRecord;
