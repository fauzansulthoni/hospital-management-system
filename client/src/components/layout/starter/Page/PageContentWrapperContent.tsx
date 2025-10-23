import { alpha, Box } from "@mui/material";
import { type ReactNode } from "react";
import { useThemeContext } from "../../../../theme/ThemeContextProvider";
type PageContentWrapperContentProps = {
  children: ReactNode;
};
const PageContentWrapperContent = ({
  children,
}: PageContentWrapperContentProps) => {
  const { theme } = useThemeContext();
  return (
    <Box
      sx={{
        padding: "24px",
        borderBlock: `1px solid ${alpha(theme.palette.common.black, 0.075)}`,
      }}
    >
      {children}
    </Box>
  );
};

export default PageContentWrapperContent;
