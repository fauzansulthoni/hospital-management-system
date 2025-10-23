import { lazy, useEffect, useOptimistic, useState, useTransition } from "react";
import { useThemeContext } from "../../../theme/ThemeContextProvider";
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
  Paper,
  Radio,
  RadioGroup,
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
  addPatient,
  deletePatient,
  getAllPatients,
  updatePatient,
} from "../../../store/patientSlice";
import dayjs, { Dayjs } from "dayjs";
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import type { PatientProps } from "../../../types/patient";

const EditDialog = lazy(() => import("./EditDialog"));
const DeleteDialog = lazy(() => import("./DeleteDialog"));

const initialState = {
  name: "",
  personalId: "",
  DOB: dayjs(),
  gender: "M",
  contact: "",
  emergencyContact: "",
};

const Patient = () => {
  const { theme } = useThemeContext();
  const dispatch = useAppDispatch();
  const fetchedPatients = useAppSelector((state) => state.patient.patientList);
  const [formData, setFormData] = useState<PatientProps>(initialState);
  const [page, setPage] = useState(0);
  const [isPending, startTransition] = useTransition();
  const [patients, setPatients] = useState<PatientProps[]>([]);
  const [rowsPerPage, setRowsPerPage] = useState(10);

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
    | { type: "Add"; payload: PatientProps }
    | { type: "Update"; payload: PatientProps }
    | { type: "Delete"; payload: PatientProps };
  const [optimisticPatient, modifyOptimisticPatient] = useOptimistic(
    patients,
    (state, action: OptimisticAction) => {
      switch (action.type) {
        case "Add":
          return [...state, action.payload];
        case "Update":
          return state.map((patient) =>
            patient._id === action.payload._id
              ? { ...patient, ...action.payload }
              : patient
          );
        case "Delete":
          return state.filter((patient) => patient._id !== action.payload._id);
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
  const handleAddPatient = async (newPatient: PatientProps) => {
    dispatch(addPatient(newPatient)).then((action) =>
      setSnackbarState((prev) => ({
        ...prev,
        message: action.payload.message,
        severity: action.payload.success ? "success" : "error",
        open: true,
      }))
    );
    startTransition(async () => {
      modifyOptimisticPatient({ type: "Add", payload: newPatient });
    });
  };

  const handleUpdatePatient = async (updatedPatient: PatientProps) => {
    dispatch(updatePatient(updatedPatient)).then((action) => {
      console.log(action.payload);
      setSnackbarState((prev) => ({
        ...prev,
        message: action.payload.message,
        severity: action.payload.success ? "success" : "error",
        open: true,
      }));
    });
    startTransition(async () => {
      modifyOptimisticPatient({
        type: "Update",
        payload: updatedPatient,
      });
    });
  };
  const handleDeletePatient = async (deletedPatient: PatientProps) => {
    if (!deletedPatient._id) return;
    dispatch(deletePatient(deletedPatient._id?.toString())).then((action) =>
      setSnackbarState((prev) => ({
        ...prev,
        message: action.payload.message,
        severity: action.payload.success ? "success" : "error",
        open: true,
      }))
    );
    startTransition(async () => {
      modifyOptimisticPatient({
        type: "Delete",
        payload: deletedPatient,
      });
    });
  };

  const [editDialogState, setEditDialogState] = useState<{
    open: boolean;
    data: PatientProps | null;
  }>({ open: false, data: null });
  const [deleteDialogState, setDeleteDialogState] = useState<{
    open: boolean;
    data: PatientProps | null;
  }>({ open: false, data: null });
  const handleOpenDeleteDialog = (data: PatientProps) =>
    setDeleteDialogState({ open: true, data });
  const handleCloseDeleteDialog = () =>
    setDeleteDialogState({ open: false, data: null });
  const handleOpenEditDialog = (data: PatientProps) =>
    setEditDialogState({ open: true, data });
  const handleCloseEditDialog = () =>
    setEditDialogState({ open: false, data: null });

  useEffect(() => {
    dispatch(getAllPatients());
  }, [dispatch]);
  useEffect(() => {
    setPatients(fetchedPatients);
  }, [fetchedPatients]);
  return (
    <Grid container spacing={2}>
      <PageHeader>Patient</PageHeader>
      <Grid container spacing={2} size={12}>
        <Grid size={{ xs: 12, lg: 4 }}>
          <PageContentWrapper>
            <PageContentWrapperHeader>Add new patient</PageContentWrapperHeader>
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
                <LocalizationProvider dateAdapter={AdapterDayjs}>
                  <DatePicker
                    label="Date of Birth"
                    slotProps={{
                      textField: {
                        color: "primary", // This applies the theme color
                        size: "small", // Optional: match height
                        variant: "outlined", // Optional: match style
                        InputProps: {
                          sx: {
                            borderRadius: "8px", // Match your TextField's roundness
                          },
                        },
                        InputLabelProps: {
                          sx: {
                            color: (theme) => theme.palette.primary.main,
                          },
                        },
                      },
                    }}
                    value={formData.DOB}
                    onChange={(newValue: Dayjs | null) =>
                      setFormData((prev) => ({
                        ...prev,
                        DOB: newValue ?? dayjs(),
                      }))
                    }
                  />
                </LocalizationProvider>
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
                  label="contact"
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
                <TextField
                  label="Emergency Contact"
                  slotProps={{
                    inputLabel: {
                      sx: {
                        color: theme.palette.primary.main,
                      },
                    },
                  }}
                  size="small"
                  value={formData.emergencyContact}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      emergencyContact: e.target.value,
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
                onClick={() => handleAddPatient(formData)}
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
                      <TableCell>Patient Name</TableCell>
                      <TableCell>Personal Id</TableCell>
                      <TableCell>Gender</TableCell>
                      <TableCell>Date of Birth</TableCell>
                      <TableCell>Contact</TableCell>
                      <TableCell>Emergency Contact</TableCell>
                      <TableCell>Action</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {optimisticPatient
                      .slice(
                        page * rowsPerPage,
                        page * rowsPerPage + rowsPerPage
                      )
                      .map((patient, index) => {
                        return (
                          <TableRow key={index} hover>
                            <TableCell sx={{ width: 70 }}>
                              {index + 1 + page * rowsPerPage}
                            </TableCell>
                            <TableCell>{patient.name}</TableCell>
                            <TableCell>{patient.personalId}</TableCell>
                            <TableCell>{patient.gender}</TableCell>
                            <TableCell>
                              {patient.DOB
                                ? dayjs(patient.DOB).format("DD/MM/YYYY")
                                : "-"}
                            </TableCell>
                            <TableCell>{patient.contact}</TableCell>
                            <TableCell>{patient.emergencyContact}</TableCell>
                            <TableCell sx={{ minWidth: 160 }}>
                              <Grid container spacing={2}>
                                <Grid size={6}>
                                  <Button
                                    variant="contained"
                                    color="error"
                                    size="small"
                                    onClick={() =>
                                      handleOpenDeleteDialog(patient)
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
                                      handleOpenEditDialog(patient)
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
                count={optimisticPatient.length}
                rowsPerPage={rowsPerPage}
                page={page}
                onPageChange={handleChangePage}
                onRowsPerPageChange={handleChangeRowsPerPage}
              />
            </Paper>
          </PageContentWrapper>
          <SnackbarCustom {...snackbarState} />
          <DeleteDialog
            handleDelete={handleDeletePatient}
            onClose={handleCloseDeleteDialog}
            data={deleteDialogState.data}
            open={deleteDialogState.open}
          />
          <EditDialog
            handleUpdate={handleUpdatePatient}
            onClose={handleCloseEditDialog}
            data={editDialogState.data}
            open={editDialogState.open}
          />
        </Grid>
      </Grid>
    </Grid>
  );
};

export default Patient;
