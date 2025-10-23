import { lazy, useEffect, useOptimistic, useState, useTransition } from "react";
import { useThemeContext } from "../../../theme/ThemeContextProvider";
import type { StaffProps } from "../../../types/staff";
import type { SnackbarCustomProps } from "../../../components/ui/SnackbarCustom";
import { useAppDispatch, useAppSelector } from "../../../store/hooks";
import { DeleteOutline, Edit, Save as SaveIcon } from "@mui/icons-material";
import {
  Box,
  Button,
  CardActions,
  FormControl,
  FormControlLabel,
  FormLabel,
  Grid,
  InputLabel,
  MenuItem,
  Paper,
  Radio,
  RadioGroup,
  Select,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";
import PageHeader from "../../../components/layout/starter/Page/PageHeader";
import PageContentWrapper from "../../../components/layout/starter/Page/PageContentWrapper";
import PageContentWrapperHeader from "../../../components/layout/starter/Page/PageContentWrapperHeader";
import PageContentWrapperContent from "../../../components/layout/starter/Page/PageContentWrapperContent";
import SnackbarCustom from "../../../components/ui/SnackbarCustom";
import {
  addStaff,
  deleteStaff,
  getAllStaffs,
  updateStaff,
} from "../../../store/staffSlice";
import { getAllDepartments } from "../../../store/departmentSlice";
import type { DepartmentProps } from "../../../types/department";

const EditDialog = lazy(() => import("./EditDialog"));
const DeleteDialog = lazy(() => import("./DeleteDialog"));

const initialState = {
  name: "",
  personalId: "",
  gender: "M",
  role: "",
  department: "",
  contact: "",
};

const Staff = () => {
  const { theme } = useThemeContext();
  const dispatch = useAppDispatch();
  const fetchedStaffs = useAppSelector((state) => state.staff.staffList);
  const [formData, setFormData] = useState<StaffProps>(initialState);
  const [isPending, startTransition] = useTransition();
  const [staffs, setStaffs] = useState<StaffProps[]>([]);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const { user } = useAppSelector((state) => state.auth);
  useEffect(() => {
    dispatch(getAllDepartments());
  }, [dispatch]);
  const departments = useAppSelector(
    (state) => state.department.departmentList
  );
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
  type OptimisticAction =
    | { type: "Add"; payload: StaffProps }
    | { type: "Update"; payload: StaffProps }
    | { type: "Delete"; payload: StaffProps };
  const [optimisticStaff, modifyOptimisticStaff] = useOptimistic(
    staffs,
    (state, action: OptimisticAction) => {
      switch (action.type) {
        case "Add":
          return [...state, action.payload];
        case "Update":
          return state.map((staff) =>
            staff._id === action.payload._id
              ? { ...staff, ...action.payload }
              : staff
          );
        case "Delete":
          return state.filter((staff) => staff._id !== action.payload._id);
        default:
          return state;
      }
    }
  );
  const handleChangePage = (_event: unknown, newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };
  const handleAddStaff = async (newStaff: StaffProps) => {
    dispatch(addStaff(newStaff)).then((action) =>
      setSnackbarState((prev) => ({
        ...prev,
        message: action.payload.message,
        severity: action.payload.success ? "success" : "error",
        open: true,
      }))
    );
    startTransition(async () => {
      modifyOptimisticStaff({ type: "Add", payload: newStaff });
    });
  };

  const handleUpdateStaff = async (updatedStaff: StaffProps) => {
    dispatch(updateStaff(updatedStaff)).then((action) => {
      setSnackbarState((prev) => ({
        ...prev,
        message: action.payload.message,
        severity: action.payload.success ? "success" : "error",
        open: true,
      }));
    });
    startTransition(async () => {
      modifyOptimisticStaff({
        type: "Update",
        payload: updatedStaff,
      });
    });
  };
  const handleDeleteStaff = async (deletedStaff: StaffProps) => {
    if (!deletedStaff._id) return;
    dispatch(deleteStaff(deletedStaff._id?.toString())).then((action) =>
      setSnackbarState((prev) => ({
        ...prev,
        message: action.payload.message,
        severity: action.payload.success ? "success" : "error",
        open: true,
      }))
    );
    startTransition(async () => {
      modifyOptimisticStaff({
        type: "Delete",
        payload: deletedStaff,
      });
    });
  };

  const [editDialogState, setEditDialogState] = useState<{
    open: boolean;
    data: StaffProps | null;
  }>({ open: false, data: null });
  const [deleteDialogState, setDeleteDialogState] = useState<{
    open: boolean;
    data: StaffProps | null;
  }>({ open: false, data: null });
  const handleOpenDeleteDialog = (data: StaffProps) =>
    setDeleteDialogState({ open: true, data });
  const handleCloseDeleteDialog = () =>
    setDeleteDialogState({ open: false, data: null });
  const handleOpenEditDialog = (data: StaffProps) =>
    setEditDialogState({ open: true, data });
  const handleCloseEditDialog = () =>
    setEditDialogState({ open: false, data: null });

  useEffect(() => {
    dispatch(getAllStaffs());
  }, [dispatch]);
  useEffect(() => {
    setStaffs(fetchedStaffs);
  }, [fetchedStaffs]);
  return (
    <Grid container spacing={2}>
      <PageHeader>Staff</PageHeader>
      <Grid container spacing={2} size={12}>
        <Grid size={{ xs: 12, lg: 4 }}>
          <PageContentWrapper>
            <PageContentWrapperHeader>Add new staff</PageContentWrapperHeader>
            <PageContentWrapperContent>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px",
                }}
              >
                <TextField
                  label="Staff name"
                  slotProps={{
                    inputLabel: {
                      sx: {
                        color: theme.palette.primary.main,
                      },
                    },
                  }}
                  size="small"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      name: e.target.value,
                    }))
                  }
                />
                <TextField
                  label="Personal Id"
                  slotProps={{
                    inputLabel: {
                      sx: {
                        color: theme.palette.primary.main,
                      },
                    },
                  }}
                  size="small"
                  value={formData.personalId}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      personalId: e.target.value,
                    }))
                  }
                />
                <FormControl>
                  <FormLabel id="type">Gender</FormLabel>
                  <RadioGroup row aria-labelledby="type">
                    <FormControlLabel
                      value="M"
                      control={
                        <Radio
                          size="small"
                          checked={formData.gender === "M"}
                          onChange={() =>
                            setFormData((prev) => ({
                              ...prev,
                              gender: "M",
                            }))
                          }
                        />
                      }
                      label="Male"
                    />
                    <FormControlLabel
                      value="F"
                      control={
                        <Radio
                          size="small"
                          checked={formData.gender === "F"}
                          onChange={() =>
                            setFormData((prev) => ({
                              ...prev,
                              gender: "F",
                            }))
                          }
                        />
                      }
                      label="Female"
                    />
                  </RadioGroup>
                </FormControl>
                <FormControl fullWidth>
                  <InputLabel
                    sx={{
                      color: theme.palette.primary.main,
                    }}
                    id="demo-simple-select-label"
                  >
                    Department
                  </InputLabel>
                  <Select
                    labelId="demo-simple-select-label"
                    id="demo-simple-select"
                    value={formData.department}
                    label="Department"
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        department: e.target.value,
                      }))
                    }
                  >
                    {departments.map((department: DepartmentProps) => (
                      <MenuItem value={department._id}>
                        {department.department}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>

                <TextField
                  label="Contact"
                  slotProps={{
                    inputLabel: {
                      sx: {
                        color: theme.palette.primary.main,
                      },
                    },
                  }}
                  size="small"
                  value={formData.contact}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      contact: e.target.value,
                    }))
                  }
                />
              </Box>
            </PageContentWrapperContent>
            <CardActions sx={{ padding: "20px 24px" }}>
              <Button
                variant="contained"
                color="inherit"
                onClick={() => {
                  setFormData(initialState);
                }}
              >
                Reset
              </Button>
              <Button
                onClick={() => handleAddStaff(formData)}
                variant="contained"
                loadingPosition="start"
                startIcon={<SaveIcon />}
                loading={isPending}
              >
                Save
              </Button>
            </CardActions>
          </PageContentWrapper>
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
                      <TableCell>Staff Name</TableCell>
                      <TableCell>Personal Id</TableCell>
                      <TableCell>Gender</TableCell>
                      <TableCell>Department</TableCell>
                      <TableCell>Action</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {optimisticStaff
                      .slice(
                        page * rowsPerPage,
                        page * rowsPerPage + rowsPerPage
                      )
                      .map((staff, index) => {
                        return (
                          <TableRow key={index} hover>
                            <TableCell sx={{ width: 70 }}>
                              {index + 1 + page * rowsPerPage}
                            </TableCell>
                            <TableCell>{staff.name}</TableCell>
                            <TableCell>{staff.personalId}</TableCell>
                            <TableCell>{staff.gender}</TableCell>
                            {typeof staff.department === "object" &&
                              staff.department !== null && (
                                <TableCell>
                                  {staff.department.department}
                                </TableCell>
                              )}
                            <TableCell sx={{ minWidth: 160 }}>
                              {user?.userRoleId !== staff._id ? (
                                <Box sx={{ display: "flex", gap: 1 }}>
                                  <Button
                                    variant="contained"
                                    color="error"
                                    size="small"
                                    onClick={() =>
                                      handleOpenDeleteDialog(staff)
                                    }
                                  >
                                    <DeleteOutline />
                                  </Button>
                                  <Button
                                    variant="contained"
                                    color="info"
                                    size="small"
                                    onClick={() => handleOpenEditDialog(staff)}
                                  >
                                    <Edit />
                                  </Button>
                                </Box>
                              ) : (
                                <Typography variant="subtitle1">
                                  The data only can be edit using profile page.
                                </Typography>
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
                count={optimisticStaff.length}
                rowsPerPage={rowsPerPage}
                page={page}
                onPageChange={handleChangePage}
                onRowsPerPageChange={handleChangeRowsPerPage}
              />
            </Paper>
          </PageContentWrapper>
          <SnackbarCustom {...snackbarState} />
          <DeleteDialog
            handleDelete={handleDeleteStaff}
            onClose={handleCloseDeleteDialog}
            data={deleteDialogState.data}
            open={deleteDialogState.open}
          />
          <EditDialog
            handleUpdate={handleUpdateStaff}
            onClose={handleCloseEditDialog}
            data={editDialogState.data}
            open={editDialogState.open}
            departments={departments}
          />
        </Grid>
      </Grid>
    </Grid>
  );
};

export default Staff;
