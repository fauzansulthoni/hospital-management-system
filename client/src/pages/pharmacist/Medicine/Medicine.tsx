import { lazy, useEffect, useOptimistic, useState, useTransition } from "react";
import { useThemeContext } from "../../../theme/ThemeContextProvider";
import type { MedicineProps } from "../../../types/medicine";
import type { SnackbarCustomProps } from "../../../components/ui/SnackbarCustom";
import { useAppDispatch, useAppSelector } from "../../../store/hooks";
import { DeleteOutline, Edit, Save as SaveIcon } from "@mui/icons-material";
import dayjs, { type Dayjs } from "dayjs";
import {
  Box,
  Button,
  CardActions,
  Grid,
  Paper,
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
const EditDialog = lazy(() => import("./EditDialog"));
const DeleteDialog = lazy(() => import("./DeleteDialog"));
import {
  addMedicine,
  deleteMedicine,
  getAllMedicines,
  updateMedicine,
} from "../../../store/medicineSlice";
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";

const initialState = {
  name: "",
  dosage: "",
  expiry: dayjs(),
  stock: 0,
};
const Medicine = () => {
  const { theme } = useThemeContext();
  const dispatch = useAppDispatch();
  const fetchedMedicines = useAppSelector(
    (state) => state.medicine.medicineList
  );
  const [formData, setFormData] = useState<MedicineProps>(initialState);
  const [page, setPage] = useState(0);
  const [isPending, startTransition] = useTransition();
  const [medicines, setMedicines] = useState<MedicineProps[]>([]);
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
    | { type: "Add"; payload: MedicineProps }
    | { type: "Update"; payload: MedicineProps }
    | { type: "Delete"; payload: MedicineProps };
  const [optimisticMedicine, modifyOptimisticMedicine] = useOptimistic(
    medicines,
    (state, action: OptimisticAction) => {
      switch (action.type) {
        case "Add":
          return [...state, action.payload];
        case "Update":
          return state.map((medicine) =>
            medicine._id === action.payload._id
              ? { ...medicine, ...action.payload }
              : medicine
          );
        case "Delete":
          return state.filter(
            (medicine) => medicine._id !== action.payload._id
          );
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
  const handleAddMedicine = async (newMedicine: MedicineProps) => {
    dispatch(addMedicine(newMedicine)).then((action) =>
      setSnackbarState((prev) => ({
        ...prev,
        message: action.payload.message,
        severity: action.payload.success ? "success" : "error",
        open: true,
      }))
    );
    startTransition(async () => {
      modifyOptimisticMedicine({ type: "Add", payload: newMedicine });
    });
  };

  const handleUpdateMedicine = async (updatedMedicine: MedicineProps) => {
    dispatch(updateMedicine(updatedMedicine)).then((action) => {
      setSnackbarState((prev) => ({
        ...prev,
        message: action.payload.message,
        severity: action.payload.success ? "success" : "error",
        open: true,
      }));
    });
    startTransition(async () => {
      modifyOptimisticMedicine({
        type: "Update",
        payload: updatedMedicine,
      });
    });
  };
  const handleDeleteMedicine = async (deletedMedicine: MedicineProps) => {
    if (!deletedMedicine._id) return;
    dispatch(deleteMedicine(deletedMedicine._id?.toString())).then((action) =>
      setSnackbarState((prev) => ({
        ...prev,
        message: action.payload.message,
        severity: action.payload.success ? "success" : "error",
        open: true,
      }))
    );
    startTransition(async () => {
      modifyOptimisticMedicine({
        type: "Delete",
        payload: deletedMedicine,
      });
    });
  };

  const [editDialogState, setEditDialogState] = useState<{
    open: boolean;
    data: MedicineProps | null;
  }>({ open: false, data: null });
  const [deleteDialogState, setDeleteDialogState] = useState<{
    open: boolean;
    data: MedicineProps | null;
  }>({ open: false, data: null });
  const handleOpenDeleteDialog = (data: MedicineProps) =>
    setDeleteDialogState({ open: true, data });
  const handleCloseDeleteDialog = () =>
    setDeleteDialogState({ open: false, data: null });
  const handleOpenEditDialog = (data: MedicineProps) =>
    setEditDialogState({ open: true, data });
  const handleCloseEditDialog = () =>
    setEditDialogState({ open: false, data: null });

  useEffect(() => {
    dispatch(getAllMedicines());
  }, [dispatch]);
  useEffect(() => {
    setMedicines(fetchedMedicines);
  }, [fetchedMedicines]);
  return (
    <Grid container spacing={2}>
      <PageHeader>Medicine</PageHeader>
      <Grid container spacing={2} size={12}>
        <Grid size={{ xs: 12, sm: 4 }}>
          <PageContentWrapper>
            <PageContentWrapperHeader>
              Add new medicine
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
                  label="Medicine's Name"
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
                  label="Dosage"
                  slotProps={{
                    inputLabel: {
                      sx: {
                        color: theme.palette.primary.main,
                      },
                    },
                  }}
                  size="small"
                  value={formData.dosage}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      dosage: e.target.value,
                    }))
                  }
                />
                <LocalizationProvider dateAdapter={AdapterDayjs}>
                  <DatePicker
                    label="Expiry"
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
                    value={formData.expiry}
                    onChange={(newValue: Dayjs | null) =>
                      setFormData((prev) => ({
                        ...prev,
                        expiry: newValue ?? dayjs(),
                      }))
                    }
                  />
                </LocalizationProvider>
                <TextField
                  label="Stock"
                  slotProps={{
                    inputLabel: {
                      sx: {
                        color: theme.palette.primary.main,
                      },
                    },
                  }}
                  size="small"
                  type="number"
                  value={formData.stock}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      stock: parseInt(e.target.value),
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
                onClick={() => handleAddMedicine(formData)}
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
        <Grid size={{ xs: 12, sm: 8 }}>
          <PageContentWrapper>
            {isPending && <p>⌛ Saving department...</p>}
            <Paper sx={{ width: "100%", overflow: "hidden" }}>
              <TableContainer>
                <Table stickyHeader aria-label="sticky table">
                  <TableHead>
                    <TableRow>
                      <TableCell sx={{ width: 70 }}>No</TableCell>
                      <TableCell>Name</TableCell>
                      <TableCell>Dosage</TableCell>
                      <TableCell>Expiry</TableCell>
                      <TableCell>Stock</TableCell>
                      <TableCell>Action</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {optimisticMedicine
                      .slice(
                        page * rowsPerPage,
                        page * rowsPerPage + rowsPerPage
                      )
                      .map((medicine, index) => {
                        return (
                          <TableRow key={index} hover>
                            <TableCell sx={{ width: 70 }}>
                              {index + 1 + page * rowsPerPage}
                            </TableCell>
                            <TableCell>{medicine.name}</TableCell>
                            <TableCell>{medicine.dosage}</TableCell>
                            <TableCell>
                              {medicine.expiry
                                ? dayjs(medicine.expiry).format("DD/MM/YYYY")
                                : "-"}
                            </TableCell>
                            <TableCell>{medicine.stock}</TableCell>
                            <TableCell sx={{ width: 160 }}>
                              <Box
                                sx={{
                                  display: "flex",
                                  gap: 1,
                                }}
                              >
                                <Button
                                  variant="contained"
                                  color="error"
                                  size="small"
                                  onClick={() =>
                                    handleOpenDeleteDialog(medicine)
                                  }
                                >
                                  <DeleteOutline />
                                </Button>
                                <Button
                                  variant="contained"
                                  color="info"
                                  size="small"
                                  onClick={() => handleOpenEditDialog(medicine)}
                                >
                                  <Edit />
                                </Button>
                              </Box>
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
                count={optimisticMedicine.length}
                rowsPerPage={rowsPerPage}
                page={page}
                onPageChange={handleChangePage}
                onRowsPerPageChange={handleChangeRowsPerPage}
              />
            </Paper>
          </PageContentWrapper>
          <SnackbarCustom {...snackbarState} />
          <DeleteDialog
            handleDelete={handleDeleteMedicine}
            onClose={handleCloseDeleteDialog}
            data={deleteDialogState.data}
            open={deleteDialogState.open}
          />
          <EditDialog
            handleUpdate={handleUpdateMedicine}
            onClose={handleCloseEditDialog}
            data={editDialogState.data}
            open={editDialogState.open}
          />
        </Grid>
      </Grid>
    </Grid>
  );
};

export default Medicine;
