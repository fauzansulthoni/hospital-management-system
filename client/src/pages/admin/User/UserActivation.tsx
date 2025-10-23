import PageHeader from "../../../components/layout/starter/Page/PageHeader";
import PageContentWrapper from "../../../components/layout/starter/Page/PageContentWrapper";
import { useAppDispatch, useAppSelector } from "../../../store/hooks";
import {
  Box,
  Button,
  Grid,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  TableSortLabel,
} from "@mui/material";
import { startTransition, useEffect, useOptimistic, useState } from "react";
import {
  deleteUser,
  getFilteredUsers,
  updateUser,
} from "../../../store/userSlice";
import { DeleteOutline, Edit } from "@mui/icons-material";
import DeleteDialog from "./DeleteDialog";
import type { SnackbarCustomProps } from "../../../components/ui/SnackbarCustom";
import SnackbarCustom from "../../../components/ui/SnackbarCustom";
import EditDialog from "./EditDialog";
const UserActivation = () => {
  //   const { user } = useAppSelector((state) => state.auth);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const handleChangePage = (_event: unknown, newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };

  const dispatch = useAppDispatch();
  const initialFilter = {
    page: page + 1,
    limit: rowsPerPage,
    sort: [{ field: "createdAt", order: "asc" }],
  };
  interface UserProps {
    _id?: string;
    name: string;
    email: string;
    role: string;
    userRoleId: string;
    photo: string;
  }

  const [filter, setFilter] = useState(initialFilter);
  interface UserPropsWithAdditional extends UserProps {
    rowIndex?: number;
  }
  type fetchedUsersType = {
    items: UserPropsWithAdditional[];
    total: number;
  };
  const fetchedUsers: fetchedUsersType = useAppSelector(
    (state) => state.user.userListFiltered
  );

  type UserOptimisticAction =
    | { type: "add"; payload: UserPropsWithAdditional }
    | { type: "update"; payload: Partial<UserPropsWithAdditional> }
    | { type: "delete"; payload: UserPropsWithAdditional };
  const [optimisticUser, modifyOptimisticUser] = useOptimistic(
    fetchedUsers.items,
    (state, action: UserOptimisticAction) => {
      switch (action.type) {
        case "add":
          return [...state, action.payload];
        case "update":
          return state.map((user) =>
            user._id === action.payload._id
              ? { ...user, ...action.payload }
              : user
          );
        case "delete":
          return state.filter((user) => user._id !== action.payload._id);
      }
    }
  );

  // const isLoadingUser = useAppSelector((state) => state.user.isLoading);

  useEffect(() => {
    dispatch(getFilteredUsers(filter));
  }, [dispatch, filter]);

  const handleSort = (field: keyof UserProps | "createdAt") => {
    setFilter((prev) => {
      const existing = prev.sort.find((s) => s.field === field);
      const newOrder = existing?.order === "asc" ? "desc" : "asc";

      const updatedSort = [
        { field, order: newOrder },
        ...prev.sort.filter((s) => s.field !== field),
      ];

      return { ...prev, sort: updatedSort };
    });
  };
  const getSortDirection = (field: string): "asc" | "desc" => {
    const found = filter.sort.find((s) => s.field === field);
    return found?.order === "desc" ? "desc" : "asc";
  };
  const [snackbarState, setSnackbarState] = useState<SnackbarCustomProps>({
    open: false,
    severity: "success",
    onClose: () => setSnackbarState((prev) => ({ ...prev, open: false })),
    anchorOrigin: {
      horizontal: "right",
      vertical: "top",
    },
    autoHideDuration: 4000,
    variant: "filled",
    message: "Message:...",
  });
  const handleUpdateUser = async (updatedUser: UserProps) => {
    dispatch(updateUser(updatedUser)).then((action) => {
      setSnackbarState((prev) => ({
        ...prev,
        message: action.payload.message,
        severity: action.payload.success ? "success" : "error",
        open: true,
      }));
    });
    startTransition(async () => {
      modifyOptimisticUser({
        type: "update",
        payload: updatedUser,
      });
    });
    dispatch(getFilteredUsers(filter));
  };
  const handleDeleteUser = async (deletedUser: UserProps) => {
    if (!deletedUser._id) return;
    dispatch(deleteUser(deletedUser._id?.toString())).then((action) =>
      setSnackbarState((prev) => ({
        ...prev,
        message: action.payload.message,
        severity: action.payload.success ? "success" : "error",
        open: true,
      }))
    );
    startTransition(async () => {
      modifyOptimisticUser({
        type: "delete",
        payload: deletedUser,
      });
    });
    dispatch(getFilteredUsers(filter));
  };

  const [editDialogState, setEditDialogState] = useState<{
    open: boolean;
    data: UserProps | null;
  }>({ open: false, data: null });
  const [deleteDialogState, setDeleteDialogState] = useState<{
    open: boolean;
    data: UserProps | null;
  }>({ open: false, data: null });
  const handleOpenDeleteDialog = (data: UserProps) =>
    setDeleteDialogState({ open: true, data });
  const handleCloseDeleteDialog = () =>
    setDeleteDialogState({ open: false, data: null });
  const handleOpenEditDialog = (data: UserProps) =>
    setEditDialogState({ open: true, data });
  const handleCloseEditDialog = () =>
    setEditDialogState({ open: false, data: null });

  return (
    <Grid container spacing={2}>
      <PageHeader>User Activation</PageHeader>
      {/* {isPending ? <Typography>Loading...</Typography> : null} */}
      <Grid container spacing={2} size={12}>
        <Grid size={{ xs: 12, md: 12, lg: 12 }}>
          <PageContentWrapper>
            <Paper sx={{ width: "100%", overflow: "hidden" }}>
              <TableContainer>
                <Table stickyHeader aria-label="sticky table">
                  <TableHead>
                    <TableRow>
                      <TableCell sx={{ width: 70 }}>
                        <TableSortLabel
                          active={
                            filter.sort[0].field === "createdAt" ? true : false
                          }
                          direction={getSortDirection("createdAt")}
                          onClick={() => handleSort("createdAt")}
                        >
                          No
                        </TableSortLabel>
                      </TableCell>
                      <TableCell>
                        <TableSortLabel
                          active={
                            filter.sort[0].field === "name" ? true : false
                          }
                          direction={getSortDirection("name")}
                          onClick={() => handleSort("name")}
                        >
                          Name
                        </TableSortLabel>
                      </TableCell>
                      <TableCell>
                        <TableSortLabel
                          active={
                            filter.sort[0].field === "email" ? true : false
                          }
                          direction={getSortDirection("email")}
                          onClick={() => handleSort("email")}
                        >
                          Email
                        </TableSortLabel>
                      </TableCell>
                      <TableCell>
                        <TableSortLabel
                          active={
                            filter.sort[0].field === "role" ? true : false
                          }
                          direction={getSortDirection("role")}
                          onClick={() => handleSort("role")}
                        >
                          Role
                        </TableSortLabel>
                      </TableCell>
                      <TableCell>Action</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {optimisticUser.map((user, index) => {
                      const num = user.rowIndex;
                      return (
                        <TableRow key={index} hover>
                          <TableCell sx={{ width: 70 }}>{num}</TableCell>
                          <TableCell>{user.name}</TableCell>
                          <TableCell>{user.email}</TableCell>
                          <TableCell>{user.role}</TableCell>
                          <TableCell>
                            <Box
                              sx={{
                                gap: 1,
                                display: "flex",
                              }}
                            >
                              <Button
                                variant="contained"
                                color="error"
                                size="small"
                                onClick={() => handleOpenDeleteDialog(user)}
                              >
                                <DeleteOutline />
                              </Button>
                              <Button
                                variant="contained"
                                color="info"
                                size="small"
                                onClick={() => handleOpenEditDialog(user)}
                              >
                                <Edit />
                              </Button>
                            </Box>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </TableContainer>
              <TablePagination
                rowsPerPageOptions={[10, 25, 100]}
                component="div"
                count={fetchedUsers.total}
                rowsPerPage={rowsPerPage}
                page={page}
                onPageChange={handleChangePage}
                onRowsPerPageChange={handleChangeRowsPerPage}
              />
            </Paper>
          </PageContentWrapper>
          <SnackbarCustom {...snackbarState} />
          <DeleteDialog
            handleDelete={handleDeleteUser}
            onClose={handleCloseDeleteDialog}
            data={deleteDialogState.data}
            open={deleteDialogState.open}
          />
          <EditDialog
            handleUpdate={handleUpdateUser}
            onClose={handleCloseEditDialog}
            data={editDialogState.data}
            open={editDialogState.open}
          />
        </Grid>
      </Grid>
    </Grid>
  );
};

export default UserActivation;
