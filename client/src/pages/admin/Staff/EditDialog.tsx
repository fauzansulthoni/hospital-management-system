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
  InputLabel,
  MenuItem,
  Radio,
  RadioGroup,
  Select,
  TextField,
} from "@mui/material";
import type { StaffProps } from "../../../types/staff";
import { Save as SaveIcon } from "@mui/icons-material";
import { useThemeContext } from "../../../theme/ThemeContextProvider";
import type { DepartmentProps } from "../../../types/department";
export interface EditDialogProps {
  handleUpdate: (dept: StaffProps) => void;
  open: boolean;
  data: StaffProps | null;
  onClose: () => void;
  departments: DepartmentProps[];
}

const EditDialog: React.FC<EditDialogProps> = (props) => {
  const { theme } = useThemeContext();
  const { handleUpdate, onClose, data, open, departments } = props;
  if (!data) return;
  const initialState = {
    _id: data._id,
    name: data.name,
    personalId: data.personalId,
    gender: data.gender,
    department:
      typeof data.department === "object" && typeof data.department._id === "string"
        ? data.department._id
        : "",
    contact: data.contact,
  };
  const [formEdit, setFormEdit] = useState<StaffProps>(initialState);
  return (
    <Dialog onClose={onClose} open={open} fullWidth maxWidth="md">
      <DialogTitle>Edit staff {data?.name}</DialogTitle>
      <DialogContent
        sx={{
          display: "flex",
          flexDirection: "column",
          paddingTop: "20px !important",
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
        <FormControl>
          <FormLabel id="type">Gender</FormLabel>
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
            value={formEdit.department}
            label="Department"
            onChange={(e) =>
              setFormEdit((prev) => ({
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
          value={formEdit.contact}
          onChange={(e) =>
            setFormEdit((prev) => ({
              ...prev,
              contact: e.target.value,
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
