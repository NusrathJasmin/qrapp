import React, { useEffect, useRef, useState } from "react";
import { toast } from "react-toastify";
import { authAxios } from "../../axiosInstance";
import UsersTable from "./UsersTable";
import AddUserModal from "./AddUserModal";
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import OverView from "./OverView";
import QRList from "./QRList";

function ManageUsers() {
  const tableRef = useRef(null);
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [showUserDetails, setShowUserDetails] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [userDetails, setUserDetails] = useState(null);

  const handleRemove = (id) => {
    authAxios
      .delete(`/api/users_api/deleteuser/${id}`)
      .then(() => {
        toast.success("User removed.");
        tableRef.current?.onQueryChange?.();
      })
      .catch((err) => {
        const message =
          err.response?.data?.detail ||
          err.response?.data?.message ||
          err.message ||
          "Failed to remove user.";
        toast.error(message);
      });
  };

  const handleAddSuccess = () => {
    tableRef.current?.onQueryChange?.();
  };

  const handleRowClick = (rowData) => {
    setShowUserDetails(true);
    setSelectedUser(rowData?.id ?? null);
  };

  const handleBackToList = () => {
    setShowUserDetails(false);
    setSelectedUser(null);
    setUserDetails(null);
  };

  useEffect(() => {
    if (selectedUser) {
      authAxios.get(`/api/users_api/userdetails/${selectedUser}`).then((res) => {
        setUserDetails(res.data);
      });
    }
  }, [selectedUser]);

  return (
    <>
    {!showUserDetails &&<div className="w-full bg-white  border border-slate-200/70 p-5 md:p-6 flex flex-col gap-4">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h3 className="text-base md:text-lg font-semibold text-slate-900">
            Team &amp; user management
          </h3>
          <p className="text-[11px] md:text-xs text-slate-500 mt-1">
            Add teammates to your account and manage who can work with your QR
            codes.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setAddModalOpen(true)}
          className="h-10 px-4 rounded-xl bg-violet-600 text-white text-sm font-semibold shadow-md hover:bg-violet-700 inline-flex items-center justify-center gap-2"
        >
          <span className="text-lg leading-none" aria-hidden>+</span>
          Add user
        </button>
      </div>

      <div className="mt-5">
        <UsersTable tableRef={tableRef} onRemove={handleRemove} onRowClick={handleRowClick} />
      </div>

      <AddUserModal
        open={addModalOpen}
        onClose={() => setAddModalOpen(false)}
        onSuccess={handleAddSuccess}
      />
    </div>}
    {showUserDetails && (
      <div className="w-full bg-white border border-slate-200/70 p-5 md:p-6 flex flex-col gap-4">
        <div className="flex flex-row items-center gap-3">
          <button
            type="button"
            onClick={handleBackToList}
            className="inline-flex items-center gap-2 self-start rounded-lg px-2 py-1.5 text-sm font-semibold text-violet-700 hover:bg-violet-50 hover:text-violet-800 transition-colors"
          >
            <ArrowBackIosIcon fontSize="small" />
          </button>
          <h3 className="text-base md:text-lg font-semibold text-slate-900"> {userDetails?.first_name} {userDetails?.last_name}</h3>
        </div>
        <div className="mt-5">
          <OverView id={selectedUser} />
          <div className="mt-5">
          <QRList id={selectedUser} />
          </div>
        </div>
      </div>
    )}
    </>
  );
}

export default ManageUsers;
