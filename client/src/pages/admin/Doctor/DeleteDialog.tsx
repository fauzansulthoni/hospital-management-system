import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Typography,
} from "@mui/material";
import PageContentWrapper from "../../../components/layout/starter/Page/PageContentWrapper";
import type { DoctorProps } from "../../../types/doctor";

export interface DeleteDialogProps {
  handleDelete: (dept: DoctorProps) => void;
  open: boolean;
  data: DoctorProps | null;
  onClose: () => void;
}

const DeleteDialog: React.FC<DeleteDialogProps> = (props) => {
  const { handleDelete, onClose, data, open } = props;
  if (!data) return;
  return (
    <Dialog onClose={onClose} open={open}>
      <PageContentWrapper>
        <DialogTitle>Delete doctor {data?.name}</DialogTitle>
      </PageContentWrapper>
      <DialogContent>
        <Typography>
          Are you sure want to delete doctor with name {data?.name}?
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
