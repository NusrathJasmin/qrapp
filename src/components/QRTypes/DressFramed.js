import React, { useEffect,useContext, useRef } from "react";
import QRCodeStyling from "qr-code-styling";
import { QRContext } from "../../Context/QRContext";

const DressFramed = () => {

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

    const framePadding = 120; 
    const qrCodeSize = 135; 
    const frameSize = qrCodeSize + 2 * framePadding; 
    const canvasSize = frameSize; 

    visibleCanvas.width = canvasSize;
    visibleCanvas.height = canvasSize;

    context.fillStyle = "#ffffff"; 
    context.fillRect(0, 0, canvasSize, canvasSize);

 
    const svgFrame = `
      <svg width="${canvasSize}" height="${canvasSize}" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
        <g fill="none" stroke="${dotColor || 'black'}" stroke-width="1">
          <path d="M44 12.09c3.92 1.62 12 12 12 12l-8 8-4-4v24H20v-24l-4 4-8-8s8.08-10.38 12-12c.92-.39 4 0 4 0 0 4 4 8 8 8s8-4 8-8c0 0 3.08-.39 4 0z"/>
        </g>
      </svg>
    `;

    const svgBlob = new Blob([svgFrame], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(svgBlob);

    const svgImage = new Image();
    svgImage.src = url;

    svgImage.onload = function () {
      // Draw the SVG frame first
      context.drawImage(svgImage, 0, 0, canvasSize, canvasSize);

      // Draw the QR code inside the frame, centered
      const qrPositionX = framePadding; 
      const qrPositionY = framePadding;
      context.drawImage(qrCanvas, qrPositionX, qrPositionY, qrCodeSize, qrCodeSize);

      URL.revokeObjectURL(url); 
    };

    svgImage.onerror = function () {
      console.error("Error loading SVG frame");
    };
  };

  return (
    <div style={{ textAlign: "center" }}>
      <div ref={qrCodeRef} style={{ display: "none" }}></div>
      <canvas ref={visibleCanvasRef} style={{ marginTop: "20px" }}></canvas>
    </div>
  );
};

export default DressFramed;
