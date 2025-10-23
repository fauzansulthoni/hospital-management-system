import {
  Button,
  Chip,
  Grid,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableRow,
} from "@mui/material";
import { useSearchParams } from "react-router-dom";
import PageHeader from "../../../components/layout/starter/Page/PageHeader";
import PageContentWrapper from "../../../components/layout/starter/Page/PageContentWrapper";
import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../../../store/hooks";
import { getPatientDetail } from "../../../store/patientSlice";
import dayjs from "dayjs";
import PageContentWrapperContent from "../../../components/layout/starter/Page/PageContentWrapperContent";
import { Female, Male } from "@mui/icons-material";
import userPhoto from "/images/user/owner.jpg";
import PatientDetailMedicalRecord from "./PatientDetailMedicalRecord";
const PatientDetail = () => {
  const dispatch = useAppDispatch();
  const [searchParams] = useSearchParams();
  const patientId = searchParams.get("patientId");
  const patient = useAppSelector((state) => state.patient.patientDetail);
  useEffect(() => {
    if (patientId !== null) {
      dispatch(getPatientDetail(patientId));
    }
  }, [patientId]);

  if (!patient) return <div>Loading...</div>;
  return (
    <Grid container spacing={2}>
      <PageHeader>Patient Detail</PageHeader>
      {/* {isPending ? <Typography>Loading...</Typography> : null} */}
      <Grid container spacing={2} size={12}>
        <Grid size={{ xs: 12, sm: 2 }}>
          <PageContentWrapper>
            <PageContentWrapperContent>
              <img
                src={userPhoto}
                alt="Patient Photo"
                style={{
                  objectFit: "cover",
                  width: "100%",
                  borderRadius: "8px",
                }}
              />
            </PageContentWrapperContent>
          </PageContentWrapper>
        </Grid>
        <Grid size={{ xs: 12, sm: 10 }}>
          <PageContentWrapper>
            <Paper sx={{ width: "100%", overflow: "hidden" }}>
              <PageContentWrapperContent>
                <Table sx={{ tableLayout: "auto" }}>
                  <TableBody>
                    <TableRow>
                      <TableCell component="th" sx={{ width: "fit-content" }}>
                        <strong>Name</strong>
                      </TableCell>
                      <TableCell>{patient.name}</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell component="th" sx={{ width: "fit-content" }}>
                        <strong>Personal ID</strong>
                      </TableCell>
                      <TableCell>{patient._id}</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell component="th" sx={{ width: "fit-content" }}>
                        <strong>Date of Birth</strong>
                      </TableCell>
                      <TableCell>
                        {patient.DOB
                          ? dayjs(patient.DOB).format("DD/MM/YYYY")
                          : "-"}
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell component="th" sx={{ width: "fit-content" }}>
                        <strong>Gender</strong>
                      </TableCell>
                      <TableCell>
                        {
                          <Chip
                            icon={
                              patient.gender === "M" ? <Male /> : <Female />
                            }
                            label={patient.gender === "M" ? "Male" : "Female"}
                            color={patient.gender === "M" ? "primary" : "error"}
                            variant="outlined"
                          />
                        }
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>
                        <strong>Contact</strong>
                      </TableCell>
                      <TableCell>{patient.contact}</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>
                        <strong>Emergency Contact</strong>
                      </TableCell>
                      <TableCell>{patient.emergencyContact}</TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </PageContentWrapperContent>
            </Paper>
          </PageContentWrapper>
        </Grid>
      </Grid>
      <Grid container spacing={2} size={12}>
        <Grid size={{ xs: 12, sm: 12 }}>
          <Button variant="contained" color="warning">
            Cek Data
          </Button>
        </Grid>
        <Grid size={{ xs: 12, sm: 12 }}>
          <PatientDetailMedicalRecord patientId={patientId} />
        </Grid>
      </Grid>
    </Grid>
  );
};

export default PatientDetail;
