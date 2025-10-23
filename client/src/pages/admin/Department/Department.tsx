import Box from "@mui/material/Box";
import CardActions from "@mui/material/CardActions";
import Button from "@mui/material/Button";
import {  Grid, TextField } from "@mui/material";
import { useThemeContext } from "../../../theme/ThemeContextProvider";
import PageHeader from "../../../components/layout/starter/Page/PageHeader";
import PageContentWrapper from "../../../components/layout/starter/Page/PageContentWrapper";
import PageContentWrapperContent from "../../../components/layout/starter/Page/PageContentWrapperContent";
import PageContentWrapperHeader from "../../../components/layout/starter/Page/PageContentWrapperHeader";

import Paper from "@mui/material/Paper";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TablePagination from "@mui/material/TablePagination";
import TableRow from "@mui/material/TableRow";
import { useEffect, useOptimistic, useState, useTransition } from "react";
import type { DepartmentProps } from "../../../types/department";
import { useAppDispatch, useAppSelector } from "../../../store/hooks";
import {
  addDepartment,
  deleteDepartment,
  getAllDepartments,
  updateDepartment,
} from "../../../store/departmentSlice";
import { DeleteOutline, Edit, Save as SaveIcon } from "@mui/icons-material";
import EditDialog from "./EditDialog";
import DeleteDialog from "./DeleteDialog";
import type { SnackbarCustomProps } from "../../../components/ui/SnackbarCustom";
import SnackbarCustom from "../../../components/ui/SnackbarCustom";
export interface DeleteDialogProps {
  open: boolean;
  selectedData: DepartmentProps;
  onClose: (value: string) => void;
}
export interface EditDialogProps {
  open: boolean;
  selectedData: DepartmentProps;
  onClose: (value: string) => void;
}

