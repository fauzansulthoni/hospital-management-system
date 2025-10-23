import {
  Autocomplete,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
} from "@mui/material";
import { Save as SaveIcon } from "@mui/icons-material";
import { useEffect, useState } from "react";
import { RoleArray } from "../../../config/roles";
import { getAllStaffs } from "../../../store/staffSlice";
import { useAppDispatch } from "../../../store/hooks";
import { getAllPatients } from "../../../store/patientSlice";
import { getAllDoctors } from "../../../store/doctorSlice";

interface UserProps {
  _id?: string;
  name: string;
  email: string;
  role: string;
  userRoleId: string;
  photo: string;
}
interface EditDialogProps {
  handleUpdate: (data: UserProps) => void;
  open: boolean;
  data: UserProps | null;
  onClose: () => void;
}

interface AutocompleteProps {
  label: string;
  value: string;
}

const EditDialog: React.FC<EditDialogProps> = (props) => {
  const { handleUpdate, onClose, data, open } = props;
  if (!data) return null;

  const [userOptions, setUserOptions] = useState<
    { label: string; value: string }[]
  >([]);

  const dispatch = useAppDispatch();
  const handleUserOptions = (role: string) => {
    switch (role) {
      case "admin":
        return dispatch(getAllStaffs()).then((action) => {
          setUserOptions(
            action.payload.data.map((userOption: any) => ({
              label: userOption.name,
              value: userOption._id,
            }))
          );
          const matchedUser = action.payload.data.find(
            (userOption: any) => userOption._id === data.userRoleId
          );

          setSelectedUser(
            matchedUser
              ? { label: matchedUser.name, value: matchedUser._id }
              : null
          );
        });
      case "doctor":
        return dispatch(getAllDoctors()).then((action) => {
          setUserOptions(
            action.payload.data.map((userOption: any) => ({
              label: userOption.name,
              value: userOption._id,
            }))
          );
          const matchedUser = action.payload.data.find(
            (userOption: any) => userOption._id === data.userRoleId
          );

          setSelectedUser(
            matchedUser
              ? { label: matchedUser.name, value: matchedUser._id }
              : null
          );
        });
      case "patient":
        return dispatch(getAllPatients()).then((action) => {
          setUserOptions(
            action.payload.data.map((userOption: any) => ({
              label: userOption.name,
              value: userOption._id,
            }))
          );
          const matchedUser = action.payload.data.find(
            (userOption: any) => userOption._id === data.userRoleId
          );

          setSelectedUser(
            matchedUser
              ? { label: matchedUser.name, value: matchedUser._id }
              : null
          );
        });
      case "receptionist":
        return dispatch(getAllStaffs()).then((action) => {
          setUserOptions(
            action.payload.data.map((userOption: any) => ({
              label: userOption.name,
              value: userOption._id,
            }))
          );
          const matchedUser = action.payload.data.find(
            (userOption: any) => userOption._id === data.userRoleId
          );

          setSelectedUser(
            matchedUser
              ? { label: matchedUser.name, value: matchedUser._id }
              : null
          );
        });
      case "pharmachist":
        return dispatch(getAllStaffs()).then((action) => {
          setUserOptions(
            action.payload.data.map((userOption: any) => ({
              label: userOption.name,
              value: userOption._id,
            }))
          );
          const matchedUser = action.payload.data.find(
            (userOption: any) => userOption._id === data.userRoleId
          );

          setSelectedUser(
            matchedUser
              ? { label: matchedUser.name, value: matchedUser._id }
              : null
          );
        });
    }
  };
  const [formEdit, setFormEdit] = useState<UserProps>({ ...data });

  const handleChangeRole = (e: any) => {
    setFormEdit((prev) => ({
      ...prev,
      role: e.target.value as string,
    }));
  };

  useEffect(() => {
    handleUserOptions(formEdit.role);
  }, [formEdit.role]);

  const [selectedUser, setSelectedUser] = useState<AutocompleteProps | null>(
    null
  );

  //   const { theme } = useThemeContext();
  //   const fullScreen = useMediaQuery(theme.breakpoints.down("md"));
  return (
    <Dialog
      //   fullScreen={fullScreen}
      onClose={onClose}
      open={open}
      fullWidth
      maxWidth="md"
    >
      <DialogTitle>Edit doctor {data?.name}</DialogTitle>
      <DialogContent
        sx={{
          display: "flex",
          flexDirection: "column",
          paddingTop: "20px !important",
          gap: "10px",
        }}
      >
        <FormControl fullWidth>
          <InputLabel
            size="small"
            sx={{
              color: "primary.main",
            }}
            id="role-label"
          >
            Role
          </InputLabel>
          <Select
            size="small"
            labelId="role-label"
            id="role-select"
            value={formEdit.role === "user" ? "" : formEdit.role}
            label="Role"
            onChange={handleChangeRole}
          >
            {RoleArray.map((item: string, index) => (
              <MenuItem value={item} key={index}>
                {item}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <Autocomplete
          size="small"
          disablePortal
          options={userOptions ?? []}
          value={selectedUser}
          //   getOptionLabel={(option: { label: string; value: string }) =>
          //     option.label
          //   }
          renderInput={(params) => (
            <TextField
              {...params}
              label={formEdit.role}
              variant="outlined"
              size="small"
              sx={{
                "& label": {
                  color: "primary.main",
                },
              }}
            />
          )}
          renderOption={(props, option, index) => {
            const key = `user-${index}-${option.value}`;
            return (
              <li {...props} key={key}>
                {option.label}
              </li>
            );
          }}
          onChange={(_e, newValue) => {
            setSelectedUser({
              label: newValue?.label ?? "",
              value: newValue?.value ?? "",
            });
            setFormEdit((prev) => ({
              ...prev,
              userRoleId: newValue?.value ?? "",
            }));
          }}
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
