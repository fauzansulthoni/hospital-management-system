import { Box, Grid, Typography } from "@mui/material";

const MedicineRow = ({
  name,
  dosage,
  duration,
  key,
}: {
  name: string;
  dosage: string;
  duration: string;
  key: number;
}) => {
  return (
    <Box
      sx={{ border: "1px solid #ddd", borderRadius: 2, p: 0.4, mb: 1 }}
      key={key}
    >
      <Grid container alignItems="center" spacing={2} wrap="nowrap">
        <Grid size={{ xs: 5 }}>
          <Typography variant="subtitle1" fontWeight="bold">
            {name}
          </Typography>
        </Grid>
        <Grid size={{ xs: 3 }}>
          <Typography variant="body2" color="text.secondary">
            Dosage: {dosage}
          </Typography>
        </Grid>
        <Grid size={{ xs: 4 }}>
          <Typography variant="body2" color="text.secondary">
            Duration: {duration} (Days)
          </Typography>
        </Grid>
      </Grid>
    </Box>
  );
};

export default MedicineRow;
