import { Grid } from "@mui/material";
import PageHeader from "../../../components/layout/starter/Page/PageHeader";
import MedicalRecordProvider from "./MedicalRecordContext";
import CurrentMedicalRecord from "./CurrentMedicalRecord";

const MedicalRecord = () => {
  return (
    <MedicalRecordProvider>
      <Grid container spacing={2}>
        <PageHeader>Medical Record</PageHeader>
        {/* {isPending ? <Typography>Loading...</Typography> : null} */}
        <Grid container spacing={2} size={12}>
          <Grid size={{ xs: 12, sm: 12 }}>            
            <CurrentMedicalRecord />
          </Grid>
        </Grid>
      </Grid>
    </MedicalRecordProvider>
  );
};

export default MedicalRecord;
