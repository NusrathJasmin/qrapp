import React, { useContext, useEffect, useState, useRef } from "react";
import MaterialTable from "@material-table/core";
import { ThemeProvider } from "@mui/material/styles";
import { authAxios } from "../../axiosInstance";
import { useNavigate } from "react-router-dom";
import { QRContext } from "../../Context/QRContext";
import AuthContext from "../../Context/AuthContext";
import QRMaker from "./QRMaker";
import GetQRCodeName from "../../components/popup/GetQRCodeName";
import { formatDateTime } from "../../helpers/FormatDateTime";
import { toast } from "react-toastify";
import useTableStyles from "../../hooks/useTableStyles";
import ButtonFiltter from "../../components/ButtonFilter";
import EditButton from "../../components/EditButton"

/** Custom loading overlay – same style as UsersTable */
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
            animation: "users-table-spin 0.8s linear infinite",
          }}
        />
        <span style={{ fontSize: 14, color: "#64748b", fontWeight: 500 }}>Loading…</span>
      </div>
    </div>
  );
}

function QRList({ id = null }) {
  const navigate = useNavigate();
  const tableRef = useRef(null);
  const { userData } = useContext(AuthContext);
  const isAdmin =
    typeof userData?.user_type === "string" &&
    userData.user_type.trim().toLowerCase() === "admin";
  const {
    updateQRProps,
    setEditItem,
    setEdit,
    setQrName,
    setQRType,
  } = useContext(QRContext);
  const [editName, setEditName] = useState(false);
  const { theme, headerStyles, rowStyles } = useTableStyles();
  const [activeTab, setActiveTab] = useState("All QR Codes");

  const refreshList = () => tableRef.current?.onQueryChange?.();

  useEffect(() => {
    refreshList();
  }, [activeTab]);

  const handleStatusChange = (rowData) => {
    authAxios
      .patch(`/api/qrcode_contact_app/qrcode_update_retrive/${rowData.id}`, {
        status: rowData.status === "Active" ? "Inactive" : "Active",
      })
      .then(() => {
        toast.success("QR updated");
        refreshList();
      })
      .catch(() => toast.error("Error updating QR"));
  };

  const handleEditName = (rowData) => {
    setQrName(rowData.name);
    setEditItem(rowData.id);
    setEditName(true);
  };


  const fetchData = (query) => {
    const limit = query.pageSize;
    const offset = query.page * query.pageSize;
    const search = query.search ?? "";
    const orderBy = query.orderBy?.field || "create_time";
    const orderDir = query.orderDirection === "asc" ? "" : "-";
    const ordering = `${orderDir}${orderBy}`;

    let url = `/api/qrcode_contact_app/qrcode_list_create?limit=${limit}&offset=${offset}&search=${encodeURIComponent(search)}&ordering=${encodeURIComponent(ordering)}`;

    if (Number(id)) {
      url += `&user_id=${id}&show_all_qr=true`;
    } else if (activeTab === "All QR Codes") {
      url += `&show_all_qr=true`;
    }


    return authAxios
      .get(url)
      .then((res) => {
        const results = res.data?.results ?? [];
        const totalCount = res.data?.count ?? results.length;

        return { data: results, page: query.page, totalCount };
      })
      .catch((err) => {
        const message =
          err.response?.data?.detail ||
          err.response?.data?.message ||
          err.message ||
          "Unable to load QR list";
        toast.error(message);
        return { data: [], page: query.page, totalCount: 0 };
      });
  };

  const handleEdit = (rowData) => {
    if (rowData.qr_type === "Dynamic" && rowData.page === "URL") {
      setQRType("URL");
      setEditItem(rowData.id);
      setEdit(true);
      navigate(`/editurl/${rowData.id}`);
    } else if (rowData.qr_type === "Dynamic" && rowData.page === "Digital Business Card") {
      setQRType("Digital Business Card");
      setEditItem(rowData.id);
      setEdit(true);
      navigate(`/editbusinesscard/${rowData.id}`);
    } else if (rowData.qr_type === "Dynamic" && rowData.page === "Pdf Item") {
      setQRType("PDF");
      setEditItem(rowData.id);
      setEdit(true);
      navigate(`/editpdf/${rowData.id}`);
    } else if (rowData.qr_type === "Dynamic" && rowData.page === "Pdf Gallery") {
      setQRType("PDF Gallery");
      setEditItem(rowData.id);
      setEdit(true);
      navigate(`/editpdfgallery/${rowData.id}`);
    }
  };

  const columns = [
    {
      title: "Name",
      field: "name",
      render: (rowData) => (
        <div className="flex flex-col gap-0.5">
          <span className="font-semibold text-slate-900">{rowData.name || "—"}</span>
          {rowData.page !== "WiFi" && rowData.short_url && (
            <a
              href={rowData.short_url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[11px] text-violet-600 hover:underline truncate max-w-[180px]"
            >
              {rowData.short_url}
            </a>
          )}
        </div>
      ),
    },
    { title: "QR Type", field: "qr_type", render: (row) => row.qr_type || "—" },
    { title: "Page", field: "page", render: (row) => row.page || "—" },
    {
      title: "Scans",
      field: "scanned_count",
      render: (rowData) =>
        rowData.page !== "WiFi" && rowData.page !== "Pdf Item" ? (
          <div className="flex flex-col gap-0.5">
            <span>{rowData.scanned_count ?? 0} scans</span>
            <button
              type="button"
              className="text-[11px] text-violet-600 hover:underline text-left"
              onClick={() => navigate(`/analytics/${rowData.id}`)}
            >
              View Analytics
            </button>
          </div>
        ) : (
          <button
            type="button"
            className="text-[11px] text-violet-600 hover:underline text-left"
            onClick={() => navigate(`/analytics/${rowData.id}`)}
          >
            View QR Code
          </button>
        ),
    },
    {
      title: "Created",
      field: "create_time",
      render: (row) => (row.create_time ? formatDateTime(row.create_time) : "—"),
    },
    {
      title: "QR Code",
      field: "short_url",
      render: (rowData) => (
        <div className="flex items-center justify-center">
          <QRMaker data={rowData.short_url} style={rowData.style} size={56} />
        </div>
      ),
    },
    ...(isAdmin
      ? [
          {
            title: "Created By",
            field: "created_by__full_name",
            render: (rowData) => rowData.created_by?.full_name || "—",
          },
        ]
      : []),
    {
      title: "Actions",
      field: "actions",
      sorting: false,
      render: (rowData) =>
        // rowData.page === "URL" ? null : 
      (
          <div className="flex flex-wrap gap-2">
            <EditButton
              disabled={rowData.qr_type === "Static" || rowData.page === "URL" || rowData.page === "WiFi" }
              onClick={() => handleEdit(rowData)}
            />
            {rowData.page === "Digital Business Card" && (
              <button
                type="button"
                className="text-xs px-2 py-1 rounded-lg bg-slate-700 text-white hover:bg-slate-800"
                onClick={() => handleStatusChange(rowData)}
              >
                {rowData.status === "Active" ? "Deactivate" : "Activate"}
              </button>
            )}
          </div>
        ),
    },
  ];

  return (
    <>
      <ThemeProvider theme={theme}>
        <div className="material-table-wrapper" style={{ position: "relative" }}>
          {!Number(id) && userData?.user_type === "Admin" && <ButtonFiltter
            FilterStatus={["All QR Codes", "My QR Codes"]}
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            styles={{ top: 10, left: 12 }}
          />}
          <style>{`@keyframes users-table-spin { to { transform: rotate(360deg); } }`}</style>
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
              headerStyle: headerStyles(),
              rowStyle: rowStyles(),
              debounceInterval: 400,
              padding: "normal",
            }}
            localization={{
              toolbar: { searchPlaceholder: "Search" },
              body: { emptyDataSourceMessage: "No QR codes yet." },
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
      <GetQRCodeName
        open={editName}
        close={() => setEditName(false)}
        onSuccess={refreshList}
        redirectOnEdit={false}
        isEdit={true}
      />
    </>
  );
}

export default QRList;