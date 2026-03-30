import React, { useContext, useEffect, useState } from "react";
import { QRContext } from "../../Context/QRContext";
import Spinner from "../HelperComponents/spinner";
import { authAxios } from "../../axiosInstance";
import { toast } from "react-toastify";
import ModernButton from "../ui/ModernButton";

/** ZXing-style Wi‑Fi QR: escape \ ; , : in SSID/password */
function escapeWifiQrValue(value) {
  return String(value).replace(/([\\;,":])/g, "\\$1");
}

function buildWifiQrPayload(encryption, ssid, password) {
  const s = escapeWifiQrValue(ssid);
  if (encryption === "None") {
    return `WIFI:T:nopass;S:${s};;`;
  }
  const t = encryption === "WEP" ? "WEP" : "WPA";
  const p = escapeWifiQrValue(password);
  return `WIFI:T:${t};S:${s};P:${p};;`;
}

function WiFiForm() {
  const { updateQRProps,qrProps ,resetState} = useContext(QRContext);
  const [isExpanded, setIsExpanded] = useState(true);
  const [ssid, setSsid] = useState("");
  const [password, setPassword] = useState("");
  const [encryption, setEncryption] = useState("WPA");
  const [wifiQRData, setWifiQRData] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false); // Modal state
  const [qrName, setQrName] = useState(""); // QR name input
  const [isDynamic, setIsDynamic] = useState(false); // Dynamic checkbox
  const [waitingForAxios, setWaitingForAxios] = useState(false);

  // Generate WiFi QR data (raw WIFI:…;; string — not a URL)
  useEffect(() => {
    const qrData = buildWifiQrPayload(encryption, ssid, password);
    setWifiQRData(qrData);
    updateQRProps("data", qrData);
  }, [ssid, encryption, password]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsModalOpen(true); 
  };

  const handleSaveQR = () => {
  
    const dataToSend = {
        page: "WiFi",
        name: qrName,
        qr_type: isDynamic ? "Dynamic" : "Static",
        short_url: wifiQRData,
        style :{
          dot_color: qrProps.color,
          eye_color: qrProps.cornerSquareColor,
          eye_ball_color: qrProps.cornerDotColor,
          bg_color: qrProps.bgColor,
          dot_type: qrProps.dotType,
          eye_frame_type: qrProps.cornerSquareType,
          eye_ball_type: qrProps.cornerDotType,
          custom_css: "",
          logo:qrProps.logo
        }
      };
    
    
    console.log(dataToSend);
    setWaitingForAxios(true);
    authAxios
      .post("/api/qrcode_contact_app/qrcode_list_create", dataToSend)
      .then((res) => {
        console.log(res);
        toast.success("QR Saved")
        resetState()
        setWaitingForAxios(false)
        setIsModalOpen(false); 
      })
      .catch((errors) => {
        console.log(errors);
        toast.error("Error saving QR")
        // resetState()
        setWaitingForAxios(false)
        setIsModalOpen(false); 
      });

  };

  return (
    <div className="h-100 w-full md:w-4/6 mx-auto">
      <div className="p-4 md:p-6 bg-white shadow-xl rounded-3xl border border-slate-200/70">
        <div className="flex items-start gap-3">
          <div className="h-10 w-10 rounded-2xl bg-violet-500/10 border border-violet-200 flex items-center justify-center">
            <span className="text-violet-700 font-bold">Wi</span>
          </div>
          <div>
            <h2 className="text-lg md:text-2xl font-semibold text-slate-900 tracking-tight">
              WiFi QR code
            </h2>
            <p className="text-[11px] md:text-xs text-slate-500 mt-0.5">
              Let people join your WiFi instantly by scanning a secure QR code.
            </p>
          </div>
        </div>

        <div className="w-full h-px bg-slate-200/80 mt-5" />

        <form className="mt-6 space-y-6" onSubmit={handleSubmit}>
          <div className="p-4 md:p-5 bg-[#f7f5ff] rounded-2xl border border-slate-200/60">
            <div className="flex justify-between items-center gap-3">
              <div>
                <p className="text-xs font-semibold tracking-wider text-violet-700">
                  WIFI DETAILS
                </p>
                <h3 className="text-sm font-semibold text-slate-900 mt-0.5">
                  Network information
                </h3>
              </div>
              {/* <button
                type="button"
                onClick={() => setIsExpanded(!isExpanded)}
                className="inline-flex items-center justify-center h-8 w-8 rounded-full border border-slate-200 bg-white text-slate-500 hover:text-violet-700 hover:border-violet-300 text-lg leading-none"
                aria-label={isExpanded ? "Collapse WiFi section" : "Expand WiFi section"}
              >
                {isExpanded ? "−" : "+"}
              </button> */}
            </div>

            {isExpanded && (
              <div className="flex flex-col md:mt-4 mt-3 gap-4">
                <div className="flex flex-col gap-2">
                  <label className="block text-xs font-medium text-slate-700">
                    WiFi SSID
                  </label>
                  <input
                    type="text"
                    placeholder="Enter WiFi name (SSID)"
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-300 focus:border-violet-400 transition"
                    value={ssid}
                    onChange={(e) => setSsid(e.target.value)}
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label className="block text-xs font-medium text-slate-700">
                    WiFi password
                  </label>
                  <input
                    type="password"
                    placeholder="Enter WiFi password"
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-300 focus:border-violet-400 transition"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label className="block text-xs font-medium text-slate-700">
                    Encryption type
                  </label>
                  <p className="text-[11px] text-slate-500">
                    Choose the security mode that matches your router settings.
                  </p>
                  <div className="inline-flex flex-wrap gap-2 mt-1">
                    <button
                      type="button"
                      onClick={() => setEncryption("WPA")}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium border transition ${
                        encryption === "WPA"
                          ? "bg-violet-600 text-white border-violet-600 shadow-sm"
                          : "bg-white text-slate-700 border-slate-200 hover:border-violet-300 hover:text-violet-700"
                      }`}
                    >
                      WPA / WPA2
                    </button>
                    <button
                      type="button"
                      onClick={() => setEncryption("WEP")}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium border transition ${
                        encryption === "WEP"
                          ? "bg-violet-600 text-white border-violet-600 shadow-sm"
                          : "bg-white text-slate-700 border-slate-200 hover:border-violet-300 hover:text-violet-700"
                      }`}
                    >
                      WEP
                    </button>
                    <button
                      type="button"
                      onClick={() => setEncryption("None")}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium border transition ${
                        encryption === "None"
                          ? "bg-violet-600 text-white border-violet-600 shadow-sm"
                          : "bg-white text-slate-700 border-slate-200 hover:border-violet-300 hover:text-violet-700"
                      }`}
                    >
                      No encryption
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="flex justify-center pt-2">
            <ModernButton type="submit" fullWidth size="lg" variant="landingPrimary">
              Save WiFi QR code
            </ModernButton>
          </div>
        </form>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div
          className="qr-save-portal"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsModalOpen(false);
          }}
        >
          <div className="qr-save-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="qr-save-close"
              onClick={() => setIsModalOpen(false)}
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
                SAVE WIFI QR
              </p>
              <h3 className="qr-save-title mt-1">Name your WiFi QR code</h3>
              <p className="qr-save-subtitle">
                This helps you find this network quickly in your dashboard later.
              </p>

              <div className="mt-4 space-y-4">
                <div className="space-y-1">
                  <label className="block text-xs font-medium text-slate-700">
                    QR code name
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Office WiFi, Guest network"
                    className="qr-save-input"
                    value={qrName}
                    onChange={(e) => setQrName(e.target.value)}
                  />
                </div>

                <label className="inline-flex items-center gap-2 text-xs text-slate-700 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    className="rounded border-slate-300 text-violet-600 focus:ring-violet-400"
                    checked={isDynamic}
                    onChange={(e) => setIsDynamic(e.target.checked)}
                  />
                  <span>Make this WiFi QR dynamic (editable and trackable)</span>
                </label>
              </div>

              <div className="qr-save-actions mt-5">
                <ModernButton
                  type="button"
                  variant="outline"
                  size="md"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 min-w-[140px]"
                >
                  Cancel
                </ModernButton>
                <ModernButton
                  type="button"
                  variant="landingPrimary"
                  size="md"
                  onClick={handleSaveQR}
                  className="flex-1 min-w-[140px]"
                  disabled={waitingForAxios || !qrName?.trim()}
                >
                  {waitingForAxios ? <Spinner /> : "Save"}
                </ModernButton>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default WiFiForm;
