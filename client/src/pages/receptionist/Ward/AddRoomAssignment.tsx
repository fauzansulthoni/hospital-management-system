import React from "react";
import PageContentWrapper from "../../../components/layout/starter/Page/PageContentWrapper";
import PageContentWrapperHeader from "../../../components/layout/starter/Page/PageContentWrapperHeader";
import PageContentWrapperContent from "../../../components/layout/starter/Page/PageContentWrapperContent";
import {
  Autocomplete,
  Box,
  Button,
  CardActions,
  Grid,
  TextField,
} from "@mui/material";
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs, { Dayjs } from "dayjs";
import type { RoomAssignmentProps } from "../../../types/roomAssignment";
import { Save as SaveIcon } from "@mui/icons-material";

interface AutocompleteProps {
  label: string;
  value: string;
}
interface AddRoomAssignmentProps {
  formData: RoomAssignmentProps;
  setFormData: React.Dispatch<React.SetStateAction<RoomAssignmentProps>>;
  patientOptions: AutocompleteProps[] | undefined;
  staffOptions: AutocompleteProps[] | undefined;
  roomOptions: AutocompleteProps[] | undefined;
  handleAddRoomAssignment: (formData: RoomAssignmentProps) => void;
}
const AddRoomAssignment = (props: AddRoomAssignmentProps) => {
  const {
    formData,
    setFormData,
    patientOptions,
    staffOptions,
    roomOptions,
    handleAddRoomAssignment,
  } = props;
  return (
    <PageContentWrapper>
      <PageContentWrapperHeader>
        Add new room assignment
      </PageContentWrapperHeader>
      <PageContentWrapperContent>
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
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
            onChange={(_e, newValue) => {
              {
                setFormData(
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
            onChange={(_e, newValue) => {
              {
                setFormData(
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
            onChange={(_e, newValue) => {
              {
                setFormData(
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
                  value={formData.startDate}
                  onChange={(newValue: Dayjs | null) =>
                    setFormData((prev) => ({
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
                  value={formData.endDate}
                  onChange={(newValue: Dayjs | null) =>
                    setFormData((prev) => ({
                      ...prev,
                      endDate: newValue ?? dayjs(),
                    }))
                  }
                />
              </Grid>
            </Grid>
          </LocalizationProvider>
        </Box>
      </PageContentWrapperContent>
      <CardActions sx={{ padding: "20px 24px" }}>
        <Button variant="contained" color="inherit">
          Reset
        </Button>
        <Button
          onClick={() => {
            handleAddRoomAssignment(formData);
          }}
          loadingPosition="start"
          startIcon={<SaveIcon />}
          variant="contained"
        >
          Save
        </Button>
      </CardActions>
    </PageContentWrapper>
  );
};

export default AddRoomAssignment;
