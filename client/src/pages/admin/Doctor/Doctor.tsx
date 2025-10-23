import { lazy, useEffect, useOptimistic, useState, useTransition } from "react";
import { useThemeContext } from "../../../theme/ThemeContextProvider";
import type { DoctorProps } from "../../../types/doctor";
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
} from "@mui/material";
import PageHeader from "../../../components/layout/starter/Page/PageHeader";
import PageContentWrapper from "../../../components/layout/starter/Page/PageContentWrapper";
import PageContentWrapperHeader from "../../../components/layout/starter/Page/PageContentWrapperHeader";
import PageContentWrapperContent from "../../../components/layout/starter/Page/PageContentWrapperContent";
import SnackbarCustom from "../../../components/ui/SnackbarCustom";
import {
  addDoctor,
  deleteDoctor,
  getAllDoctors,
  updateDoctor,
} from "../../../store/doctorSlice";
import { getAllDepartments } from "../../../store/departmentSlice";
import type { DepartmentProps } from "../../../types/department";

const EditDialog = lazy(() => import("./EditDialog"));
const DeleteDialog = lazy(() => import("./DeleteDialog"));

const initialState = {
  name: "",
  personalId: "",
  gender: "M",
  speciality: "",
  department: "",
  contact: "",
};

const Doctor = () => {
  const { theme } = useThemeContext();
  const dispatch = useAppDispatch();
  const fetchedDoctors = useAppSelector((state) => state.doctor.doctorList);
  const [formData, setFormData] = useState<DoctorProps>(initialState);
  const [page, setPage] = useState(0);
  const [isPending, startTransition] = useTransition();
  const [doctors, setDoctors] = useState<DoctorProps[]>([]);
  const [rowsPerPage, setRowsPerPage] = useState(10);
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
    | { type: "Add"; payload: DoctorProps }
    | { type: "Update"; payload: DoctorProps }
    | { type: "Delete"; payload: DoctorProps };
  const [optimisticDoctor, modifyOptimisticDoctor] = useOptimistic(
    doctors,
    (state, action: OptimisticAction) => {
      switch (action.type) {
        case "Add":
          return [...state, action.payload];
        case "Update":
          return state.map((doctor) =>
            doctor._id === action.payload._id
              ? { ...doctor, ...action.payload }
              : doctor
          );
        case "Delete":
          return state.filter((doctor) => doctor._id !== action.payload._id);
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
  const handleAddDoctor = async (newDoctor: DoctorProps) => {
    dispatch(addDoctor(newDoctor)).then((action) =>
      setSnackbarState((prev) => ({
        ...prev,
        message: action.payload.message,
        severity: action.payload.success ? "success" : "error",
        open: true,
      }))
    );
    startTransition(async () => {
      modifyOptimisticDoctor({ type: "Add", payload: newDoctor });
    });
  };

  const handleUpdateDoctor = async (updatedDoctor: DoctorProps) => {
    dispatch(updateDoctor(updatedDoctor)).then((action) => {
      setSnackbarState((prev) => ({
        ...prev,
        message: action.payload.message,
        severity: action.payload.success ? "success" : "error",
        open: true,
      }));
    });
    startTransition(async () => {
      modifyOptimisticDoctor({
        type: "Update",
        payload: updatedDoctor,
      });
    });
  };
  const handleDeleteDoctor = async (deletedDoctor: DoctorProps) => {
    if (!deletedDoctor._id) return;
    dispatch(deleteDoctor(deletedDoctor._id?.toString())).then((action) =>
      setSnackbarState((prev) => ({
        ...prev,
        message: action.payload.message,
        severity: action.payload.success ? "success" : "error",
        open: true,
      }))
    );
    startTransition(async () => {
      modifyOptimisticDoctor({
        type: "Delete",
        payload: deletedDoctor,
      });
    });
  };

  const [editDialogState, setEditDialogState] = useState<{
    open: boolean;
    data: DoctorProps | null;
  }>({ open: false, data: null });
  const [deleteDialogState, setDeleteDialogState] = useState<{
    open: boolean;
    data: DoctorProps | null;
  }>({ open: false, data: null });
  const handleOpenDeleteDialog = (data: DoctorProps) =>
    setDeleteDialogState({ open: true, data });
  const handleCloseDeleteDialog = () =>
    setDeleteDialogState({ open: false, data: null });
  const handleOpenEditDialog = (data: DoctorProps) =>
    setEditDialogState({ open: true, data });
  const handleCloseEditDialog = () =>
    setEditDialogState({ open: false, data: null });

  useEffect(() => {
    dispatch(getAllDoctors());
  }, [dispatch]);
  useEffect(() => {
    setDoctors(fetchedDoctors);
  }, [fetchedDoctors]);
  return (
    <Grid container spacing={2}>
      <PageHeader>Doctor</PageHeader>
      <Grid container spacing={2} size={12}>
        <Grid size={{ xs: 12, lg: 4 }}>
          <PageContentWrapper>
            <PageContentWrapperHeader>Add new doctor</PageContentWrapperHeader>
            <PageContentWrapperContent>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px",
                }}
              >
                <TextField
                  label="Name"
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
                  <FormLabel id="demo-row-radio-buttons-group-label">
                    Gender
                  </FormLabel>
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
                <TextField
                  label="Speciality"
                  slotProps={{
                    inputLabel: {
                      sx: {
                        color: theme.palette.primary.main,
                      },
                    },
                  }}
                  size="small"
                  value={formData.speciality}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      speciality: e.target.value,
                    }))
                  }
                />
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
                onClick={() => handleAddDoctor(formData)}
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
              <TableContainer sx={{ maxHeight: 440 }}>
                <Table stickyHeader aria-label="sticky table">
                  <TableHead>
                    <TableRow>
                      <TableCell sx={{ width: 70 }}>No</TableCell>
                      <TableCell>Doctor Name</TableCell>
                      <TableCell>Personal Id</TableCell>
                      <TableCell>Gender</TableCell>
                      <TableCell>Date of Birth</TableCell>
                      <TableCell>Contact</TableCell>
                      <TableCell>Action</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {optimisticDoctor
                      .slice(
                        page * rowsPerPage,
                        page * rowsPerPage + rowsPerPage
                      )
                      .map((doctor, index) => {
                        return (
                          <TableRow key={index} hover>
                            <TableCell sx={{ width: 70 }}>
                              {index + 1 + page * rowsPerPage}
                            </TableCell>
                            <TableCell>{doctor.name}</TableCell>
                            <TableCell>{doctor.personalId}</TableCell>
                            <TableCell>{doctor.gender}</TableCell>
                            <TableCell>{doctor.speciality}</TableCell>
                            {typeof doctor.department === "object" &&
                              doctor.department !== null && (
                                <TableCell>
                                  {doctor.department.department}
                                </TableCell>
                              )}
                            <TableCell>{doctor.contact}</TableCell>
                            <TableCell sx={{ minWidth: 160 }}>
                              <Grid container spacing={2}>
                                <Grid size={6}>
                                  <Button
                                    variant="contained"
                                    color="error"
                                    size="small"
                                    onClick={() =>
                                      handleOpenDeleteDialog(doctor)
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
                                    onClick={() => handleOpenEditDialog(doctor)}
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
                count={optimisticDoctor.length}
                rowsPerPage={rowsPerPage}
                page={page}
                onPageChange={handleChangePage}
                onRowsPerPageChange={handleChangeRowsPerPage}
              />
            </Paper>
          </PageContentWrapper>
          <SnackbarCustom {...snackbarState} />
          <DeleteDialog
            handleDelete={handleDeleteDoctor}
            onClose={handleCloseDeleteDialog}
            data={deleteDialogState.data}
            open={deleteDialogState.open}
          />
          <EditDialog
            handleUpdate={handleUpdateDoctor}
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

export default Doctor;
