import React, {useRef, useState } from "react";
import MaterialTable from "@material-table/core";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { authAxios } from "../../axiosInstance";
import EditIcon from "@mui/icons-material/Edit";
import Spinner from "../../components/HelperComponents/spinner";
import DeleteIcon from "@mui/icons-material/Delete";
import {
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
} from "@mui/material";

function TagList() {
  const navigate = useNavigate();
  const tableRef = useRef();
  const urlBackup = useRef("");
  const totalRecordsCount = useRef(0);
  const [filterEnabled] = useState(false);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [trainingVersion, setTrainingVersion] = useState("");
  const [isTraining, setIsTraining] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [deleteRowData, setDeleteRowData] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const columns = [
    {
      title: "ID",
      field: "id",
      render: (rowData) => <>{rowData.id ? rowData.id : "----"}</>,
    },
    {
      title: "Tag",
      field: "tag",
      render: (rowData) => <>{rowData.tag ? rowData.tag : "----"}</>,
    },
    {
      title: "Context",
      field: "context",
      render: (rowData) => <>{rowData.context ? rowData.context : "----"}</>,
    },
  ];

  const handleTrainSubmit = (e) => {
    e.preventDefault();
    setIsTraining(true);

    authAxios
      .post(
        "/api/qrcode_contact_app/train_data_for_chat_bot",
        { version: trainingVersion },
        { timeout: 5 * 60 * 1000 }
      )
      .then((res) => {
        toast.success("Training started successfully");
        setIsModalOpen(false);
        setTrainingVersion("");
      })
      .catch((error) => {
        toast.error(error);
      })
      .finally(() => {
        setIsTraining(false);
      });
  };

  const handleEdit = (rowData) => {
    navigate("/edit", { state: { rowData } });
  };

  const handleDelete = (rowData) => {
    setDeleteRowData(rowData);
    setDeleteDialogOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (!deleteRowData) return;

    setIsDeleting(true);
    try {
      await authAxios.delete(
        `/api/qrcode_contact_app/intents/${deleteRowData.id}`
      );
      toast.success("Intent deleted successfully");

      // Refresh the table
      if (tableRef.current) {
        tableRef.current.onQueryChange();
      }
    } catch (error) {
      toast.error(error || "Failed to delete intent");
    } finally {
      setIsDeleting(false);
      setDeleteDialogOpen(false);
      setDeleteRowData(null);
    }
  };

  const handleCancelDelete = () => {
    setDeleteDialogOpen(false);
    setDeleteRowData(null);
  };

  return (
    <div style={{ overflow: "hidden", padding: "25px" }}>
      <div className="flex items-center justify-end mb-10 gap-4">
        <button
          type="submit"
          className=" bg-green-600 text-white p-3 rounded-md hover:bg-green-700 transition-colors"
          onClick={() => {
            navigate("/test");
          }}
        >
          Add New
        </button>

        <button
          type="button"
          className=" bg-blue-600 text-white p-3 rounded-md hover:bg-blue-700 transition-colors"
          onClick={() => setIsModalOpen(true)}
        >
          Train Chatbot
        </button>
      </div>
      <MaterialTable
        title=" "
        columns={columns}
        tableRef={tableRef}
        data={(query) => {
          return new Promise((resolve, reject) => {
            let orderBy = "";
            if (query.orderBy) {
              orderBy =
                query.orderDirection === "asc"
                  ? `&ordering=-${query.orderBy?.field}`
                  : `&ordering=${query.orderBy?.field}`;
            }
            let url = `/api/qrcode_contact_app/intents?limit=${
              query.pageSize
            }&offset=${query.pageSize * query.page}&search=${
              query.search
            }${orderBy}`;
            urlBackup.current = url;

            authAxios
              .get(url)
              .then((response) => {
                totalRecordsCount.current = response.data?.count;
                const List = response.data?.results;

                resolve({
                  data: List,
                  page: query.page,
                  totalCount: response.data?.count,
                });
              })
              .catch((error) => {
                reject({
                  data: [],
                  page: query.page,
                  totalCount: 0,
                });
              });
          });
        }}
        options={{
          exportFileName: "QR List",
          // exportAllData: true,
          actionsColumnIndex: -1,
          // columnsButton: true,
          // exportButton: true,
          debounceInterval: 500,
          filtering: filterEnabled,
          rowStyle: (rowData, index) => ({
            backgroundColor: index % 2 === 0 ? "#F0F8FF" : "#f0f0ff", // Light blue and light gray alternating
            fontSize: "14px",
          }),
          headerStyle: {
            backgroundColor: "#172554 ",
            color: "#FFF",
            fontWeight: "bold",
            fontSize: "16px",
            padding: "12px",
          },
          actionsCellStyle: {
            padding: "8px",
            paddingRight: "22px",
            textAlign: "center",
          },
        }}
        actions={[
          (rowData) => ({
            icon: () => (
              <EditIcon
                style={{
                  color: "#172554",
                  fontSize: "24px",
                  cursor: "pointer",
                }}
              />
            ),
            tooltip: "Edit",
            onClick: (event, rowData) => handleEdit(rowData),
          }),
          (rowData) => ({
            icon: () => (
              <DeleteIcon
                style={{
                  color: "#172554",
                  fontSize: "24px",
                  cursor: "pointer",
                }}
              />
            ),
            tooltip: "Delete",
            onClick: (event, rowData) => handleDelete(rowData),
          }),
        ]}
      />

      <Dialog
        open={deleteDialogOpen}
        onClose={handleCancelDelete}
        PaperProps={{
          style: {
            backgroundColor: "#1F2937", // Dark background
            color: "white",
          },
        }}
      >
        <DialogTitle className="text-white">Confirm Delete</DialogTitle>
        <DialogContent>
          <DialogContentText className="text-white !text-white">
            Are you sure you want to delete the intent with tag "                                 
            {deleteRowData?.tag}"? This action cannot be undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions className="p-4">
          <button
            onClick={handleCancelDelete}
            className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 transition-colors"
            disabled={isDeleting}
          >
            Cancel
          </button>
          <button
            onClick={handleConfirmDelete}
            className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors ml-3"
            disabled={isDeleting}
          >
            {isDeleting ? (
              <div className="flex items-center">
                <Spinner className="w-4 h-4 mr-2" />
                Deleting...
              </div>
            ) : (
              "Delete"
            )}
          </button>
        </DialogActions>
      </Dialog>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-gray-800 p-6 rounded-lg shadow-xl w-96">
            <h2 className="text-xl text-white mb-4">Train Chatbot</h2>
            <form onSubmit={handleTrainSubmit}>
              <div className="mb-4">
                <label className="block text-gray-300 mb-2">Version</label>
                <input
                  type="text"
                  value={trainingVersion}
                  onChange={(e) => setTrainingVersion(e.target.value)}
                  className="w-full bg-gray-700 text-white rounded-md p-2 border border-gray-600 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  required
                />
              </div>
              <div className="flex space-x-3">
                <button
                  type="submit"
                  disabled={isTraining}
                  className="w-1/2 bg-green-600 text-white py-2 rounded-md hover:bg-green-700 transition-colors disabled:bg-green-800"
                >
                  {isTraining ? <Spinner /> : "Start Training"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsModalOpen(false);
                    setTrainingVersion("");
                  }}
                  className="w-1/2 bg-red-600 text-white py-2 rounded-md hover:bg-red-700 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default TagList;