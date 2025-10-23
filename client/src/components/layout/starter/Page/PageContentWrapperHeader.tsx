import { alpha, Box, Typography } from "@mui/material";
import { useThemeContext } from "../../../../theme/ThemeContextProvider";
import { type ReactNode } from "react";

type PageContentWrapperHeaderProps = {
  children: ReactNode;
};
const PageContentWrapperHeader = ({
  children,
}: PageContentWrapperHeaderProps) => {
  const { theme } = useThemeContext();
  return (
    <Box
      sx={{
        padding: "20px 24px",
        borderBottom: `1px solid ${alpha(theme.palette.common.black, 0.075)}`,
      }}
    >
      <Typography
        sx={{
          fontWeight: "600",
        }}
      >
        {children}
      </Typography>
    </Box>
  );
};

export default PageContentWrapperHeader;
