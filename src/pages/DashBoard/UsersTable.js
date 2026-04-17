import React, { useRef, useState } from "react";
import MaterialTable from "@material-table/core";
import { ThemeProvider } from "@mui/material/styles";
import Delete from "@material-ui/icons/Delete";
import CheckCircle from "@material-ui/icons/CheckCircle";
import Cancel from "@material-ui/icons/Cancel";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import { authAxios } from "../../axiosInstance";
import { toast } from "react-toastify";
import useTableStyles from "../../hooks/useTableStyles";

/** Custom loading overlay for Material Table – centered spinner + text */
function TableOverlayLoading(props) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
        height: "100%",
        minHeight: 200,
        backgroundColor: "rgba(255, 255, 255, 0.85)",
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 10,
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
        <div
          style={{
            width: 40,
            height: 40,
            border: "3px solid #e5e7eb",
            borderTopColor: "#7c3aed",
            borderRadius: "50%",
            animation: "users-table-spin 0.8s linear infinite",
          }}
        />
        <span style={{ fontSize: 14, color: "#64748b", fontWeight: 500 }}>
          Loading…
        </span>
      </div>
    </div>
  );
}

/** Build columns with patch handler for Fix Template / Fix QR Design */
function getColumns(onPatchSettings, patchingId) {
  return [
    { title: "First name", field: "firstName" },
    {
      title: "Last name",
      field: "lastName",
      render: (rowData) => rowData.lastName || "—",
    },
    { title: "Email", field: "email" },
    {
      title: "Status",
      field: "isActive",
      render: (rowData) => {
        const active = rowData.isActive;
        return (
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium tracking-wide ${
              active
                ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200/60"
                : "bg-slate-100/80 text-slate-500 ring-1 ring-slate-200/50"
            }`}
          >
            <span
              className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                active ? "bg-emerald-500" : "bg-slate-400"
              }`}
            />
            {active ? "Active" : "Inactive"}
          </span>
        );
      },
    },
    {
      title: "Fix Template",
      field: "fixTemplate",
      render: (rowData) => {
        const busy = patchingId === rowData.id;
        const enabled = rowData.fixTemplate;
        return (
          <Tooltip title={enabled ? "Enabled (click to disable)" : "Disabled (click to enable)"}>
            <span>
              <IconButton
                size="small"
                color={enabled ? "primary" : "default"}
                disabled={busy}
                onClick={() => onPatchSettings(rowData, "fix_template", !enabled)}
                aria-label={enabled ? "Disable fix template" : "Enable fix template"}
              >
                {enabled ? <CheckCircle fontSize="small" /> : <Cancel fontSize="small" />}
              </IconButton>
            </span>
          </Tooltip>
        );
      },
    },
    {
      title: "Fix QR Design",
      field: "fixQrDesign",
      render: (rowData) => {
        const busy = patchingId === rowData.id;
        const enabled = rowData.fixQrDesign;
        return (
          <Tooltip title={enabled ? "Enabled (click to disable)" : "Disabled (click to enable)"}>
            <span>
              <IconButton
                size="small"
                color={enabled ? "primary" : "default"}
                disabled={busy}
                onClick={() => onPatchSettings(rowData, "fix_qr_design", !enabled)}
                aria-label={enabled ? "Disable fix QR design" : "Enable fix QR design"}
              >
                {enabled ? <CheckCircle fontSize="small" /> : <Cancel fontSize="small" />}
              </IconButton>
            </span>
          </Tooltip>
        );
      },
    },
  ];
}

/** Map API user (snake_case) to table row (camelCase). */
function mapUserFromApi(row) {
  if (!row) return null;
  const isActive = row.is_active !== undefined ? Boolean(row.is_active) : (row.isActive !== undefined ? Boolean(row.isActive) : true);
  const settings = row.user_settings ?? {};
  return {
    id: row.id,
    firstName: row.first_name ?? row.firstName ?? "",
    lastName: row.last_name ?? row.lastName ?? "",
    email: row.email ?? "",
    role: row.user_type ?? row.role ?? "User",
    isActive,
    fixTemplate: Boolean(settings.fix_template),
    fixQrDesign: Boolean(settings.fix_qr_design),
  };
}

