import React, { useEffect, useOptimistic, useState } from "react";
import PageContentWrapper from "../../../components/layout/starter/Page/PageContentWrapper";
import {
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
import type { RoomAssignmentProps } from "../../../types/roomAssignment";
import dayjs from "dayjs";
import { useAppDispatch, useAppSelector } from "../../../store/hooks";
import { getFilteredRoomAssignments } from "../../../store/roomAssignmentSlice";
const RecentWard = () => {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const handleChangePage = (_event: unknown, newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };

  const { user } = useAppSelector((state) => state.auth);
  const dispatch = useAppDispatch();
  //   const endDate = new Date();
  //   endDate.setMonth(endDate.getMonth() + 1);
  //   endDate.setHours(23, 59, 59, 999);
  const initialFilter = {
    page: page + 1,
    limit: rowsPerPage,
    patientId: user?.userRoleId,
    sort: [{ field: "createdAt", order: "asc" }],
    // startDateRaw: new Date().toISOString(),
    // endDateRaw: endDate.toISOString(),
  };

  const [filter, setFilter] = useState(initialFilter);

  interface RoomAssignmentPropsWithAdditional extends RoomAssignmentProps {
    rowIndex?: number;
    roomAssignment?: RoomAssignmentProps;
  }
  type fetchedRoomAssignmentsType = {
    items: RoomAssignmentPropsWithAdditional[];
    total: number;
  };

  const fetchedRoomAssignments: fetchedRoomAssignmentsType = useAppSelector(
    (state) => state.roomAssignment.roomAssignmentListFiltered
  );

  type RoomAssignmentOptimisticAction =
    | { type: "add"; payload: RoomAssignmentPropsWithAdditional }
    | { type: "update"; payload: Partial<RoomAssignmentPropsWithAdditional> }
    | { type: "delete"; payload: RoomAssignmentPropsWithAdditional };
  const [optimisticRoomAssignment, _modifyOptimisticRoomAssignment] =
    useOptimistic(
      fetchedRoomAssignments.items,
      (state, action: RoomAssignmentOptimisticAction) => {
        switch (action.type) {
          case "add":
            return [...state, action.payload];
          case "update":
            return state.map((roomAssignment) =>
              roomAssignment._id === action.payload._id
                ? { ...roomAssignment, ...action.payload }
                : roomAssignment
            );
          case "delete":
            return state.filter(
              (roomAssignment) => roomAssignment._id !== action.payload._id
            );
        }
      }
    );

  const isLoadingRoomAssignment = useAppSelector(
    (state) => state.medicalRecord.isLoading
  );
  
  useEffect(() => {
    dispatch(getFilteredRoomAssignments(filter));
  }, [dispatch, filter, isLoadingRoomAssignment]);

  const handleSort = (field: keyof RoomAssignmentProps | "createdAt") => {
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
    <PageContentWrapper>
      {/* <Button
        variant="contained"
        color="primary"
        onClick={() => console.log(fetchedRoomAssignments)}
      >
        Test Data
      </Button> */}
      <Paper sx={{ width: "100%", overflow: "hidden" }}>
        <TableContainer sx={{ maxHeight: 440 }}>
          <Table stickyHeader aria-label="sticky table">
            <TableHead>
              <TableRow>
                <TableCell sx={{ width: 70 }}>
                  <TableSortLabel
                    active={filter.sort[0].field === "createdAt" ? true : false}
                    direction={getSortDirection("createdAt")}
                    onClick={() => handleSort("createdAt")}
                  >
                    No
                  </TableSortLabel>
                </TableCell>
                <TableCell>
                  {" "}
                  <TableSortLabel
                    active={filter.sort[0].field === "staff" ? true : false}
                    // active={filter.sort.some((s) => s.field === "staff")}
                    direction={getSortDirection("staff")}
                    onClick={() => handleSort("staff")}
                  >
                    Staf
                  </TableSortLabel>
                </TableCell>
                <TableCell>
                  {" "}
                  <TableSortLabel
                    active={filter.sort[0].field === "room" ? true : false}
                    direction={getSortDirection("room")}
                    onClick={() => handleSort("room")}
                  >
                    Room
                  </TableSortLabel>
                </TableCell>
                <TableCell>
                  {" "}
                  <TableSortLabel
                    active={filter.sort[0].field === "startDate" ? true : false}
                    direction={getSortDirection("startDate")}
                    onClick={() => handleSort("startDate")}
                  >
                    Start Date
                  </TableSortLabel>
                </TableCell>
                <TableCell>
                  {" "}
                  <TableSortLabel
                    active={filter.sort[0].field === "endDate" ? true : false}
                    direction={getSortDirection("endDate")}
                    onClick={() => handleSort("endDate")}
                  >
                    End Date
                  </TableSortLabel>
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {optimisticRoomAssignment.map((roomAssignment, index) => {
                const num = roomAssignment.rowIndex;
                return (
                  <TableRow hover key={index}>
                    <TableCell sx={{ width: 70 }}>{num}</TableCell>
                    <TableCell>
                      {roomAssignment.staff &&
                      typeof roomAssignment.staff === "object" &&
                      "name" in roomAssignment.staff &&
                      typeof roomAssignment.staff.name === "string"
                        ? roomAssignment.staff.name
                        : ""}
                    </TableCell>
                    <TableCell>
                      {roomAssignment.room &&
                      typeof roomAssignment.room === "object" &&
                      "name" in roomAssignment.room
                        ? roomAssignment.room.name
                        : ""}
                    </TableCell>
                    <TableCell>
                      {roomAssignment.startDate
                        ? dayjs(roomAssignment.startDate).format("DD/MM/YYYY")
                        : ""}
                    </TableCell>
                    <TableCell>
                      {roomAssignment.endDate
                        ? dayjs(roomAssignment.endDate).format("DD/MM/YYYY")
                        : ""}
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
          count={fetchedRoomAssignments.total}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </Paper>
    </PageContentWrapper>
  );
};

export default RecentWard;
