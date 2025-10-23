import {
  FormControl,
  IconButton,
  InputAdornment,
  TextField,
} from "@mui/material";
import { Search as SearchIcon } from "@mui/icons-material";
const TopbarSearch = () => {
  return (
    <>
      {/* Search Button Topbar start */}
      <FormControl
        sx={{
          position: "relative",
          width: "100%",
          maxWidth: 430,
          display: { xs: "none", sm: "flex" },
        }}
      >
        <TextField
          size="small"
          color="primary"
          variant="outlined"
          placeholder="Search or type command..."
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon sx={{ color: "gray" }} />
                </InputAdornment>
              ),
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    sx={{
                      border: "1px solid",
                      borderColor: "divider",
                      bgcolor: "background.paper",
                      px: 1,
                      py: 0.5,
                      fontSize: "0.75rem",
                      gap: 0.5,
                      color: "text.secondary",
                    }}
                  >
                    <span>⌘</span>
                    <span>K</span>
                  </IconButton>
                </InputAdornment>
              ),
            },
          }}
        ></TextField>
      </FormControl>
      {/* Search Button Topbar end */}
    </>
  );
};

export default TopbarSearch;
