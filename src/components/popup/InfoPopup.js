import { useContext, useState } from "react";
import { createPortal } from "react-dom";
import GetQRCodeName from "./GetQRCodeName";
import { QRContext } from "../../Context/QRContext";
import ModernButton from "../ui/ModernButton";

const InfoPopup = ({ open, close }) => {
  const [proceed, setProceed] = useState(false);
  const { setDynamic } = useContext(QRContext);

  const SetNatureOfUrl = (isDynamic) => {
    console.log(isDynamic);
    setDynamic(isDynamic);
    setProceed(true); // show name modal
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
      {proceed ? (
        <GetQRCodeName
          open={proceed}
          close={() => {
            setProceed(false);
            close();
          }}
          isEdit={false}
        />
      ) : (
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
              SAVE SETTINGS
            </p>
            <h3 className="qr-save-title mt-1">Save as Static or Dynamic?</h3>
            <p className="qr-save-subtitle">
              Static QR codes cannot be edited later without re-printing. Dynamic
              QR codes let you edit the destination and view analytics anytime.
            </p>

            <div className="qr-save-actions">
              <ModernButton
                type="button"
                variant="outline"
                size="md"
                onClick={() => SetNatureOfUrl(false)}
                className="flex-1 min-w-[160px]"
              >
                Continue as Static
              </ModernButton>
              <ModernButton
                type="button"
                variant="landingPrimary"
                size="md"
                onClick={() => SetNatureOfUrl(true)}
                className="flex-1 min-w-[160px]"
              >
                Change to Dynamic
              </ModernButton>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  return createPortal(modalContent, document.body);
};

export default InfoPopup;
