import { useMemo } from "react";
import { createTheme } from "@mui/material/styles";

/**
 * Shared MUI theme + header/row styles for all MaterialTable instances.
 * Use in any table component:
 *
 *   const { theme, headerStyles, rowStyles } = useTableStyles();
 *   <ThemeProvider theme={theme}>
 *     <MaterialTable options={{ headerStyle: headerStyles(), rowStyle: rowStyles() }} />
 *   </ThemeProvider>
 */
const useTableStyles = () => {
  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode: "light",
          primary: {
            main: "#808080",
          },
        },
        components: {
          MuiPaper: {
            styleOverrides: {
              root: {
                fontFamily: "inherit",
              },
            },
          },
          MuiOutlinedInput: {
            styleOverrides: {
              root: {
                "& .MuiOutlinedInput-notchedOutline": {
                  border: "none",
                },
                backgroundColor: "transparent",
              },
            },
          },
          MuiInput: {
            styleOverrides: {
              root: {
                "&::before": { borderBottom: "none" },
                "&::after": { borderBottom: "none" },
                "&:hover:not(.Mui-disabled):before": { borderBottom: "none" },
              },
            },
          },
          MuiPopover: {
            styleOverrides: {
              paper: {
                borderRadius: "10px",
              },
            },
          },
          MuiMenuItem: {
            styleOverrides: {
              root: {
                fontFamily: "inherit",
              },
            },
          },
        },
      }),
    []
  );

  const headerStyles = () => ({
    backgroundColor: "#f5f5fb",
    fontWeight: 600,
    fontSize: "0.9rem",
    fontFamily: "inherit",
    paddingTop: 18,
    paddingBottom: 18,
    paddingLeft: 20,
    paddingRight: 20,
    color: "#555555",
    borderBottom: "1px solid #e5e7eb",
  });

  const rowStyles = () => (rowData, index) => ({
    fontSize: "0.85rem",
    backgroundColor: index % 2 === 0 ? "#ffffff" : "#f9fafb",
  });

  return { theme, headerStyles, rowStyles };
};

export default useTableStyles;

