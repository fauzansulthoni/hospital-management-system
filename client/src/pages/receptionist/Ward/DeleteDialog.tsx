import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Typography,
} from "@mui/material";
import PageContentWrapper from "../../../components/layout/starter/Page/PageContentWrapper";
import type { RoomAssignmentProps } from "../../../types/roomAssignment";

export interface DeleteDialogProps {
  handleDelete: (dept: RoomAssignmentProps) => void;
  open: boolean;
  data: RoomAssignmentProps | null;
  onClose: () => void;
}

const DeleteDialog: React.FC<DeleteDialogProps> = (props) => {
  const { handleDelete, onClose, data, open } = props;
  if (!data) return;
  return (
    <Dialog onClose={onClose} open={open}>
      <PageContentWrapper>
        <DialogTitle>
          Delete room assigment for{" "}
          {typeof data.patient === "object" && data.patient.name}
        </DialogTitle>
      </PageContentWrapper>
      <DialogContent>
        <Typography>
          Are you sure want to delete{" "}
          {typeof data.patient === "object" && data.patient.name} room
          assigment?
        </Typography>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} variant="contained" color="inherit" autoFocus>
          Cancel
        </Button>
        <Button
          variant="contained"
          color="error"
          onClick={() => {
            handleDelete(data);
            onClose();
          }}
        >
          Delete
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default DeleteDialog;
