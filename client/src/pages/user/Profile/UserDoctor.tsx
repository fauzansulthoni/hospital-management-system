import {
  Box,
  Button,
  Chip,
  FormControl,
  FormControlLabel,
  InputLabel,
  MenuItem,
  Paper,
  Radio,
  RadioGroup,
  Select,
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
import type { DepartmentProps } from "../../../types/department";
import { getAllDepartments } from "../../../store/departmentSlice";
import { updateDoctor } from "../../../store/doctorSlice";

const initialState = {
  name: "",
  email: "",
  personalId: "",
  gender: "M",
  speciality: "",
  department: "",
  contact: "",
};

const UserDoctor = () => {
  const [editMode, setEditMode] = useState(false);
  const dispatch = useAppDispatch();
  useEffect(() => {
    dispatch(getAllDepartments());
  }, [editMode]);
  const departments = useAppSelector(
    (state) => state.department.departmentList
  );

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
  const [formData, setFormData] = useState(initialState);
  useEffect(() => {
    const editData = {
      name: userRole?.name ?? "",
      email: userAccount?.email ?? "",
      personalId: userRole?.personalId ?? "",
      gender: userRole?.gender ?? "M",
      speciality: userRole?.speciality ?? "",
      department:
        typeof userRole?.department === "object"
          ? userRole?.department?._id ?? ""
          : userRole?.department ?? "",
      contact: userRole?.contact ?? "",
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
      updateDoctor({
        _id: userRole?._id,
        name: formData.name,
        personalId: formData.personalId,
        gender: formData.gender,
        speciality: formData.speciality,
        department: formData.department,
        contact: formData.contact,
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
                    <strong>Speciality</strong>
                  </TableCell>
                  <TableCell>
                    {editMode ? (
                      <TextField
                        label="Speciality"
                        slotProps={{
                          inputLabel: {
                            sx: {
                              color: "primary.main",
                            },
                          },
                        }}
                        size="small"
                        value={formData.speciality}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            speciality: e.target.value,
                          }))
                        }
                      />
                    ) : (
                      userWithRole.userRole.speciality
                    )}
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell component="th" sx={{ width: "fit-content" }}>
                    <strong>Department</strong>
                  </TableCell>
                  <TableCell>
                    {editMode ? (
                      <FormControl sx={{ minWidth: "240px" }}>
                        <InputLabel
                          size="small"
                          sx={{
                            color: "primary.main",
                          }}
                          htmlFor="department"
                        >
                          Department
                        </InputLabel>
                        <Select
                          size="small"
                          id="department"
                          value={formData.department}
                          label="Department"
                          onChange={(e) =>
                            setFormData((prev) => ({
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
                    ) : userWithRole.userRole.department &&
                      typeof userWithRole.userRole.department === "object" ? (
                      userWithRole.userRole.department?.department
                    ) : (
                      ""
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

export default UserDoctor;
