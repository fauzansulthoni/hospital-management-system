import {
  Box,
  Button,
  Chip,
  FormControl,
  FormControlLabel,
  Paper,
  Radio,
  RadioGroup,
  Table,
  TableBody,
  TableCell,
  TableRow,
  TextField,
} from "@mui/material";
import PageContentWrapper from "../../../components/layout/starter/Page/PageContentWrapper";
import PageContentWrapperContent from "../../../components/layout/starter/Page/PageContentWrapperContent";
import { useAppDispatch, useAppSelector } from "../../../store/hooks";
import { useEffect, useState } from "react";
import { getUserWithRole, updateUser } from "../../../store/userSlice";
import { Edit, Female, Male, Save } from "@mui/icons-material";
import dayjs, { Dayjs } from "dayjs";
import { updatePatient } from "../../../store/patientSlice";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
type EditData = {
  name: string;
  email: string;
  personalId: string;
  DOB: Dayjs;
  gender: string;
  contact: string;
  emergencyContact: string;
};
const initialState = {
  name: "",
  email: "",
  personalId: "",
  DOB: dayjs(),
  gender: "M",
  contact: "",
  emergencyContact: "",
};

const UserPatient = () => {
  const [editMode, setEditMode] = useState(false);
  const dispatch = useAppDispatch();
  const toggleEditMode = () => {
    setEditMode((prev) => !prev);
  };
  const handleEditMode = () => {
    toggleEditMode();
  };
  const { user } = useAppSelector((state) => state.auth);
  const { userWithRole } = useAppSelector((state) => state.user);
  useEffect(() => {
    if (user !== undefined && user !== null) {
      dispatch(getUserWithRole(user.id));
    }
  }, [user, editMode]);

  const { userAccount, userRole } = userWithRole;
  const [formData, setFormData] = useState<EditData>(initialState);
  useEffect(() => {
    const editData = {
      name: userRole?.name ?? "",
      email: userAccount?.email ?? "",
      personalId: userRole?.personalId ?? "",
      DOB: userRole?.DOB ? dayjs(userRole.DOB) : dayjs(),
      gender: userRole?.gender ?? "M",
      contact: userRole?.contact ?? "",
      emergencyContact: userRole?.emergencyContact ?? "",
    };
    setFormData(editData);
  }, [editMode]);

  const handleSave = () => {
    dispatch(
      updateUser({
        _id: userAccount?._id ?? "",
        name: formData.name,
        email: formData.email,
      })
    );
    dispatch(
      updatePatient({
        _id: userRole?._id,
        name: formData.name,
        personalId: formData.personalId,
        DOB: formData.DOB,
        gender: formData.gender,
        contact: formData.contact,
        emergencyContact: formData.emergencyContact,
      })
    );
    toggleEditMode();
  };
  return (
    <PageContentWrapper>
      <Paper sx={{ width: "100%", overflow: "hidden" }}>
        <PageContentWrapperContent>
          <Box
            sx={{
              paddingBottom: 1,
              display: "flex",
              justifyContent: "end",
              gap: 2,
              borderBottom: "1px solid black",
            }}
          >
            {editMode && (
              <Button
                startIcon={<Save />}
                variant="contained"
                color="primary"
                onClick={handleSave}
              >
                Save
              </Button>
            )}

            <Button
              startIcon={<Edit />}
              variant="contained"
              color="warning"
              onClick={handleEditMode}
            >
              Edit Data
            </Button>
          </Box>
          <Table sx={{ tableLayout: "auto" }}>
            {userWithRole &&
            userWithRole.userAccount &&
            userWithRole.userRole ? (
              <TableBody>
                <TableRow>
                  <TableCell component="th" sx={{ width: "fit-content" }}>
                    <strong>Name</strong>
                  </TableCell>
                  <TableCell>
                    {editMode ? (
                      <TextField
                        label="Name"
                        slotProps={{
                          inputLabel: {
                            sx: {
                              color: "primary.main",
                            },
                          },
                        }}
                        size="small"
                        value={formData.name}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            name: e.target.value,
                          }))
                        }
                      />
                    ) : (
                      userWithRole.userAccount.name
                    )}
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell component="th" sx={{ width: "fit-content" }}>
                    <strong>User ID</strong>
                  </TableCell>
                  <TableCell>{userWithRole.userAccount._id}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell component="th" sx={{ width: "fit-content" }}>
                    <strong>Email</strong>
                  </TableCell>
                  <TableCell>
                    {editMode ? (
                      <TextField
                        label="Email"
                        slotProps={{
                          inputLabel: {
                            sx: {
                              color: "primary.main",
                            },
                          },
                        }}
                        size="small"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            email: e.target.value,
                          }))
                        }
                      />
                    ) : (
                      userWithRole.userAccount.email
                    )}
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell component="th" sx={{ width: "fit-content" }}>
                    <strong>Role</strong>
                  </TableCell>
                  <TableCell>{userWithRole.userAccount.role}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell component="th" sx={{ width: "fit-content" }}>
                    <strong>User Role ID</strong>
                  </TableCell>
                  <TableCell>{userWithRole.userRole._id}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell component="th" sx={{ width: "fit-content" }}>
                    <strong>Name in User Role</strong>
                  </TableCell>
                  <TableCell>{userWithRole.userRole.name}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell component="th" sx={{ width: "fit-content" }}>
                    <strong>Personal ID</strong>
                  </TableCell>
                  <TableCell>
                    {editMode ? (
                      <TextField
                        label="Personal Id"
                        slotProps={{
                          inputLabel: {
                            sx: {
                              color: "primary.main",
                            },
                          },
                        }}
                        size="small"
                        value={formData.personalId}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            personalId: e.target.value,
                          }))
                        }
                      />
                    ) : (
                      userWithRole.userRole.personalId
                    )}
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell component="th" sx={{ width: "fit-content" }}>
                    <strong>DOB</strong>
                  </TableCell>
                  <TableCell>
                    {editMode ? (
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
                          value={formData.DOB}
                          onChange={(newValue: Dayjs | null) =>
                            setFormData((prev) => ({
                              ...prev,
                              DOB: newValue ?? dayjs(),
                            }))
                          }
                        />
                      </LocalizationProvider>
                    ) : (
                      userWithRole.userRole.speciality
                    )}
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell component="th" sx={{ width: "fit-content" }}>
                    <strong>Gender</strong>
                  </TableCell>
                  <TableCell>
                    {editMode ? (
                      <FormControl>
                        <RadioGroup row aria-labelledby="type">
                          <FormControlLabel
                            value="M"
                            control={
                              <Radio
                                size="small"
                                checked={formData.gender === "M"}
                                onChange={() =>
                                  setFormData((prev) => ({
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
                                checked={formData.gender === "F"}
                                onChange={() =>
                                  setFormData((prev) => ({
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
                    ) : (
                      <Chip
                        icon={
                          userWithRole.userRole.gender === "M" ? (
                            <Male />
                          ) : (
                            <Female />
                          )
                        }
                        label={
                          userWithRole.userRole.gender === "M"
                            ? "Male"
                            : "Female"
                        }
                        color={
                          userWithRole.userRole.gender === "M"
                            ? "primary"
                            : "error"
                        }
                        variant="outlined"
                      />
                    )}
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell component="th" sx={{ width: "fit-content" }}>
                    <strong>Contact</strong>
                  </TableCell>
                  <TableCell>
                    {editMode ? (
                      <TextField
                        label="Contact"
                        slotProps={{
                          inputLabel: {
                            sx: {
                              color: "primary.main",
                            },
                          },
                        }}
                        size="small"
                        value={formData.contact}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            contact: e.target.value,
                          }))
                        }
                      />
                    ) : (
                      userWithRole.userRole.contact
                    )}
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell component="th" sx={{ width: "fit-content" }}>
                    <strong>Emergency Contact</strong>
                  </TableCell>
                  <TableCell>
                    {editMode ? (
                      <TextField
                        label="Emergency Contact"
                        slotProps={{
                          inputLabel: {
                            sx: {
                              color: "primary.main",
                            },
                          },
                        }}
                        size="small"
                        value={formData.emergencyContact}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            emergencyContact: e.target.value,
                          }))
                        }
                      />
                    ) : (
                      userWithRole.userRole.emergencyContact
                    )}
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell component="th" sx={{ width: "fit-content" }}>
                    <strong>Created At</strong>
                  </TableCell>
                  <TableCell>
                    {userWithRole.userRole.createdAt &&
                      new Date(
                        userWithRole.userRole.createdAt
                      ).toLocaleDateString()}
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell component="th" sx={{ width: "fit-content" }}>
                    <strong>Updated At</strong>
                  </TableCell>
                  <TableCell>
                    {userWithRole.userRole.updatedAt &&
                      new Date(
                        userWithRole.userRole.updatedAt
                      ).toLocaleDateString()}
                  </TableCell>
                </TableRow>
              </TableBody>
            ) : (
              <TableBody>
                <TableRow>
                  <TableCell>
                    The data has not fully loaded/something wrong with the user
                    query
                  </TableCell>
                </TableRow>
              </TableBody>
            )}
          </Table>
        </PageContentWrapperContent>
      </Paper>
    </PageContentWrapper>
  );
};

export default UserPatient;
