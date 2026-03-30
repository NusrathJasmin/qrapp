import React, { useRef } from "react";
import MaterialTable from "@material-table/core";
import { ThemeProvider } from "@mui/material/styles";
import useTableStyles from "../../hooks/useTableStyles";

function FormResponse({ data }) {
  const tableRef = useRef();
  const { theme, headerStyles, rowStyles } = useTableStyles();
  const columns = [
    {
      title: "Form",
      field: "form",
      render: (rowData) => <>{rowData.form || "----"}</>,
    },
    {
      title: "IP Address",
      field: "scanned_ip_info.ip",
      render: (rowData) => <>{rowData.scanned_ip_info?.ip || "----"}</>,
    },
    {
      title: "Response",
      field: "response",
      render: (rowData) =>
        rowData.response ? (
          <>
            {Object.entries(rowData.response).map(([key, value]) => (
              <p key={key}>
                {key}: {value}
              </p>
            ))}
          </>
        ) : (
          "----"
        ),
    },
  ];

  return (
    <ThemeProvider theme={theme}>
      <div style={{ overflow: "hidden" }}>
        <MaterialTable
          title=""
          columns={columns}
          tableRef={tableRef}
          data={data || []} // Ensure data is always an array
          options={{
            exportFileName: "QR List",
            actionsColumnIndex: -1,
            // filtering: true,
            rowStyle: rowStyles(),
            headerStyle: headerStyles(),
          }}
        />
      </div>
    </ThemeProvider>
  );
}

export default FormResponse;
