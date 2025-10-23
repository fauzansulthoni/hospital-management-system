import { Box, Button, Grid } from "@mui/material";
import PageHeader from "../../../components/layout/starter/Page/PageHeader";
import PageContentWrapper from "../../../components/layout/starter/Page/PageContentWrapper";
import PageContentWrapperContent from "../../../components/layout/starter/Page/PageContentWrapperContent";
import userPhoto from "/images/user/owner.jpg";
import { useAppSelector } from "../../../store/hooks";
import { InsertPhoto } from "@mui/icons-material";
import UserDoctor from "./UserDoctor";
import UserPatient from "./UserPatient";
import { useRef, useState } from "react";
import axios from "axios";
import UserStaff from "./UserStaff";

const Profile = () => {
  const { isLoading } = useAppSelector((state) => state.user);
  const { user } = useAppSelector((state) => state.auth);

  const roleBasedForm = (role: string) => {
    switch (role) {
      case "doctor":
        return <UserDoctor />;
      case "patient":
        return <UserPatient />;
      default:
        return <UserStaff />;
    }
  };

  // Change user image profile start
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleClick = () => {
    inputRef.current?.click();
  };
  const handleFileChange = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];

    if (file) {
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
      const userId = user !== null ? user.id : "";
      const formData = new FormData();
      formData.append("image", file);
      formData.append("userId", userId); // your user ID
      try {
        const response = await axios.post(
          "http://localhost:5000/api/image/upload",
          formData,
          {
            headers: { "Content-Type": "multipart/form-data" },
          }
        );
        console.log("Upload success:", response.data);
      } catch (error) {
        console.error("Upload failed:", error);
      }
    }
  };
  // Change user image profile end

  return (
    <Grid container spacing={2}>
      <PageHeader>{isLoading && "Load "} User Detail</PageHeader>
      {/* {isPending ? <Typography>Loading...</Typography> : null} */}
      <Grid container spacing={2} size={12}>
        <Grid size={{ xs: 12, md: 4, lg: 2 }}>
          <PageContentWrapper>
            <PageContentWrapperContent>
              <img
                src={
                  previewUrl ??
                  (user !== null
                    ? `http://localhost:5000/uploads/${user.photo}`
                    : userPhoto)
                }
                alt="Patient Photo"
                style={{
                  objectFit: "cover",
                  width: "100%",
                  borderRadius: "8px",
                }}
              />
            </PageContentWrapperContent>
            <Box
              sx={{
                padding: 1,
              }}
            >
              <input
                type="file"
                accept="image/*"
                ref={inputRef}
                onChange={handleFileChange}
                style={{ display: "none" }}
              />
              <Button
                fullWidth
                startIcon={<InsertPhoto />}
                variant="contained"
                color="warning"
                size="small"
                onClick={handleClick}
              >
                Change Photo
              </Button>
            </Box>
          </PageContentWrapper>
        </Grid>
        <Grid size={{ xs: 12, md: 8, lg: 10 }}>
          {roleBasedForm(user !== null ? user.role : "")}
        </Grid>
      </Grid>
    </Grid>
  );
};

export default Profile;
