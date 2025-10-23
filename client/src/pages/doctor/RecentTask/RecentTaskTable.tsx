import React, { useEffect, useState } from "react";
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
import type { MedicalRecordProps } from "../../../types/medicalRecord";
import CurrentTaskStatusChip from "../CurrentTask/CurrentTaskStatusChip";
import { Info } from "@mui/icons-material";
import { createSearchParams, useNavigate } from "react-router-dom";

export const RecentTaskTable = () => {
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
  endDate.setDate(endDate.getDate() - 1);
  endDate.setHours(23, 59, 59, 999);

  const initialFilter = {
    page: page + 1,
    limit: rowsPerPage,
    doctorId: user?.userRoleId, // TODO: get from auth user
    status: "",
    sort: [{ field: "createdAt", order: "asc" }],
    withMedicalRecord: true,
    // startDateRaw: "",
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

  useEffect(() => {
    dispatch(getFilteredAppointments(filter));
  }, [dispatch, filter]);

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
    <PageContentWrapper>
      <Paper sx={{ width: "100%", overflow: "hidden" }}>
        <TableContainer>
          <Table stickyHeader aria-label="sticky table">
            <TableHead>
              <TableRow>
                <TableCell sx={{ width: 70 }}>
                  <TableSortLabel
                    active={filter.sort.some((s) => s.field === "createdAt")}
                    direction={getSortDirection("createdAt")}
                    onClick={() => handleSort("createdAt")}
                  >
                    No
                  </TableSortLabel>
                </TableCell>
                <TableCell>
                  {" "}
                  <TableSortLabel
                    active={filter.sort.some((s) => s.field === "patient")}
                    direction={getSortDirection("patient")}
                    onClick={() => handleSort("patient")}
                  >
                    Patient Name
                  </TableSortLabel>
                </TableCell>
                <TableCell>
                  {" "}
                  <TableSortLabel
                    active={filter.sort.some(
                      (s) => s.field === "appointmentAt"
                    )}
                    direction={getSortDirection("appointmentAt")}
                    onClick={() => handleSort("appointmentAt")}
                  >
                    Appointment At
                  </TableSortLabel>
                </TableCell>
                <TableCell>
                  {" "}
                  <TableSortLabel
                    active={filter.sort.some((s) => s.field === "status")}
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
              {fetchedAppointments.items.map((appointment, index) => {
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
                        ? dayjs(appointment.appointmentAt).format("DD/MM/YYYY")
                        : "-"}
                    </TableCell>
                    <TableCell>
                      <CurrentTaskStatusChip
                        status={appointment.status}
                        id={appointment?._id ?? ""}
                      />
                    </TableCell>
                    <TableCell>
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
  );
};
