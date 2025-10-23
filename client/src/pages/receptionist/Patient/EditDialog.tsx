import { useState } from "react";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  FormControlLabel,
  FormLabel,
  Radio,
  RadioGroup,
  TextField,
} from "@mui/material";
import type { PatientProps } from "../../../types/patient";
import { Save as SaveIcon } from "@mui/icons-material";
import { useThemeContext } from "../../../theme/ThemeContextProvider";
import dayjs, { Dayjs } from "dayjs";
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
export interface EditDialogProps {
  handleUpdate: (dept: PatientProps) => void;
  open: boolean;
  data: PatientProps | null;
  onClose: () => void;
}

const EditDialog: React.FC<EditDialogProps> = (props) => {
  const { theme } = useThemeContext();
  const { handleUpdate, onClose, data, open } = props;
  if (!data) return;
  const initialState = {
    _id: data._id,
    name: data.name,
    personalId: data.personalId,
    DOB: dayjs(data.DOB),
    gender: data.gender,
    contact: data.contact,
    emergencyContact: data.emergencyContact,
  };
  const [formEdit, setFormEdit] = useState<PatientProps>(initialState);
  return (
    <Dialog onClose={onClose} open={open} fullWidth maxWidth="md">
      <DialogTitle>Edit patient {data?.name}</DialogTitle>
      <DialogContent
        sx={{
          display: "flex",
          flexDirection: "column",
          paddingTop: "20px !important",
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
          value={formEdit.name}
          onChange={(e) =>
            setFormEdit((prev) => ({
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
          value={formEdit.personalId}
          onChange={(e) =>
            setFormEdit((prev) => ({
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
            value={formEdit.DOB}
            onChange={(newValue: Dayjs | null) =>
              setFormEdit((prev) => ({
                ...prev,
                DOB: newValue ?? dayjs(),
              }))
            }
          />
        </LocalizationProvider>
        <FormControl>
          <FormLabel id="demo-row-radio-buttons-group-label">Gender</FormLabel>
          <RadioGroup row aria-labelledby="type">
            <FormControlLabel
              value="M"
              control={
                <Radio
                  size="small"
                  checked={formEdit.gender === "M"}
                  onChange={() =>
                    setFormEdit((prev) => ({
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
                  checked={formEdit.gender === "F"}
                  onChange={() =>
                    setFormEdit((prev) => ({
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
          value={formEdit.contact}
          onChange={(e) =>
            setFormEdit((prev) => ({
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
          value={formEdit.emergencyContact}
          onChange={(e) =>
            setFormEdit((prev) => ({
              ...prev,
              emergencyContact: e.target.value,
            }))
          }
        />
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
