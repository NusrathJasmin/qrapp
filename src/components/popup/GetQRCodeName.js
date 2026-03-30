import { useContext, useState } from "react";
import { createPortal } from "react-dom";
import { authAxios } from "../../axiosInstance";
import { QRContext } from "../../Context/QRContext";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import Spinner from "../HelperComponents/spinner";
import ModernButton from "../ui/ModernButton";


const GetQRCodeName = ({
  open,
  close,
  isEdit,
  onSuccess,
  redirectOnEdit = true,
}) => {
  const navigate = useNavigate();
  const { qrProps, Dynamic, qrName, setQrName, editItem, resetState } =
    useContext(QRContext);
  const [waitingForAxios, setWaitingForAxios] = useState(false);

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
     
    if (!isEdit) {
      const dataToSend = {
        page: "URL",
        name: qrName,
        qr_type: Dynamic ? "Dynamic" : "Static",
        short_url: qrProps.data,
        style: {
          dot_color: qrProps.color,
          eye_color: qrProps.cornerSquareColor,
          eye_ball_color: qrProps.cornerDotColor,
          bg_color: qrProps.bgColor,
          dot_type: qrProps.dotType,
          eye_frame_type: qrProps.cornerSquareType,
          eye_ball_type: qrProps.cornerDotType,
          custom_css: "",
          logo: qrProps.logo,
        },
      };
    
    
      setWaitingForAxios(true);
      authAxios
        .post("/api/qrcode_contact_app/qrcode_list_create", dataToSend)
        .then(() => {
          toast.success("QR Saved");
          resetState();
          setWaitingForAxios(false);
          close();
        })
        .catch(() => {
          toast.error("Error saving QR");
          setWaitingForAxios(false);
          close();
        });

    
    }
    else {
      const dataToSend = {
        name: qrName,
      };
      setWaitingForAxios(true);
      authAxios
        .patch(
          `/api/qrcode_contact_app/qrcode_update_retrive/${editItem}`,
          dataToSend
        )
        .then(() => {
          resetState();
          setWaitingForAxios(false);
          toast.success("QR updated");
          if (typeof onSuccess === "function") onSuccess();
          if (redirectOnEdit) navigate("/home");
          close();
        })
        .catch(() => {
          setWaitingForAxios(false);
          toast.error("Error updating name");
          close();
        });

    }
  };

  if (!open) return null;
  if (typeof document === "undefined" || !document.body) return null;

  const modalContent = (
    <div
      className="qr-save-portal"
      role="dialog"
      aria-modal="true"
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div className="qr-save-card" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="qr-save-close"
          onClick={close}
          aria-label="Close"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        <div className="qr-save-card__body">
          <p className="text-xs font-semibold tracking-wider text-violet-700">
            QR DETAILS
          </p>
          <h3 className="qr-save-title mt-1">
            {isEdit ? "Edit QR Name" : "Name your QR code"}
          </h3>
          <p className="qr-save-subtitle">
            This helps you find and manage your QR codes later.
          </p>

          <form onSubmit={handleSubmit} className="mt-4 space-y-4">
            <input
              type="text"
              placeholder="e.g. Spring campaign QR"
              value={qrName}
              onChange={(e) => setQrName(e.target.value)}
              className="qr-save-input"
              autoFocus
            />

            <div className="qr-save-actions">
              <ModernButton
                type="button"
                variant="outline"
                size="md"
                onClick={close}
                className="flex-1 min-w-[140px]"
              >
                Cancel
              </ModernButton>
              <ModernButton
                type="submit"
                variant="landingPrimary"
                size="md"
                disabled={waitingForAxios || !qrName?.trim()}
                className="flex-1 min-w-[140px]"
              >
                {waitingForAxios ? <Spinner /> : "Save"}
              </ModernButton>
            </div>
          </form>
        </div>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
};

export default GetQRCodeName;
