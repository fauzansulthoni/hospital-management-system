import {
  Box,
  Chip,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
} from "@mui/material";
import { useEffect, useState } from "react";
import { useAppDispatch } from "../../../store/hooks";
import { updateAppointment } from "../../../store/appointmentSlice";
import { useCurrentTask } from "./CurrentTaskContext";

interface CurrentTaskStatusChipProps {
  id: string;
  status: string;
  modifyOptimisticAppointment?: (action: {
    type: "update";
    payload: { status: string };
  }) => void;
}

const CurrentTaskStatusChip = (props: CurrentTaskStatusChipProps) => {
  const { id, modifyOptimisticAppointment } = props;
  const [statusHover, setStatusHover] = useState(false);
  const colorMap: {
    [key: string]:
      | "default"
      | "primary"
      | "secondary"
      | "error"
      | "info"
      | "success"
      | "warning";
  } = {
    pending: "warning",
    approved: "success",
    canceled: "error",
    rescheduled: "info",
  };
  const dispatch = useAppDispatch();
  interface UpdateStatus {
    _id: string;
    status: string;
  }
  const { setSnackbarState } = useCurrentTask();
  const [status, setStatus] = useState<string | undefined>(props.status);
  useEffect(() => {
    setStatus(props.status);
  }, [props.id]);

  const { togglePending } = useCurrentTask();

  const handleUpdateStatus = async (updatedStatus: UpdateStatus) => {
    setStatus(updatedStatus.status);
    dispatch(updateAppointment(updatedStatus)).then((action) => {
      setSnackbarState((prev) => ({
        ...prev,
        message: action.payload.message,
        severity: action.payload.success ? "success" : "error",
        open: true,
        onClose: () => setSnackbarState((prev) => ({ ...prev, open: false })),
      }));
      if (modifyOptimisticAppointment !== undefined) {
        togglePending(async () => {
          modifyOptimisticAppointment({
            type: "update",
            payload: updatedStatus,
          });
        });
      }
    });
  };
  return (
    <Box
      onMouseEnter={() => setStatusHover(true)}
      onMouseLeave={() => setStatusHover(false)}
    >
      {statusHover && modifyOptimisticAppointment !== undefined ? (
        <FormControl variant="standard" size="small" fullWidth>
          <InputLabel id="status-label">Status</InputLabel>
          <Select
            labelId="status-label"
            id="status"
            value={status ?? "pending"}
            onChange={(e) => {
              handleUpdateStatus({ _id: id, status: e.target.value });
            }}
          >
            <MenuItem value="pending">Pending</MenuItem>
            <MenuItem value="approved">Approved</MenuItem>
            <MenuItem value="canceled">Canceled</MenuItem>
            <MenuItem value="rescheduled">Rescheduled</MenuItem>
          </Select>
        </FormControl>
      ) : (
        <Chip
          label={status}
          color={colorMap[status ?? "primary"]}
          variant="outlined"
        />
      )}
    </Box>
  );
};

export default CurrentTaskStatusChip;
