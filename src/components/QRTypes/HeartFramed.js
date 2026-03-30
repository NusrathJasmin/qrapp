import React, { useEffect,useContext, useRef } from "react";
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
      width: 150, 
      height: 150,
      data: "https://example.com",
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

    // Draw the QR code and frame initially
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

  const drawCanvas = () => {
    const qrCanvas = qrCodeRef.current.querySelector("canvas");

    if (!qrCanvas) return;

    const visibleCanvas = visibleCanvasRef.current;
    const context = visibleCanvas.getContext("2d");

    const frameSize = 80; 
    const canvasSize = 350; 
    visibleCanvas.width = canvasSize;
    visibleCanvas.height = canvasSize;

    context.fillStyle = "#ffffff"; 
    context.fillRect(0, 0, canvasSize, canvasSize);

    const svgFrame = `
      <svg width="${canvasSize}" height="${canvasSize}" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <style>
          .thin-border {
            stroke: ${dotColor || 'black'};
            stroke-width: 0.5; /* Adjust this value for border thickness */
          }
        </style>
        <g fill="none" class="thin-border">
          <path d="M12 6.00019C10.2006 3.90317 7.19377 3.2551 4.93923 5.17534C2.68468 7.09558 2.36727 10.3061 4.13778 12.5772C5.60984 14.4654 10.0648 18.4479 11.5249 19.7369C11.6882 19.8811 11.7699 19.9532 11.8652 19.9815C11.9483 20.0062 12.0393 20.0062 12.1225 19.9815C12.2178 19.9532 12.2994 19.8811 12.4628 19.7369C13.9229 18.4479 18.3778 14.4654 19.8499 12.5772C21.6204 10.3061 21.3417 7.07538 19.0484 5.17534C16.7551 3.2753 13.7994 3.90317 12 6.00019Z" />
        </g>
      </svg>
    `;

    const svgBlob = new Blob([svgFrame], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(svgBlob);

    const svgImage = new Image();
    svgImage.src = url;

    svgImage.onload = function () {
  
      context.drawImage(svgImage, 0, 0, canvasSize, canvasSize);

      const qrPositionX = frameSize+25; 
      const qrPositionY = frameSize+7;
      const qrCodeSize = 140; 
      context.drawImage(qrCanvas, qrPositionX, qrPositionY, qrCodeSize, qrCodeSize);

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

    </div>
  );
};

export default QRCodeWithFrame;
