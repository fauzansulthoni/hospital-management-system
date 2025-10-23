import { alpha, Card } from "@mui/material";
import { type ReactNode } from "react";
import { useThemeContext } from "../../../../theme/ThemeContextProvider";

type PageContentWrapperProps = {
  children: ReactNode;
};

const PageContentWrapper = ({ children }: PageContentWrapperProps) => {
  const { theme } = useThemeContext();

  return (
    <Card
      sx={{
        backgroundColor: theme.palette.background.paper,
        border: `1px solid ${alpha(theme.palette.common.black, 0.1)}`,
        boxShadow: `2px 2px 4px ${alpha(theme.palette.common.black, 0.05)}`,
        width: "100%",
        height: "fit-content",
      }}
    >
      {children}
    </Card>
  );
};

export default PageContentWrapper;
