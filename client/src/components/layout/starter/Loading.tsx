import { useEffect, useState } from "react";
import { Box, CircularProgress, Typography } from "@mui/material";
const Loading = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading delay (e.g., fetching data)
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000); // 2 seconds

    return () => clearTimeout(timer);
  }, []);
  return (
    <Box
      sx={{
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {loading ? (
        <>
          <CircularProgress />
          <Typography sx={{ mt: 2 }}>Loading...</Typography>
        </>
      ) : (
        <Typography variant="h4">Welcome to the Page!</Typography>
      )}
    </Box>
  );
};

export default Loading;
