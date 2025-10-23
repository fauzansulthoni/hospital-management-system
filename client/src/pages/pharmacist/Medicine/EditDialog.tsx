import { useState } from "react";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
} from "@mui/material";
import type { MedicineProps } from "../../../types/medicine";
import { Save as SaveIcon } from "@mui/icons-material";
import { useThemeContext } from "../../../theme/ThemeContextProvider";
import dayjs, { Dayjs } from "dayjs";
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
export interface EditDialogProps {
  handleUpdate: (dept: MedicineProps) => void;
  open: boolean;
  data: MedicineProps | null;
  onClose: () => void;
}

const EditDialog: React.FC<EditDialogProps> = (props) => {
  const { theme } = useThemeContext();
  const { handleUpdate, onClose, data, open } = props;
  if (!data) return;
  const initialState = {
    _id: data._id,
    name: data.name,
    dosage: data.dosage,
    expiry: dayjs(data.expiry),
    stock: data.stock,
  };
  const [formEdit, setFormEdit] = useState<MedicineProps>(initialState);
  return (
    <Dialog onClose={onClose} open={open} fullWidth maxWidth="md">
      <DialogTitle>Edit medicine {data?.name}</DialogTitle>
      <DialogContent
        sx={{
          display: "flex",
          flexDirection: "column",
          paddingTop: "20px !important",
          gap: "10px",
        }}
      >
        <TextField
          label="Medicine name"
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
          label="Dosage"
          slotProps={{
            inputLabel: {
              sx: {
                color: theme.palette.primary.main,
              },
            },
          }}
          size="small"
          value={formEdit.dosage}
          onChange={(e) =>
            setFormEdit((prev) => ({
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
            value={formEdit.expiry}
            onChange={(newValue: Dayjs | null) =>
              setFormEdit((prev) => ({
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
          value={formEdit.stock}
          onChange={(e) =>
            setFormEdit((prev) => ({
              ...prev,
              stock: parseInt(e.target.value),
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