const Department = () => {
  const { theme } = useThemeContext();
  const [formData, setFormData] = useState({ department: "" });
  const dispatch = useAppDispatch();
  const fetchedDepartments = useAppSelector(
    (state) => state.department.departmentList
  );

  useEffect(() => {
    dispatch(getAllDepartments());
  }, [dispatch]);

  //   Data List start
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
  //   Data List end

  //   Snackbar start
  const [snackbarState, setSnackbarState] = useState<SnackbarCustomProps>({
    open: false,
    severity: "success",
    onClose: () => setSnackbarState((prev) => ({ ...prev, open: false })),
    anchorOrigin: {
      horizontal: "right",
      vertical: "top",
    },
    autoHideDuration: 4000,
    variant: "filled",
    message: "Message:...",
  });
  //   Snackbar end

  //   useOptimistic configuration start
  const [isPending, startTransition] = useTransition();
  type OptimisticAction =
    | { type: "Add"; payload: DepartmentProps }
    | { type: "Update"; payload: DepartmentProps }
    | { type: "Delete"; payload: DepartmentProps };
  const [optimisticDepartment, modifyOptimisticDepartment] = useOptimistic(
    fetchedDepartments,
    (state, action: OptimisticAction) => {
      switch (action.type) {
        case "Add":
          return [...state, action.payload];
        case "Update":
          return state.map((dept) =>
            dept._id === action.payload._id
              ? { ...dept, ...action.payload }
              : dept
          );
        case "Delete":
          return state.filter((dept) => dept._id !== action.payload._id);
        default:
          return state;
      }
    }
  );

  const handleAddDepartment = async (newDepartment: DepartmentProps) => {
    dispatch(addDepartment(newDepartment)).then((action) =>
      setSnackbarState((prev) => ({
        ...prev,
        message: action.payload.message,
        severity: action.payload.success ? "success" : "error",
        open: true,
      }))
    );
    startTransition(async () => {
      modifyOptimisticDepartment({ type: "Add", payload: newDepartment });
    });
  };

  const handleUpdateDepartment = async (updatedDepartment: DepartmentProps) => {
    dispatch(updateDepartment(updatedDepartment)).then((action) => {
      setSnackbarState((prev) => ({
        ...prev,
        message: action.payload.message,
        severity: action.payload.success ? "success" : "error",
        open: true,
      }));
    });
    startTransition(async () => {
      modifyOptimisticDepartment({
        type: "Update",
        payload: updatedDepartment,
      });
    });
  };
  const handleDeleteDepartment = async (deletedDepartment: DepartmentProps) => {
    if (!deletedDepartment._id) return;
    dispatch(deleteDepartment(deletedDepartment._id?.toString())).then(
      (action) =>
        setSnackbarState((prev) => ({
          ...prev,
          message: action.payload.message,
          severity: action.payload.success ? "success" : "error",
          open: true,
        }))
    );
    startTransition(async () => {
      modifyOptimisticDepartment({
        type: "Delete",
        payload: deletedDepartment,
      });
    });
    // dispatch(getAllDepartments());
  };
  //   useOptimistic configuration end

  // setOpenDialog for Edit and Delete start
  const [editDialogState, setEditDialogState] = useState<{
    open: boolean;
    data: DepartmentProps | null;
  }>({ open: false, data: null });
  const [deleteDialogState, setDeleteDialogState] = useState<{
    open: boolean;
    data: DepartmentProps | null;
  }>({ open: false, data: null });
  const handleOpenDeleteDialog = (data: DepartmentProps) =>
    setDeleteDialogState({ open: true, data });
  const handleCloseDeleteDialog = () =>
    setDeleteDialogState({ open: false, data: null });
  const handleOpenEditDialog = (data: DepartmentProps) =>
    setEditDialogState({ open: true, data });
  const handleCloseEditDialog = () =>
    setEditDialogState({ open: false, data: null });
  // setOpenDialog for Edit and Delete end

  return (
    <Grid container spacing={2}>
      <PageHeader>Department</PageHeader>
      <Grid container spacing={2} size={12}>
        <Grid size={{ xs: 12, lg: 4 }}>
          {/* Form Add Department Start */}
          <PageContentWrapper>
            <PageContentWrapperHeader>
              Add new department
            </PageContentWrapperHeader>
            <PageContentWrapperContent>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px",
                }}
              >
                <TextField
                  label="Department Name"
                  value={formData.department}
                  onChange={(e) => setFormData({ department: e.target.value })}
                  slotProps={{
                    inputLabel: {
                      sx: {
                        color: theme.palette.primary.main,
                      },
                    },
                  }}
                  size="small"
                />
              </Box>
            </PageContentWrapperContent>
            <CardActions sx={{ padding: "20px 24px" }}>
              <Button
                variant="contained"
                color="inherit"
                onClick={() => {
                  setFormData({ department: "" });
                }}
              >
                Reset
              </Button>
              <Button
                onClick={() => handleAddDepartment(formData)}
                variant="contained"
                loadingPosition="start"
                startIcon={<SaveIcon />}
                loading={isPending}
              >
                Save
              </Button>
            </CardActions>
          </PageContentWrapper>
          {/* Form Add Department End */}
        </Grid>
        <Grid size={{ xs: 12, lg: 8 }}>
          <PageContentWrapper>
            {isPending && <p>⌛ Saving department...</p>}
            <Paper sx={{ width: "100%", overflow: "hidden" }}>
              <TableContainer>
                <Table stickyHeader aria-label="sticky table">
                  <TableHead>
                    <TableRow>
                      <TableCell sx={{ width: 70 }}>No</TableCell>
                      <TableCell>Department</TableCell>
                      <TableCell>Action</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {optimisticDepartment
                      .slice(
                        page * rowsPerPage,
                        page * rowsPerPage + rowsPerPage
                      )
                      .map((department, index) => {
                        return (
                          <TableRow key={index} hover>
                            <TableCell sx={{ width: 70 }}>
                              {index + 1 + page * rowsPerPage}
                            </TableCell>
                            <TableCell>{department.department}</TableCell>
                            <TableCell sx={{ width: 160 }}>
                              <Grid container spacing={2}>
                                <Grid size={6}>
                                  <Button
                                    variant="contained"
                                    color="error"
                                    size="small"
                                    onClick={() =>
                                      handleOpenDeleteDialog(department)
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
                                      handleOpenEditDialog(department)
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
                count={optimisticDepartment.length}
                rowsPerPage={rowsPerPage}
                page={page}
                onPageChange={handleChangePage}
                onRowsPerPageChange={handleChangeRowsPerPage}
              />
            </Paper>
          </PageContentWrapper>
          <SnackbarCustom {...snackbarState} />
          <DeleteDialog
            handleDelete={handleDeleteDepartment}
            onClose={handleCloseDeleteDialog}
            data={deleteDialogState.data}
            open={deleteDialogState.open}
          />
          <EditDialog
            handleUpdate={handleUpdateDepartment}
            onClose={handleCloseEditDialog}
            data={editDialogState.data}
            open={editDialogState.open}
          />
        </Grid>
      </Grid>
    </Grid>
  );
};

export default Department;
