import { RemoveCircle } from "@mui/icons-material";
import {
  Autocomplete,
  Button,
  Grid,
  IconButton,
  TextField,
} from "@mui/material";
import type { MedicineProps } from "../../../types/medicine";
import { useAppSelector } from "../../../store/hooks";
import React, { useEffect, useState } from "react";

type MedicineAdd = {
  label?: string;
  medicine: string | MedicineProps;
  dosage: string;
  duration: string;
};
type MedicineOptions = {
  label: string;
  value: string;
};

const initialStateMedicineAdd = {
  medicine: "",
  dosage: "",
  duration: "",
};
type FormDataProps = {
  diagnosis: string;
  medicines: MedicineAdd[];
};
interface FormPrescriptionMedicineProps {
  formData: FormDataProps;
  setFormData: React.Dispatch<React.SetStateAction<FormDataProps>>;
}
const FormPrescriptionMedicine = (props: FormPrescriptionMedicineProps) => {
  const { formData, setFormData } = props;
  const [medicineAdd, setMedicineAdd] = useState<MedicineAdd[]>(
    formData.medicines.length > 0
      ? formData.medicines
      : [initialStateMedicineAdd]
  );
  const medicines = useAppSelector((state) => state.medicine.medicineList);
  const medicineOptions = medicines
    .filter(
      (med) => typeof med.name === "string" && typeof med._id === "string"
    )
    .map((med) => ({
      label: med.name,
      value: med._id ?? "",
    }));

  const handleAddMedicine = () => {
    setMedicineAdd((prev) => [...prev, initialStateMedicineAdd]);
  };

  const addMedicine = (
    addMed: MedicineAdd,
    medicineOptions: MedicineOptions[],
    index: number
  ) => (
    <Grid container spacing={1} width="100%" key={index}>
      <Grid size={5}>
        <Autocomplete
          size="small"
          disablePortal
          options={medicineOptions}
          renderInput={(params) => (
            <TextField
              {...params}
              label="Medicine"
              variant="outlined"
              size="small"
              sx={{
                "& label": {
                  color: "primary.main", // Uses "primary.main"
                },
              }}
            />
          )}
          onChange={(_e, newValue) => {
            {
              setMedicineAdd((prev) => {
                const updated = [...prev];
                updated[index] = {
                  ...prev[index],
                  label: newValue?.label ?? "",
                  medicine: newValue?.value ?? "",
                };
                return updated;
              });
            }
          }}
          value={{
            label:
              typeof addMed.medicine === "object"
                ? addMed.medicine.name
                : addMed.label ?? "",
            value:
              typeof addMed.medicine === "object"
                ? addMed.medicine._id
                : addMed.medicine,
          }}
        />
      </Grid>
      <Grid size={3}>
        <TextField
          fullWidth
          label="Dosage"
          slotProps={{
            inputLabel: {
              sx: {
                color: "primary.main",
              },
            },
          }}
          size="small"
          value={addMed.dosage}
          onChange={(e) => {
            setMedicineAdd((prev) => {
              const updated = [...prev];
              updated[index] = {
                ...prev[index],
                dosage: e.target.value,
              };
              return updated;
            });
          }}
        />
      </Grid>
      <Grid size={3}>
        <TextField
          fullWidth
          label="Duration"
          slotProps={{
            inputLabel: {
              sx: {
                color: "primary.main",
              },
            },
          }}
          size="small"
          value={addMed.duration}
          onChange={(e) => {
            setMedicineAdd((prev) => {
              const updated = [...prev];
              updated[index] = {
                ...prev[index],
                duration: e.target.value,
              };
              return updated;
            });
          }}
        />
      </Grid>
      <Grid size={1}>
        <IconButton
          color="error"
          onClick={() => {
            setMedicineAdd((prev) => {
              const updated = [...prev];
              return updated.filter((_, itemIndex) => itemIndex !== index);
            });
          }}
        >
          <RemoveCircle />
        </IconButton>
      </Grid>
    </Grid>
  );

  useEffect(() => {
    setFormData((prev) => ({ ...prev, medicines: medicineAdd }));
  }, [medicineAdd]);
  return (
    <div>
      <Grid container spacing={1} size={12}>
        <Button
          sx={{ marginBottom: 1 }}
          color="primary"
          variant="contained"
          onClick={() => handleAddMedicine()}
        >
          Add Medicine
        </Button>
        {medicineAdd.map((item, index) =>
          addMedicine(item, medicineOptions, index)
        )}
      </Grid>
    </div>
  );
};

export default FormPrescriptionMedicine;
