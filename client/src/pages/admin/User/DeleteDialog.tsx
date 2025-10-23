import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Typography,
} from "@mui/material";
import PageContentWrapper from "../../../components/layout/starter/Page/PageContentWrapper";

interface UserProps {
  _id?: string;
  name: string;
  email: string;
  role: string;
  userRoleId: string;
  photo: string;
}
export interface DeleteDialogProps {
  handleDelete: (dept: UserProps) => void;
  open: boolean;
  data: UserProps | null;
  onClose: () => void;
}

const DeleteDialog: React.FC<DeleteDialogProps> = (props) => {
  const { handleDelete, onClose, data, open } = props;
  if (!data) return;
  return (
    <Dialog maxWidth={"sm"} fullWidth onClose={onClose} open={open}>
      <PageContentWrapper>
        <DialogTitle>Delete user {data?.name}</DialogTitle>
      </PageContentWrapper>
      <DialogContent>
        <Typography>
          Are you sure want to delete user with name {data?.name}?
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
