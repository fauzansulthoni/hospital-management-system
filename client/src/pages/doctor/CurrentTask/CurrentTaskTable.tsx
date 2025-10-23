import React, { useEffect, useOptimistic, useState } from "react";
import PageContentWrapper from "../../../components/layout/starter/Page/PageContentWrapper";
import {
  Button,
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
import { Info } from "@mui/icons-material";
import CurrentTaskStatusChip from "./CurrentTaskStatusChip";
import { useCurrentTask } from "./CurrentTaskContext";
import SnackbarCustom from "../../../components/ui/SnackbarCustom";
import { createSearchParams, useNavigate } from "react-router-dom";
import type { MedicalRecordProps } from "../../../types/medicalRecord";
import CurrentTaskDiagnoseBtn from "./CurrentTaskDiagnoseBtn";
import DiagnoseDialog from "./DiagnoseDialog";

const CurrentTaskTable = () => {
  const { user } = useAppSelector((state) => state.auth);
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
  const endDate = new Date();
  endDate.setMonth(endDate.getMonth() + 1);
  endDate.setHours(23, 59, 59, 999);
  const initialFilter = {
    page: page + 1,
    limit: rowsPerPage,
    doctorId: user?.userRoleId, // TODO: get from auth user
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
  const [optimisticAppointment, modifyOptimisticAppointment] = useOptimistic(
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

  const { snackbarState } = useCurrentTask();
  const navigate = useNavigate();
  const handlePatientDetail = (patientId: string) => {
    navigate({
      pathname: "/doctor/patient-detail",
      search: `?${createSearchParams({
        patientId: patientId,
      })}`,
    });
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
                      active={filter.sort[0].field === "createdAt"}
                      direction={getSortDirection("createdAt")}
                      onClick={() => handleSort("createdAt")}
                    >
                      No
                    </TableSortLabel>
                  </TableCell>
                  <TableCell>
                    {" "}
                    <TableSortLabel
                      active={filter.sort[0].field === "patient"}
                      direction={getSortDirection("patient")}
                      onClick={() => handleSort("patient")}
                    >
                      Patient Name
                    </TableSortLabel>
                  </TableCell>
                  <TableCell>
                    {" "}
                    <TableSortLabel
                      active={filter.sort[0].field === "appointmentAt"}
                      direction={getSortDirection("appointmentAt")}
                      onClick={() => handleSort("appointmentAt")}
                    >
                      Appointment At
                    </TableSortLabel>
                  </TableCell>
                  <TableCell>
                    {" "}
                    <TableSortLabel
                      active={filter.sort[0].field === "status"}
                      direction={getSortDirection("status")}
                      onClick={() => handleSort("status")}
                    >
                      Status
                    </TableSortLabel>
                  </TableCell>
                  <TableCell>Action</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {optimisticAppointment.map((appointment, index) => {
                  const num = appointment.rowIndex;
                  return (
                    <TableRow hover key={index}>
                      <TableCell sx={{ width: 70 }}>{num}</TableCell>
                      <TableCell>
                        {typeof appointment.patient === "object" &&
                          appointment.patient.name}
                      </TableCell>
                      <TableCell>
                        {appointment.appointmentAt
                          ? dayjs(appointment.appointmentAt).format(
                              "DD/MM/YYYY"
                            )
                          : "-"}
                      </TableCell>
                      <TableCell>
                        <CurrentTaskStatusChip
                          status={appointment.status}
                          id={appointment?._id ?? ""}
                          modifyOptimisticAppointment={
                            modifyOptimisticAppointment
                          }
                        />
                      </TableCell>
                      <TableCell
                        sx={{ minWidth: 160, display: "flex", gap: 1 }}
                      >
                        <Button
                          variant="contained"
                          startIcon={<Info />}
                          onClick={() => {
                            if (
                              typeof appointment.patient === "object" &&
                              appointment.patient._id
                            ) {
                              handlePatientDetail(appointment.patient._id);
                            }
                          }}
                        >
                          Detail
                        </Button>
                        <CurrentTaskDiagnoseBtn
                          data={{
                            _id: appointment._id,
                            patient:
                              typeof appointment.patient === "object"
                                ? appointment.patient._id
                                : "",
                            medicalRecord: appointment.medicalRecord,
                          }}
                        />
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
        <DiagnoseDialog />
      </PageContentWrapper>
      <SnackbarCustom {...snackbarState} />
    </>
  );
};

export default CurrentTaskTable;
