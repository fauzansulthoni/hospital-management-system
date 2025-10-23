import { useState } from "react";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
} from "@mui/material";
import type { DepartmentProps } from "../../../types/department";
import { Save as SaveIcon } from "@mui/icons-material";
export interface EditDialogProps {
  handleUpdate: (dept: DepartmentProps) => void;
  open: boolean;
  data: DepartmentProps | null;
  onClose: () => void;
}

const EditDialog: React.FC<EditDialogProps> = (props) => {
  const { handleUpdate, onClose, data, open } = props;
  if (!data) return;
  const [formEdit, setFormEdit] = useState<DepartmentProps>({
    _id: data._id,
    department: data.department,
  });
  return (
    <Dialog onClose={onClose} open={open} maxWidth="md">
      <DialogTitle>Edit {data?.department} department</DialogTitle>
      <DialogContent
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: "10px",
        }}
      >
        <TextField
          label="Department Name"
          size="small"
          sx={{
            marginBlock: "10px",
          }}
          value={formEdit.department}
          onChange={(e) =>
            setFormEdit((prev) => ({ ...prev, department: e.target.value }))
          }
        />
      </DialogContent>
      <DialogActions sx={{ padding: "20px 24px" }}>
        <Button
          variant="contained"
          color="inherit"
          onClick={() => {
            setFormEdit({ _id: "", department: "" });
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
