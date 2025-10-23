import { Box } from "@mui/material";
const Home = () => {
  const token = document.cookie;
  console.log("Cookies : ", token);
  return (
    <div>
      <Box>Home</Box>
    </div>
  );
};

export default Home;
