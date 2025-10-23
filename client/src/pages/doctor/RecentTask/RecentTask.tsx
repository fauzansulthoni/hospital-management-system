import { Grid } from "@mui/material";
import PageHeader from "../../../components/layout/starter/Page/PageHeader";
import { RecentTaskTable } from "./RecentTaskTable";

const RecentTask = () => {
  return (
    <Grid container spacing={2}>
      <PageHeader>dr. Fauzan Sulthoni's Appointment</PageHeader>
      {/* {isPending ? <Typography>Loading...</Typography> : null} */}
      <Grid container spacing={2} size={12}>
        <Grid size={{ xs: 12, sm: 12 }}>
          <RecentTaskTable />
        </Grid>
      </Grid>
    </Grid>
  );
};

export default RecentTask;
