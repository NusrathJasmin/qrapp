import React, { useRef, useEffect, useState } from "react";
import QRCodeStyling from "qr-code-styling";
import { modifyImageURL } from "../../helpers/modifyImageUrl";

const QRMaker = ({
  size = 80,
  data,
  style,
  showDownloadButton = false,
  downloadFileName = "qr-code",
}) => {
  const qrCodeRef = useRef(null);
  const qrCodeInstance = useRef(null);

  const handleDownload = () => {
    const name = (downloadFileName || "qr-code").replace(/[^a-zA-Z0-9-_]/g, "_");
    qrCodeInstance.current?.download({ name, extension: "png" });
  };

  const [logoBase64, setLogoBase64] = useState(null);

  const handleModifyLogo = async (logoURL) => {
    try {
      const base64Logo = await modifyImageURL(logoURL);
      setLogoBase64(base64Logo || "");
    } catch (error) {
      console.error("Failed to generate Base64 logo URL:", error);
      setLogoBase64("");
    }
  };

  const {
    dot_color: dotColor,
    eye_frame_type: cornerSquareType,
    eye_color: cornerSquareColor,
    eye_ball_color: cornerDotColor,
    eye_ball_type: cornerDotType,
    bg_color: bgColor,
    dot_type: dotType,
    logo,
  } = style || {};

  useEffect(() => {
    if (logo) {
      handleModifyLogo(logo);
    }
  }, [logo]);

  useEffect(() => {
    if (!data || !style) return;

    // Initialize or update the QR code instance
    if (!qrCodeInstance.current) {
      qrCodeInstance.current = new QRCodeStyling({
        width: size,
        height: size,
        dotsOptions: {
          color: dotColor,
          type: dotType,
        },
        cornersSquareOptions: {
          color: cornerSquareColor,
          type: cornerSquareType,
        },
        cornersDotOptions: {
          color: cornerDotColor,
          type: cornerDotType,
        },
        backgroundOptions: {
          color: bgColor,
        },
        image: logoBase64 || undefined,
        data,
      });
    } else {
      qrCodeInstance.current.update({
        width: size,
        height: size,
        data,
        dotsOptions: {
          color: dotColor,
          type: dotType,
        },
        cornersSquareOptions: {
          color: cornerSquareColor,
          type: cornerSquareType,
        },
        cornersDotOptions: {
          color: cornerDotColor,
          type: cornerDotType,
        },
        backgroundOptions: {
          color: bgColor,
        },
        image: logoBase64 || undefined,
      });
    }

    if (qrCodeRef.current) {
      qrCodeRef.current.innerHTML = ""; // Clear previous QR code if the ref is valid
      qrCodeInstance.current.append(qrCodeRef.current);
    }

    return () => {
      // Cleanup only if the ref and instance are valid
      if (qrCodeRef.current && qrCodeInstance.current) {
        qrCodeRef.current.innerHTML = "";
        qrCodeInstance.current = null;
      }
    };
  }, [logoBase64, data, style, size]);

  if (!data || !style) {
    return <p className="text-sm text-slate-500">Loading...</p>;
  }

  return (
    <div className="qr-output flex flex-col items-center gap-3">
      <div ref={qrCodeRef} />
      {showDownloadButton && (
        <button
          type="button"
          onClick={handleDownload}
          className="text-sm font-semibold text-violet-600 hover:text-violet-700 border border-violet-300 hover:border-violet-500 rounded-xl px-4 py-2 transition-colors"
        >
          Download QR
        </button>
      )}
    </div>
  );
};

export default QRMaker;
