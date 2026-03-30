import React, { useRef, useState } from "react";
import MaterialTable from "@material-table/core";
import { ThemeProvider } from "@mui/material/styles";
import Delete from "@material-ui/icons/Delete";
import { authAxios } from "../../axiosInstance";
import { toast } from "react-toastify";
import useTableStyles from "../../hooks/useTableStyles";
import AddContactModal from "./AddContactModal";

/** Show "—" when value is missing or blank */
function emptyToDash(value) {
  if (value == null) return "—";
  const s = String(value).trim();
  return s === "" ? "---" : s;
}

/** Map API row to table row (support snake_case or camelCase) */
function mapContactFromApi(row) {
  if (!row) return null;
  const name =
    (row.name ?? row.full_name ?? `${row.first_name ?? ""} ${row.last_name ?? ""}`.trim()) || "—";
  return {
    id: row.id,
    name: emptyToDash(name),
    email: emptyToDash(row.email),
    phone: emptyToDash(row.phone ?? row.phone_number ?? row.contact_number),
    message: emptyToDash(row.message ?? row.enquiry ?? row.comment),
    enquiry: emptyToDash(row.enquiry ?? row.message ?? row.comment),
    createdAt: row.created_at ?? row.created ?? row.date ?? null,
    created_by_name: emptyToDash(row.created_by_name ?? row.createdByName),
    source: emptyToDash(row.source ?? row.submission_type),
  };
}

/** Custom loading overlay */
function TableOverlayLoading() {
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
            animation: "enquiry-table-spin 0.8s linear infinite",
          }}
        />
        <span style={{ fontSize: 14, color: "#64748b", fontWeight: 500 }}>Loading…</span>
      </div>
    </div>
  );
}

function EnquiryContacts() {
  const tableRef = useRef(null);
  const [addModalOpen, setAddModalOpen] = useState(false);
  const { theme, headerStyles, rowStyles } = useTableStyles();

  const fetchData = (query) => {
    const limit = query.pageSize;
    const offset = query.page * query.pageSize;
    const search = query.search ?? "";
    const orderBy = query.orderBy?.field ?? "id";
    const orderDir = query.orderDirection === "asc" ? "" : "-";
    const ordering = `${orderDir}${orderBy}`;

    const url = `/api/qrcode_contact_app/contact_enquiry_list?limit=${limit}&offset=${offset}&search=${encodeURIComponent(search)}&ordering=${encodeURIComponent(ordering)}`;

    return authAxios
      .get(url)
      .then((response) => {
        const results = response.data?.results ?? response.data ?? [];
        const totalCount = response.data?.count ?? (Array.isArray(results) ? results.length : 0);
        const data = Array.isArray(results) ? results.map(mapContactFromApi) : [];
        return { data, page: query.page, totalCount };
      })
      .catch((err) => {
        const message =
          err.response?.data?.detail ||
          err.response?.data?.message ||
          err.message ||
          "Failed to load enquiry contacts.";
        toast.error(message);
        return { data: [], page: query.page, totalCount: 0 };
      });
  };

  const formatDate = (isoString) => {
    if (!isoString) return "—";
    try {
      return new Date(isoString).toLocaleString("en-US", {
        year: "numeric",
        month: "short",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      });
    } catch {
      return "—";
    }
  };

  const columns = [
    { title: "Name", field: "name", render: (row) => emptyToDash(row.name) },
    { title: "Email", field: "email", render: (row) => emptyToDash(row.email) },
    { title: "Phone", field: "phone", render: (row) => emptyToDash(row.phone) },
    {
      title: "Message",
      field: "enquiry",
      render: (row) => (
        <span className="line-clamp-2 max-w-[200px]" title={emptyToDash(row.enquiry)}>
          {emptyToDash(row.enquiry)}
        </span>
      ),
    },
    {
      title: "Submission type",
      field: "source",
      render: (row) => emptyToDash(row.source),
    },
    {
      title: "Created Date",
      field: "createdAt",
      render: (row) => formatDate(row.createdAt),
    },
    {
      title: "Created By",
      field: "created_by_name",
      render: (row) => emptyToDash(row.created_by_name),
    },
  ];

  const handleAddSuccess = () => {
    tableRef.current?.onQueryChange?.();
  };

  const handleDelete = (event, rowData) => {
    authAxios
      .delete(`/api/qrcode_contact_app/contact_enquiry_detail/${rowData.id}`)
      .then(() => {
        toast.success("Contact removed.");
        tableRef.current?.onQueryChange?.();
      })
      .catch((err) => {
        const message =
          err.response?.data?.detail ||
          err.response?.data?.message ||
          err.message ||
          "Failed to delete contact.";
        toast.error(message);
      });
  };

  return (
    <div className="w-full bg-white border border-slate-200/70 p-5 md:p-6 flex flex-col gap-4">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h3 className="text-base md:text-lg font-semibold text-slate-900">
            Enquiry contacts
          </h3>
          <p className="text-[11px] md:text-xs text-slate-500 mt-1">
            All contacts submitted through your enquiry or contact forms.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setAddModalOpen(true)}
          className="h-10 px-4 rounded-xl bg-violet-600 text-white text-sm font-semibold shadow-md hover:bg-violet-700 inline-flex items-center justify-center gap-2"
        >
          <span className="text-lg leading-none" aria-hidden>+</span>
          Add contact
        </button>
      </div>
      <ThemeProvider theme={theme}>
        <div className="material-table-wrapper" style={{ position: "relative" }}>
          <style>{`@keyframes enquiry-table-spin { to { transform: rotate(360deg); } }`}</style>
          <MaterialTable
            tableRef={tableRef}
            title=""
            columns={columns}
            data={fetchData}
            components={{ OverlayLoading: TableOverlayLoading }}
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
            actions={[
              {
                icon: () => <Delete />,
                tooltip: "Delete contact",
                onClick: handleDelete,
              },
            ]}
            localization={{
              toolbar: { searchPlaceholder: "Search" },
              header: { actions: "Actions" },
              body: { emptyDataSourceMessage: "No enquiry contacts yet." },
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
      <AddContactModal
        open={addModalOpen}
        onClose={() => setAddModalOpen(false)}
        onSuccess={handleAddSuccess}
      />
    </div>
  );
}

export default EnquiryContacts;
