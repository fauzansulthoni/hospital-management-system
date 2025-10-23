import { AddchartOutlined } from "@mui/icons-material";
import { Button } from "@mui/material";
import { useCurrentTask } from "./CurrentTaskContext";
import type { MedicalRecordProps } from "../../../types/medicalRecord";
type Data = {
  _id?: string;
  patient?: string;
  medicalRecord?: MedicalRecordProps;
};
const CurrentTaskDiagnoseBtn = (props: { data: Data }) => {
  const { data } = props;
  const { toggleDiagnose } = useCurrentTask();
  const handleClickOpen = () => {
    toggleDiagnose(true);
  };
  const { setCurrentAppointment } = useCurrentTask();

  const handleEditDiagnose = (data: Data) => {
    setCurrentAppointment((prev) => ({
      ...prev,
      appointment: data._id ?? "",
      patient: data.patient ?? "",
      medicalRecord: data.medicalRecord,
    }));
    handleClickOpen();
  };

  const handleAddDiagnose = (data: Data) => {
    setCurrentAppointment((prev) => ({
      ...prev,
      appointment: data._id ?? "",
      patient: data.patient ?? "",
    }));
    handleClickOpen();
  };
  return (
    <>
      {!data.medicalRecord ? (
        <Button
          variant="outlined"
          startIcon={<AddchartOutlined />}
          onClick={() => {
            setCurrentAppointment((prev) => ({
              ...prev,
              medicalRecord: undefined,
            }));
            handleAddDiagnose(data);
          }}
        >
          Add Diagnose
        </Button>
      ) : (
        <Button
          variant="outlined"
          startIcon={<AddchartOutlined />}
          onClick={() => handleEditDiagnose(data)}
        >
          Edit Diagnose
        </Button>
      )}
    </>
  );
};

export default CurrentTaskDiagnoseBtn;
