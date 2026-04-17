import React, { useContext, useState } from "react";
import { Modal, Box } from "@mui/material";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { QRContext } from "../../../../Context/QRContext";
import { FormContext } from "../../../../Context/DataContext";
import TemplateContext from "../../../../Context/TemplateContext";
import { authAxios } from "../../../../axiosInstance";
import { buildQrStylePayload } from "../../../../helpers/buildQrStylePayload";
import { buildProductApiPayload } from "../../../../helpers/buildProductPayload";
import {
  buildPagesDestinationUrl,
  baseURLForFrontend,
} from "../../../../helpers/baseURL";
import { selectProductData, resetProductData } from "../../../../Store/Product";
import Spinner from "../../../HelperComponents/spinner";

const modalStyle = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: window.innerWidth <= 600 ? "90%" : 480,
  maxWidth: "95vw",
  outline: "none",
};

const cardClass =
  "bg-white rounded-3xl border border-slate-200/80 shadow-[0_20px_60px_rgba(15,23,42,0.18)] p-5 md:p-7";
const titleClass = "text-lg font-semibold text-slate-900 tracking-tight";
const inputClass =
  "w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-400/70 focus:border-violet-400 transition-colors";
const btnCancelClass =
  "w-full sm:w-auto inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-slate-300 transition-colors";
const btnSaveClass =
  "w-full sm:w-auto min-w-[120px] inline-flex items-center justify-center rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-violet-700 focus:outline-none focus:ring-2 focus:ring-violet-400/70 focus:ring-offset-1 transition-colors disabled:opacity-60 disabled:cursor-not-allowed";

function ProductSaveModal({ isOpen, onClose }) {
  const pagesRoot = String(baseURLForFrontend || "").replace(/\/+$/, "");
  const prefix = `${pagesRoot}/pages/`;
  const productData = useSelector(selectProductData);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
  const {
    qrName,
    setQrName,
    pathEnd,
    setpathEnd,
    qrProps,
    updateLink,
    resetState,
    edit,
  } = useContext(QRContext);
  const { resetToInitialState } = useContext(FormContext);
  const { resetTemplateData } = useContext(TemplateContext);
  const [waitingForAxios, setWaitingForAxios] = useState(false);

  const validate = () => {
    const hasNamedProduct = (productData?.product_section?.products || []).some((row) =>
      String(row?.name ?? "").trim()
    );
    if (!hasNamedProduct) {
      toast.error("Please enter at least one product name.");
      return false;
    }
    if (!String(qrName || "").trim()) {
      toast.error("Please enter a QR name.");
      return false;
    }
    return true;
  };

  const handleSave = async () => {
    if (!validate()) return;
    setWaitingForAxios(true);
    try {
      let shortCode = String(pathEnd || "").trim();
      if (!edit && !shortCode) {
        const res = await authAxios.get(
          "/api/qrcode_contact_app/generate_short_url_code"
        );
        shortCode = String(res?.data?.short_url_code || "").trim();
        if (shortCode) {
          setpathEnd(shortCode);
          updateLink(shortCode);
        }
      }
      if (!shortCode) {
        toast.error(
          edit
            ? "Missing short link for this QR."
            : "Unable to generate short URL code."
        );
        return;
      }

      const body = {
        page: "Product",
        name: qrName,
        qr_type: "Dynamic",
        short_url: buildPagesDestinationUrl(shortCode),
        short_url_code: shortCode,
        style: buildQrStylePayload(qrProps),
        ...buildProductApiPayload(productData),
      };
      if (edit && id) {
        await authAxios.patch(
          `/api/qrcode_contact_app/qrcode_update_retrive/${id}`,
          body
        );
        toast.success("Product QR updated.");
      } else {
        await authAxios.post("/api/qrcode_contact_app/qrcode_list_create", body);
        toast.success("Product QR saved.");
        dispatch(resetProductData());
      }
      resetToInitialState();
      resetState();
      resetTemplateData();
      if (!edit) setQrName("");
      onClose();
      navigate("/dashboard");
    } catch (err) {
      const msg =
        err.response?.data?.detail ||
        err.response?.data?.message ||
        err.message ||
        "Error saving product QR.";
      toast.error(typeof msg === "string" ? msg : "Error saving product QR.");
    } finally {
      setWaitingForAxios(false);
    }
  };

  return (
    <Modal open={isOpen} onClose={onClose} aria-labelledby="product-save-modal">
      <Box sx={modalStyle} className={cardClass}>
        <h2 id="product-save-modal" className={titleClass}>
          {edit ? "Update product QR" : "Save product QR"}
        </h2>
        <p className="text-slate-600 text-sm mt-2">
          {edit
            ? "Update the QR name if needed. The short link stays the same. Product page and QR style are saved."
            : "Name your QR code. A short link is created automatically when you save."}
        </p>
        <input
          type="text"
          placeholder="e.g. Spring catalog QR"
          value={qrName}
          onChange={(e) => setQrName(e.target.value)}
          className={`${inputClass} mt-4 ${edit && pathEnd ? "mb-3" : "mb-6"}`}
        />
        {edit && pathEnd ? (
          <p className="text-xs text-slate-500 mb-6 break-all">
            <span className="font-medium text-slate-600">Short link: </span>
            {prefix}
            {pathEnd}
          </p>
        ) : null}
        <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2.5">
          <button type="button" className={btnCancelClass} onClick={onClose}>
            Cancel
          </button>
          <button
            type="button"
            className={btnSaveClass}
            onClick={handleSave}
            disabled={waitingForAxios}
          >
            {waitingForAxios ? <Spinner /> : edit ? "Update" : "Save"}
          </button>
        </div>
      </Box>
    </Modal>
  );
}

export default ProductSaveModal;
