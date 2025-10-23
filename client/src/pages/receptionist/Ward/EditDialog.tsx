import { useState } from "react";
import {
  Autocomplete,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Grid,
  TextField,
} from "@mui/material";
import type { RoomAssignmentProps } from "../../../types/roomAssignment";
import { Save as SaveIcon } from "@mui/icons-material";
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import type { Dayjs } from "dayjs";
import dayjs from "dayjs";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
interface AutocompleteProps {
  label?: string;
  value?: string;
}
export interface EditDialogProps {
  handleUpdate: (data: RoomAssignmentProps) => void;
  open: boolean;
  data: RoomAssignmentProps | null;
  onClose: () => void;
  patientOptions: AutocompleteProps[] | undefined;
  staffOptions: AutocompleteProps[] | undefined;
  roomOptions: AutocompleteProps[] | undefined;
}

const EditDialog: React.FC<EditDialogProps> = (props) => {
  const {
    handleUpdate,
    onClose,
    data,
    open,
    patientOptions,
    staffOptions,
    roomOptions,
  } = props;
  if (!data) return;
  const initialState = {
    _id: data._id,
    patient: typeof data.patient === "object" ? data.patient._id : data.patient,
    staff: typeof data.staff === "object" ? data.staff._id : data.staff,
    room: typeof data.room === "object" ? data.room._id : data.room,
    startDate: dayjs(data.startDate),
    endDate: dayjs(data.endDate),
  };
  const [formEdit, setFormEdit] = useState<RoomAssignmentProps>(initialState);
  const [selectedPatient, setSelectedPatient] =
    useState<AutocompleteProps | null>({
      label: typeof data.patient === "object" ? data.patient.name : "",
      value: typeof data.patient === "object" ? data.patient._id : "",
    });
  const [selectedStaff, setSelectedStaff] = useState<AutocompleteProps | null>({
    label: typeof data.staff === "object" ? data.staff.name : "",
    value: typeof data.staff === "object" ? data.staff._id : "",
  });
  const [selectedRoom, setSelectedRoom] = useState<AutocompleteProps | null>({
    label: typeof data.room === "object" ? data.room.name : "",
    value: typeof data.room === "object" ? data.room._id : "",
  });
  return (
    <Dialog onClose={onClose} open={open} fullWidth maxWidth="md">
      <DialogTitle>
        Edit Room Assignment{" "}
        {typeof data.patient === "object" && data.patient.name}
      </DialogTitle>
      <DialogContent
        sx={{
          display: "flex",
          flexDirection: "column",
          paddingTop: "20px !important",
          gap: "10px",
        }}
      >
        <Autocomplete
          size="small"
          disablePortal
          options={patientOptions ? patientOptions : []}
          renderInput={(params) => (
            <TextField
              {...params}
              label="Patient"
              variant="outlined"
              size="small"
              sx={{
                "& label": {
                  color: "primary.main", // Uses theme.palette.primary.main
                },
              }}
            />
          )}
          renderOption={(props, option, index) => {
            const key = `patient-${index}-${option.value}`;
            return (
              <li {...props} key={key}>
                {option.label}
              </li>
            );
          }}
          value={selectedPatient}
          onChange={(_, newValue) => {
            {
              setSelectedPatient({
                label: newValue?.label ?? "",
                value: newValue?.value ?? "",
              });
              setFormEdit(
                (prev): RoomAssignmentProps => ({
                  ...prev,
                  patient: newValue?.value ?? "",
                })
              );
            }
          }}
        />
        <Autocomplete
          size="small"
          disablePortal
          options={staffOptions ? staffOptions : []}
          renderInput={(params) => (
            <TextField
              {...params}
              label="Staff"
              variant="outlined"
              size="small"
              sx={{
                "& label": {
                  color: "primary.main", // Uses theme.palette.primary.main
                },
              }}
            />
          )}
          renderOption={(props, option, index) => {
            const key = `staff-${index}-${option.value}`;
            return (
              <li {...props} key={key}>
                {option.label}
              </li>
            );
          }}
          value={selectedStaff}
          onChange={(_, newValue) => {
            {
              setSelectedStaff({
                label: newValue?.label ?? "",
                value: newValue?.value ?? "",
              });
              setFormEdit(
                (prev): RoomAssignmentProps => ({
                  ...prev,
                  staff: newValue?.value ?? "",
                })
              );
            }
          }}
        />
        <Autocomplete
          size="small"
          disablePortal
          options={roomOptions ? roomOptions : []}
          renderInput={(params) => (
            <TextField
              {...params}
              label="Room"
              variant="outlined"
              size="small"
              sx={{
                "& label": {
                  color: "primary.main", // Uses theme.palette.primary.main
                },
              }}
            />
          )}
          renderOption={(props, option, index) => {
            const key = `room-${index}-${option.value}`;
            return (
              <li {...props} key={key}>
                {option.label}
              </li>
            );
          }}
          value={selectedRoom}
          onChange={(_, newValue) => {
            {
              setSelectedRoom({
                label: newValue?.label ?? "",
                value: newValue?.value ?? "",
              });
              setFormEdit(
                (prev): RoomAssignmentProps => ({
                  ...prev,
                  room: newValue?.value ?? "",
                })
              );
            }
          }}
        />
        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <Grid container spacing={2}>
            <Grid size={6}>
              <DatePicker
                label="Start Date"
                slotProps={{
                  textField: {
                    color: "primary", // This applies the theme color
                    size: "small", // Optional: match height
                    variant: "outlined", // Optional: match style
                    fullWidth: true,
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
                value={formEdit.startDate}
                onChange={(newValue: Dayjs | null) =>
                  setFormEdit((prev) => ({
                    ...prev,
                    startDate: newValue ?? dayjs(),
                  }))
                }
              />
            </Grid>
            <Grid size={6}>
              <DatePicker
                label="End Date"
                slotProps={{
                  textField: {
                    color: "primary", // This applies the theme color
                    size: "small", // Optional: match height
                    variant: "outlined", // Optional: match style
                    fullWidth: true,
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
                value={formEdit.endDate}
                onChange={(newValue: Dayjs | null) =>
                  setFormEdit((prev) => ({
                    ...prev,
                    endDate: newValue ?? dayjs(),
                  }))
                }
              />
            </Grid>
          </Grid>
        </LocalizationProvider>
      </DialogContent>
      <DialogActions sx={{ padding: "20px 24px" }}>
        <Button
          variant="contained"
          color="inherit"
          onClick={() => {
            onClose();
          }}
        >
          Cancel
        </Button>
        <Button
          variant="contained"
          loadingPosition="start"
          startIcon={<SaveIcon />}
          onClick={() => {
            handleUpdate(formEdit);
            onClose();
          }}
        >
          Save
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default EditDialog;
