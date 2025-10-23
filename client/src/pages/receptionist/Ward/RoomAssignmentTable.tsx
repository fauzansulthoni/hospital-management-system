import React, { useState } from "react";
import PageContentWrapper from "../../../components/layout/starter/Page/PageContentWrapper";
import {
  Button,
  Grid,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
} from "@mui/material";
import { DeleteOutline, Edit } from "@mui/icons-material";
import type { RoomAssignmentProps } from "../../../types/roomAssignment";
import dayjs from "dayjs";
interface RoomAssignmentTableProps {
  isPending: boolean;
  optimisticRoomAssignment: RoomAssignmentProps[];
  handleOpenDeleteDialog: (data: RoomAssignmentProps) => void;
  handleOpenEditDialog: (data: RoomAssignmentProps) => void;
}
const RoomAssignmentTable = (props: RoomAssignmentTableProps) => {
  const {
    isPending,
    optimisticRoomAssignment,
    handleOpenDeleteDialog,
    handleOpenEditDialog,
  } = props;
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
  return (
    <PageContentWrapper>
      {isPending && <p>⌛ Saving department...</p>}
      <Paper sx={{ width: "100%", overflow: "hidden" }}>
        <TableContainer sx={{ maxHeight: 440 }}>
          <Table stickyHeader aria-label="sticky table">
            <TableHead>
              <TableRow>
                <TableCell sx={{ width: 70 }}>No</TableCell>
                <TableCell>Patient</TableCell>
                <TableCell>Staf</TableCell>
                <TableCell>Room</TableCell>
                <TableCell>Start Date</TableCell>
                <TableCell>End Date</TableCell>
                <TableCell>Action</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {optimisticRoomAssignment
                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                .map((roomAssignment, index) => {
                  return (
                    <TableRow key={roomAssignment._id} hover>
                      <TableCell sx={{ width: 70 }}>
                        {index + 1 + page * rowsPerPage}
                      </TableCell>
                      <TableCell>
                        {typeof roomAssignment.patient === "object" &&
                          roomAssignment.patient.name}
                      </TableCell>
                      <TableCell>
                        {typeof roomAssignment.staff === "object" &&
                          roomAssignment.staff.name}
                      </TableCell>
                      <TableCell>
                        {typeof roomAssignment.room === "object" &&
                          roomAssignment.room.name}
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
                      <TableCell sx={{ minWidth: 160 }}>
                        <Grid container spacing={2}>
                          <Grid size={6}>
                            <Button
                              variant="contained"
                              color="error"
                              size="small"
                              onClick={() =>
                                handleOpenDeleteDialog(roomAssignment)
                              }
                            >
                              <DeleteOutline />
                            </Button>
                          </Grid>
                          <Grid size={6}>
                            <Button
                              variant="contained"
                              color="info"
                              size="small"
                              onClick={() =>
                                handleOpenEditDialog(roomAssignment)
                              }
                            >
                              <Edit />
                            </Button>
                          </Grid>
                        </Grid>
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
          count={optimisticRoomAssignment.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </Paper>
    </PageContentWrapper>
  );
};

export default RoomAssignmentTable;
