import { useEffect, useOptimistic, useState, useTransition } from "react";
import type { SnackbarCustomProps } from "../../../components/ui/SnackbarCustom";
import { useAppDispatch, useAppSelector } from "../../../store/hooks";
import { Grid } from "@mui/material";
import PageHeader from "../../../components/layout/starter/Page/PageHeader";
import SnackbarCustom from "../../../components/ui/SnackbarCustom";
import {
  addRoomAssignment,
  deleteRoomAssignment,
  getAllRoomAssignments,
  updateRoomAssignment,
} from "../../../store/roomAssignmentSlice";
// import AddRoomAssignment from "./AddRoomAssignment";
import dayjs from "dayjs";
import { getAllStaffs } from "../../../store/staffSlice";
import { getAllRooms } from "../../../store/roomSlice";
import { getAllPatients } from "../../../store/patientSlice";
import type { RoomAssignmentProps } from "../../../types/roomAssignment";
import AddRoomAssignment from "./AddRoomAssignment";
import RoomAssignmentTable from "./RoomAssignmentTable";
import EditDialog from "./EditDialog";
import DeleteDialog from "./DeleteDialog";
// import RoomAssignmentTable from "./RoomAssignmentTable";

// const EditDialog = lazy(() => import("./EditDialog"));
// const DeleteDialog = lazy(() => import("./DeleteDialog"));

const initialState = {
  patient: "",
  staff: "",
  room: "",
  startDate: dayjs(),
  endDate: dayjs(),
};
const Ward = () => {
  const dispatch = useAppDispatch();
  const fetchedRoomAssignments = useAppSelector(
    (state) => state.roomAssignment.roomAssignmentList
  );
  useEffect(() => {
    dispatch(getAllPatients());
    dispatch(getAllRooms());
    dispatch(getAllStaffs());
  }, [dispatch]);
  const patients = useAppSelector((state) => state.patient.patientList);
  const patientOptions = patients.map((patient) => ({
    label: patient.name ?? "",
    value: patient._id ?? "",
  }));
  const rooms = useAppSelector((state) => state.room.roomList);
  const roomOptions = rooms.map((room) => ({
    label: room.name ?? "",
    value: room._id ?? "",
  }));
  const staffs = useAppSelector((state) => state.staff.staffList);
  const staffOptions = staffs.map((staff) => ({
    label: staff.name ?? "",
    value: staff._id ?? "",
  }));
  const [formData, setFormData] = useState<RoomAssignmentProps>(initialState);

  const [isPending, startTransition] = useTransition();
  const [roomAssignments, setRoomAssignments] = useState<RoomAssignmentProps[]>(
    []
  );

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
  type OptimisticAction =
    | { type: "Add"; payload: RoomAssignmentProps }
    | { type: "Update"; payload: RoomAssignmentProps }
    | { type: "Delete"; payload: RoomAssignmentProps };
  const [optimisticRoomAssignment, modifyOptimisticRoomAssignment] =
    useOptimistic(roomAssignments, (state, action: OptimisticAction) => {
      switch (action.type) {
        case "Add":
          return [...state, action.payload];
        case "Update":
          return state.map((roomAssignment) =>
            roomAssignment._id === action.payload._id
              ? { ...roomAssignment, ...action.payload }
              : roomAssignment
          );
        case "Delete":
          return state.filter(
            (roomAssignment) => roomAssignment._id !== action.payload._id
          );
        default:
          return state;
      }
    });

  const handleAddRoomAssignment = async (
    newRoomAssignment: RoomAssignmentProps
  ) => {
    dispatch(addRoomAssignment(newRoomAssignment)).then((action) =>
      setSnackbarState((prev) => ({
        ...prev,
        message: action.payload.message,
        severity: action.payload.success ? "success" : "error",
        open: true,
      }))
    );
    startTransition(async () => {
      modifyOptimisticRoomAssignment({
        type: "Add",
        payload: newRoomAssignment,
      });
    });
  };

  const handleUpdateRoomAssignment = async (
    updatedRoomAssignment: RoomAssignmentProps
  ) => {
    dispatch(updateRoomAssignment(updatedRoomAssignment)).then((action) => {
      setSnackbarState((prev) => ({
        ...prev,
        message: action.payload.message,
        severity: action.payload.success ? "success" : "error",
        open: true,
      }));
    });
    startTransition(async () => {
      modifyOptimisticRoomAssignment({
        type: "Update",
        payload: updatedRoomAssignment,
      });
    });
  };
  const handleDeleteRoomAssignment = async (
    deletedRoomAssignment: RoomAssignmentProps
  ) => {
    if (!deletedRoomAssignment._id) return;
    dispatch(deleteRoomAssignment(deletedRoomAssignment._id?.toString())).then(
      (action) =>
        setSnackbarState((prev) => ({
          ...prev,
          message: action.payload.message,
          severity: action.payload.success ? "success" : "error",
          open: true,
        }))
    );
    startTransition(async () => {
      modifyOptimisticRoomAssignment({
        type: "Delete",
        payload: deletedRoomAssignment,
      });
    });
  };

  const [editDialogState, setEditDialogState] = useState<{
    open: boolean;
    data: RoomAssignmentProps | null;
  }>({ open: false, data: null });
  const [deleteDialogState, setDeleteDialogState] = useState<{
    open: boolean;
    data: RoomAssignmentProps | null;
  }>({ open: false, data: null });
  const handleOpenDeleteDialog = (data: RoomAssignmentProps) =>
    setDeleteDialogState({ open: true, data });
  const handleCloseDeleteDialog = () =>
    setDeleteDialogState({ open: false, data: null });
  const handleOpenEditDialog = (data: RoomAssignmentProps) =>
    setEditDialogState({ open: true, data });
  const handleCloseEditDialog = () =>
    setEditDialogState({ open: false, data: null });

  useEffect(() => {
    dispatch(getAllRoomAssignments());
  }, [dispatch]);
  useEffect(() => {
    setRoomAssignments(fetchedRoomAssignments);
  }, [fetchedRoomAssignments]);

  return (
    <>
      <Grid container spacing={2}>
        <PageHeader>Ward</PageHeader>
        <Grid container spacing={2} size={12}>
          <Grid size={{ xs: 12, lg: 4 }}>
            <AddRoomAssignment
              formData={formData}
              setFormData={setFormData}
              patientOptions={patientOptions}
              staffOptions={staffOptions}
              roomOptions={roomOptions}
              handleAddRoomAssignment={handleAddRoomAssignment}
            />
          </Grid>
          <Grid size={{ xs: 12, lg: 8 }}>
            <RoomAssignmentTable
              isPending={isPending}
              optimisticRoomAssignment={optimisticRoomAssignment}
              handleOpenDeleteDialog={handleOpenDeleteDialog}
              handleOpenEditDialog={handleOpenEditDialog}
            />
            <SnackbarCustom {...snackbarState} />
            <DeleteDialog
              handleDelete={handleDeleteRoomAssignment}
              onClose={handleCloseDeleteDialog}
              data={deleteDialogState.data}
              open={deleteDialogState.open}
            />
            <EditDialog
              handleUpdate={handleUpdateRoomAssignment}
              patientOptions={patientOptions}
              staffOptions={staffOptions}
              roomOptions={roomOptions}
              onClose={handleCloseEditDialog}
              data={editDialogState.data}
              open={editDialogState.open}
            />
          </Grid>
        </Grid>
      </Grid>
    </>
  );
};

export default Ward;
