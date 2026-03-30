import React, { useContext, useEffect, useRef } from "react";
import QRCodeStyling from "qr-code-styling";
import { QRContext } from "../../Context/QRContext";

const QRCodeWithFrame = () => {

  const {qrProps}=useContext(QRContext)
  const{data,color:dotColor}={...qrProps}

  const qrCodeRef = useRef(null);
  const visibleCanvasRef = useRef(null);
  const qrCodeInstance = useRef(null);

  
  useEffect(() => {
    qrCodeInstance.current = new QRCodeStyling({
      width: 200,
      height: 200,
      data: data || "https://example.com", 
      dotsOptions: {
        color: dotColor || "#000000", 
        type: "rounded",
      },
      backgroundOptions: {
        color: "#ffffff",
      },
    });

    if (qrCodeRef.current) {
      qrCodeInstance.current.append(qrCodeRef.current);
    }

    drawCanvas();

    return () => {
      qrCodeInstance.current = null;
    };
  }, []); 

  
  useEffect(() => {
    if (qrCodeInstance.current) {
      qrCodeInstance.current.update({
        data: data || "https://example.com", 
        dotsOptions: {
          color: dotColor || "#000000", 
        },
      });

      // Redraw the canvas with the updated QR code
      drawCanvas();
    }
  }, [data, dotColor]); 

  const drawCanvas = (scaleFactor = 0.75) => {
    const qrCanvas = qrCodeRef.current.querySelector("canvas");

    if (!qrCanvas) return;

    const visibleCanvas = visibleCanvasRef.current;
    const context = visibleCanvas.getContext("2d");

    const originalSize = 450;
    const scaledSize = originalSize * scaleFactor;
    const frameSize = 50 * scaleFactor;

    visibleCanvas.width = scaledSize;
    visibleCanvas.height = scaledSize;

    context.fillStyle = "#ffffff"; 
    context.fillRect(0, 0, scaledSize, scaledSize);

    const svgFrame = `
      <svg xmlns="http://www.w3.org/2000/svg" width="${scaledSize}" height="${scaledSize}">
        <circle cx="${scaledSize / 2}" cy="${scaledSize / 2}" r="${155 * scaleFactor}" 
                stroke="${dotColor || 'black'}" stroke-width="${10 * scaleFactor}" fill="none" />
      </svg>
    `;

    const svgBlob = new Blob([svgFrame], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(svgBlob);

    const svgImage = new Image();
    svgImage.src = url;

    svgImage.onload = function () {
      context.drawImage(svgImage, 0, 0);

      context.drawImage(
        qrCanvas,
        frameSize + 70 * scaleFactor,
        frameSize + 70 * scaleFactor,
        qrCanvas.width * scaleFactor * 1.05,
        qrCanvas.height * scaleFactor * 1.05
      );

      URL.revokeObjectURL(url);
    };

    svgImage.onerror = function () {
      console.error("Error loading SVG frame");
    };
  };

  const downloadQRWithFrame = () => {
    const visibleCanvas = visibleCanvasRef.current;

    const link = document.createElement("a");
    link.download = "qr-code-with-frame.png";
    link.href = visibleCanvas.toDataURL();
    link.click();
  };

  return (
    <div style={{ textAlign: "center" }}>
      <div ref={qrCodeRef} style={{ display: "none" }}></div>

      <canvas ref={visibleCanvasRef} style={{ marginTop: "20px" }}></canvas>

      {/* <button onClick={downloadQRWithFrame}>Download QR with Frame</button> */}
    </div>
  );
};

export default QRCodeWithFrame;
