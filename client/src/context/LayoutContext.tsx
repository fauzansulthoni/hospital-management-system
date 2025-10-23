import {
  createContext,
  useState,
  useContext,
  type FC,
  type PropsWithChildren,
} from "react";

type LayoutContextType = {
  sidebarExpanded: boolean;
  collapseTopbar: boolean;
  submenuExpanded: { [key: string]: { state: boolean } };
  toggleSidebar: (event: React.KeyboardEvent | React.MouseEvent) => void;
  toggleSubmenu: (key: "form" | "config") => void;
  toggleCollapseTopbar: (state: boolean) => void;
};

export const LayoutContext = createContext<LayoutContextType>({
  sidebarExpanded: false,
  collapseTopbar: false,
  submenuExpanded: {},
  toggleSidebar: () => {},
  toggleSubmenu: () => {},
  toggleCollapseTopbar: () => {},
});

export const LayoutContextProvider: FC<PropsWithChildren> = ({ children }) => {
  const [sidebarExpanded, setSidebarExpanded] = useState(false);
  const [collapseTopbar, setCollapseTopbar] = useState(false);
  const [submenuExpanded, setSubmenuExpanded] = useState({
    form: {
      state: false,
    },
    config: {
      state: false,
    },
  });

  const toggleSidebar = (event: React.KeyboardEvent | React.MouseEvent) => {
    if (
      event &&
      event.type === "keydown" &&
      ((event as React.KeyboardEvent).key === "Tab" ||
        (event as React.KeyboardEvent).key === "Shift")
    ) {
      return;
    }
    setSidebarExpanded((prev) => !prev);
  };

  const toggleSubmenu = (key: keyof typeof submenuExpanded) => {
    setSubmenuExpanded((prev) => ({
      ...prev,
      [key]: {
        ...prev[key],
        state: !prev[key].state,
      },
    }));
  };
  const toggleCollapseTopbar = () => setCollapseTopbar((prev) => !prev);

  return (
    <LayoutContext.Provider
      value={{
        sidebarExpanded,
        submenuExpanded,
        collapseTopbar,
        toggleSidebar,
        toggleSubmenu,
        toggleCollapseTopbar,
      }}
    >
      {children}
    </LayoutContext.Provider>
  );
};

export const useLayoutContext = () => {
  return useContext(LayoutContext);
};
