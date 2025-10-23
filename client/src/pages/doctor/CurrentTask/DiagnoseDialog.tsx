import { Close } from "@mui/icons-material";
import {
  AppBar,
  Box,
  Button,
  Dialog,
  FormControl,
  FormLabel,
  IconButton,
  Slide,
  TextareaAutosize,
  Toolbar,
  Typography,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { useCurrentTask } from "./CurrentTaskContext";
import type { TransitionProps } from "@mui/material/transitions";
import PageContentWrapper from "../../../components/layout/starter/Page/PageContentWrapper";
import PageContentWrapperContent from "../../../components/layout/starter/Page/PageContentWrapperContent";
import FormPrescriptionMedicine from "./FormPrescriptionMedicine";
import { useAppDispatch, useAppSelector } from "../../../store/hooks";
import {
  addMedicalRecord,
  updateMedicalRecord,
} from "../../../store/medicalRecordSlice";
import {
  addPrescription,
  updatePrescription,
} from "../../../store/prescriptionSlice";
import dayjs from "dayjs";
import type { MedicineProps } from "../../../types/medicine";

const Transition = React.forwardRef(function Transition(
  props: TransitionProps & {
    children: React.ReactElement<unknown>;
  },
  ref: React.Ref<unknown>
) {
  return <Slide direction="up" ref={ref} {...props} />;
});
type MedicineAdd = {
  medicine: string | MedicineProps;
  dosage: string;
  duration: string;
};
type FormDataProps = {
  diagnosis: string;
  medicines: MedicineAdd[];
};

const DiagnoseDialog = () => {
  const { user } = useAppSelector((state) => state.auth);
  const { currentAppointment } = useCurrentTask();
  let inisialStateFormData = {
    diagnosis: "",
    medicines: [],
  };

  const { openDiagnose, toggleDiagnose } = useCurrentTask();
  const [formData, setFormData] = useState<FormDataProps>(inisialStateFormData);
  useEffect(() => {
    setFormData({
      diagnosis: currentAppointment.medicalRecord?.diagnosis ?? "",
      medicines:
        typeof currentAppointment.medicalRecord?.prescription === "object" &&
        typeof currentAppointment.medicalRecord?.prescription?.medicines !==
          "string"
          ? currentAppointment.medicalRecord?.prescription?.medicines
          : [],
    });
  }, [currentAppointment.medicalRecord]);
  const handleClose = () => {
    toggleDiagnose(false);
  };
  const dispatch = useAppDispatch();

  const handleSave = () => {
    // dispatch(addMedicalRecord());
    // console.log("this is a handle save");
    const prescriptionPayload = {
      doctor: user?.userRoleId ?? "",
      patient: currentAppointment.patient,
      medicines: formData.medicines,
      prescribedAt: dayjs(),
    };
    if (typeof prescriptionPayload.doctor === "string") {
      dispatch(addPrescription(prescriptionPayload)).then((action) => {
        const medicalRecordPayload = {
          diagnosis: formData.diagnosis,
          prescription: action.payload.data._id,
          test_result: currentAppointment.appointment,
        };
        dispatch(addMedicalRecord(medicalRecordPayload));
      });
    }
  };

  const handleupdate = () => {
    if (
      currentAppointment.medicalRecord !== undefined &&
      typeof currentAppointment.medicalRecord.prescription !== "string"
    ) {
      const prescriptionPayload = {
        _id: currentAppointment.medicalRecord.prescription?._id,
        doctor: user?.userRoleId ?? "",
        patient: currentAppointment.patient,
        medicines: formData.medicines,
        prescribedAt: dayjs(),
      };
      if (typeof prescriptionPayload.doctor === "string") {
        dispatch(updatePrescription(prescriptionPayload)).then((action) => {
          const medicalRecordPayload = {
            _id: currentAppointment.medicalRecord?._id,
            diagnosis: formData.diagnosis,
            prescription: action.payload.data._id,
            test_result: currentAppointment.appointment,
          };
          dispatch(updateMedicalRecord(medicalRecordPayload));
        });
      }
    }

    // console.log(
    //   "this is a handle update",
    //   formData,
    //   currentAppointment.medicalRecord
    // );
  };
  return (
    <>
      <Dialog
        fullScreen
        open={openDiagnose}
        onClose={handleClose}
        slots={{
          transition: Transition,
        }}
      >
        <AppBar sx={{ position: "relative" }}>
          <Toolbar>
            <IconButton
              edge="start"
              color="inherit"
              onClick={handleClose}
              aria-label="close"
            >
              <Close />
            </IconButton>
            <Typography sx={{ ml: 2, flex: 1 }} variant="h6" component="div">
              Add new diagnosis
            </Typography>
            <Button
              autoFocus
              color="inherit"
              onClick={() => {
                handleClose();
                currentAppointment.medicalRecord === undefined
                  ? handleSave()
                  : handleupdate();
              }}
            >
              save
            </Button>
          </Toolbar>
        </AppBar>
        {/* Form Start */}
        <PageContentWrapper>
          <PageContentWrapperContent>
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: "10px",
              }}
            >
              <FormControl>
                <FormLabel htmlFor="input-diagnosis">
                  Patient Diagnosis
                </FormLabel>
                <TextareaAutosize
                  aria-label="input-diagnosis"
                  minRows={3}
                  placeholder="Write the patient diagnosis here..."
                  style={{ width: "100%" }}
                  value={formData.diagnosis}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      diagnosis: e.target.value,
                    }))
                  }
                />
              </FormControl>
              <FormPrescriptionMedicine
                formData={formData}
                setFormData={setFormData}
              />
            </Box>
          </PageContentWrapperContent>
        </PageContentWrapper>
        {/* Form End */}
      </Dialog>
    </>
  );
};

export default DiagnoseDialog;
