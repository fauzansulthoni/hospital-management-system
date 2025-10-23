import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Typography,
} from "@mui/material";
import PageContentWrapper from "../../../components/layout/starter/Page/PageContentWrapper";
import type { PatientProps } from "../../../types/patient";

export interface DeleteDialogProps {
  handleDelete: (dept: PatientProps) => void;
  open: boolean;
  data: PatientProps | null;
  onClose: () => void;
}

const DeleteDialog: React.FC<DeleteDialogProps> = (props) => {
  const { handleDelete, onClose, data, open } = props;
  if (!data) return;
  return (
    <Dialog onClose={onClose} open={open}>
      <PageContentWrapper>
        <DialogTitle>Delete patient {data?.name}</DialogTitle>
      </PageContentWrapper>
      <DialogContent>
        <Typography>
          Are you sure want to delete patient with name {data?.name}?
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
