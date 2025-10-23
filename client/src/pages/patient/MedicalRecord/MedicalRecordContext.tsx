import {
  createContext,
  startTransition,
  useContext,
  useState,
  type Dispatch,
  type FC,
  type PropsWithChildren,
  type SetStateAction,
} from "react";
import type { SnackbarCustomProps } from "../../../components/ui/SnackbarCustom";
import type { MedicalRecordProps } from "../../../types/medicalRecord";
type CustomAppointmentType = {
  appointment: string;
  patient: string;
  medicalRecord?: MedicalRecordProps;
};
type CurrentTaskContextType = {
  snackbarState: SnackbarCustomProps;
  setSnackbarState: Dispatch<SetStateAction<SnackbarCustomProps>>;
  isPending: boolean;
  togglePending: (action: () => void) => void;
  openDiagnose: boolean;
  toggleDiagnose: (state: boolean | undefined) => void;
  currentAppointment: CustomAppointmentType;
  setCurrentAppointment: Dispatch<SetStateAction<CustomAppointmentType>>;
};
const defaultSnackbarState: SnackbarCustomProps = {
  open: false,
  severity: "success",
  onClose: () => {},
  anchorOrigin: {
    horizontal: "right",
    vertical: "top",
  },
  autoHideDuration: 4000,
  variant: "filled",
  message: "Message:...",
};

const CurrentTaskState = {
  snackbarState: defaultSnackbarState,
  setSnackbarState: () => {},
  isPending: false,
  togglePending: () => {},
  openDiagnose: false,
  toggleDiagnose: () => {},
  currentAppointment: { appointment: "", patient: "" },
  setCurrentAppointment: () => {},
};

export const CurrentTaskContext =
  createContext<CurrentTaskContextType>(CurrentTaskState);

const MedicalRecordProvider: FC<PropsWithChildren> = ({ children }) => {
  const [snackbarState, setSnackbarState] = useState(defaultSnackbarState);
  const [isPending, setIsPending] = useState(false);
  const [openDiagnose, setOpenDiagnose] = useState(false);
  const [currentAppointment, setCurrentAppointment] = useState({
    appointment: "",
    patient: "",
  });

  const togglePending = (action: () => void) => {
    setIsPending(true);
    startTransition(() => {
      action();
      setIsPending(false); // reset after transition
    });
  };

  const toggleDiagnose = (state: boolean | undefined) => {
    state === undefined
      ? setOpenDiagnose((prev) => !prev)
      : setOpenDiagnose(state);
  };
  return (
    <CurrentTaskContext.Provider
      value={{
        snackbarState,
        setSnackbarState,
        isPending,
        togglePending,
        openDiagnose,
        toggleDiagnose,
        currentAppointment,
        setCurrentAppointment,
      }}
    >
      {children}
    </CurrentTaskContext.Provider>
  );
};

export default MedicalRecordProvider;

export const useCurrentTask = () => {
  const context = useContext(CurrentTaskContext);
  if (!context)
    throw new Error(
      "useCurrentTask must be used within a MedicalRecordProvider"
    );
  return context;
};