function UsersTable({ tableRef: tableRefProp, onRemove, onRowClick }) {
  const internalRef = useRef(null);
  const tableRef = tableRefProp ?? internalRef;
  const [patchingId, setPatchingId] = useState(null);
  const { theme, headerStyles, rowStyles } = useTableStyles();

  const onPatchSettings = (rowData, field, value) => {
    const userId = rowData.id;
    setPatchingId(userId);
    const payload = {
      user_settings: {
        fix_template: field === "fix_template" ? value : rowData.fixTemplate,
        fix_qr_design: field === "fix_qr_design" ? value : rowData.fixQrDesign,
      },
    };
    authAxios
      .patch(`/api/users_api/userdetails/${userId}`, payload)
      .then(() => {
        toast.success("Settings updated.");
        tableRef.current?.onQueryChange?.();
      })
      .catch((err) => {
        const message =
          err.response?.data?.detail ||
          err.response?.data?.message ||
          err.message ||
          "Failed to update settings.";
        toast.error(message);
      })
      .finally(() => setPatchingId(null));
  };

  const columns = getColumns(onPatchSettings, patchingId);

  const fetchData = (query) => {
    const limit = query.pageSize;
    const offset = query.page * query.pageSize;
    const search = query.search ?? "";
    const orderBy = query.orderBy?.field ?? "id";
    const orderDir = query.orderDirection === "asc" ? "" : "-";
    const ordering = `${orderDir}${orderBy}`;

    const url = `/api/users_api/invite?limit=${limit}&offset=${offset}&search=${encodeURIComponent(search)}&ordering=${encodeURIComponent(ordering)}`;

    return authAxios
      .get(url)
      .then((response) => {
        const results = response.data?.results ?? response.data ?? [];
        const totalCount = response.data?.count ?? results.length;
        const data = Array.isArray(results) ? results.map(mapUserFromApi) : [];
        return {
          data,
          page: query.page,
          totalCount,
        };
      })
      .catch((err) => {
        const message =
          err.response?.data?.detail ||
          err.response?.data?.message ||
          err.message ||
          "Failed to load users.";
        toast.error(message);
        return { data: [], page: query.page, totalCount: 0 };
      });
  };

  const handleRemove = (event, rowData) => {
    if (typeof onRemove === "function") {
      onRemove(rowData.id);
      if (tableRef.current?.onQueryChange) {
        tableRef.current.onQueryChange();
      }
    }
  };

  return (
    <ThemeProvider theme={theme}>
      <div className="material-table-wrapper" style={{ position: "relative" }}>
        <style>{`
          @keyframes users-table-spin {
            to { transform: rotate(360deg); }
          }
        `}</style>
        <MaterialTable
          tableRef={tableRef}
          title=""
          columns={columns}
          data={fetchData}
          components={{
            OverlayLoading: TableOverlayLoading,
          }}
          options={{
            search: true,
            searchFieldAlignment: "right",
            searchPlaceholder: "Search",
            paging: true,
            pageSize: 5,
            pageSizeOptions: [5, 10, 20],
            actionsColumnIndex: -1,
            headerStyle: headerStyles(),
            rowStyle: rowStyles(),
            debounceInterval: 400,
          }}
          onRowClick={(event, rowData) => {
            console.log(rowData);
            if (typeof onRowClick === "function") {
              onRowClick(rowData);
            }
          }}
          actions={
            typeof onRemove === "function"
              ? [
                  {
                    icon: () => <Delete />,
                    tooltip: "Remove user",
                    onClick: handleRemove,
                  },
                ]
              : []
          }
          localization={{
            toolbar: {
              searchPlaceholder: "Search",
            },
            header: {
              actions: "Actions",
            },
            body: {
              emptyDataSourceMessage: "No users to display",
            },
            pagination: {
              labelRowsPerPage: "",
              labelRowsSelect: "rows",
              labelDisplayedRows: "{from}-{to} of {count}",
              firstTooltip: "First page",
              previousTooltip: "Previous page",
              nextTooltip: "Next page",
              lastTooltip: "Last page",
            },
          }}
        />
      </div>
    </ThemeProvider>
  );
}

export default UsersTable;
