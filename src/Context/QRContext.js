import { cornerSquareTypes } from "qr-code-styling";
import React, { createContext, useState } from "react";
import { initialEventTicketHomeState } from "../helpers/eventTicketFormDefaults";

export const QRContext = createContext();

export const QRProvider = ({ children }) => {
  // Define initial state values
  const initialQRProps = {
    data: "http://89.167.102.77:3000",
    type: "simple",
    color: "#000000",
    dotType: "rounded",
    cornerSquareType: "square",
    cornerSquareColor: "#000000",
    cornerDotColor: "#000000",
    cornerDotType: "square",
    bgColor: "#ffffff",
    logo: "",
    logoEnabled: true,
    qrOutlineShape: "square",
    qrOutlineColor: "#000000",
    qrOutlineThickness: 10,
    qrOutlineDasharray: "0",
    qrOutlineRound: 0.15,
    qrOutlineDecorations: {
      top: { type: "text", value: "", style: "" },
      bottom: { type: "text", value: "", style: "" },
      left: { type: "text", value: "", style: "" },
      right: { type: "text", value: "", style: "" },
    },
    qrOutlineColor: "#000000",
    qrOutlineThickness: 10,
    qrOutlineDasharray: "0",
    qrOutlineRound: 0.15,
    qrOutlineDecorations: {
      top: { type: "text", value: "", style: "" },
      bottom: { type: "text", value: "", style: "" },
      left: { type: "text", value: "", style: "" },
      right: { type: "text", value: "", style: "" },
    },
    /** URL to an .svg file used as frame/overlay; empty = no frame */
    frameSvgUrl: "",
    /** QR placement inside frame: padding ratio + x/y offsets (in frame viewBox units) */
    frameQrInsetRatio: 0.18,
    frameQrOffsetX: 0,
    frameQrOffsetY: 0,
    /** Multiplier for QR size inside frame (1 = fit slot) */
    frameQrScale: 1.1,

    /** Optional background image (data URL recommended to avoid CORS) */
    bgImage: "",
    /** Background image fit mode inside QR canvas */
    bgImageFit: "cover", // "cover" | "contain" | "stretch"
    /** Background image opacity (0..1) */
    bgImageOpacity: 0.5,
  
  };

  //for result page
  const [pageId,setPageId] = useState("")
  const [scannedIPinfo,setInfo] = useState("")
  //edit items
  const [edit, setEdit] = useState(false);
  const [editItem, setEditItem] = useState("");
    // QR state variables

  const [QRType, setQRType] = useState("URL");
  const [download, setDownload] = useState(false);
  const [downloadFormat, setDownloadFormat] = useState("png");
  const [downloadSize, setDownloadSize] = useState(1024);
  const [isDownloadModalOpen, setIsDownloadModalOpen] = useState(false);
  const [Dynamic, setDynamic] = useState(false);
  const [qrName, setQrName] = useState("");
  const [pathEnd, setpathEnd] = useState("");
  const [pdfGalleryTitle, setPdfGalleryTitle] = useState("PDF Gallery");
  const [pdfGalleryDescription, setPdfGalleryDescription] = useState(
    "Browse and open attached PDFs."
  );
  /** Selected user_media rows for PDF Gallery home preview ({ id, file, original_filename, ... }) */
  const [pdfGallerySelectedFiles, setPdfGallerySelectedFiles] = useState([]);
  /** Event Ticket home flow only — isolated from Digital Business Card `FormContext.items`. */
  const [eventTicketHome, setEventTicketHome] = useState(() => ({
    ...initialEventTicketHomeState,
    fields: { ...initialEventTicketHomeState.fields },
  }));
  const [qrProps, setQRProps] = useState(initialQRProps);
  const [itemToEdit,setItemtoEdit] = useState({})
console.log(qrProps.data,"data");
console.log("edit",edit);

  // Reset state to initial values
  const resetState = () => {
    setEdit(false);
    setEditItem("");
    setDownload(false);
    setDynamic(false);
    setQrName("");
    setpathEnd("");
    setPdfGalleryTitle("PDF Gallery");
    setPdfGalleryDescription("Browse and open attached PDFs.");
    setPdfGallerySelectedFiles([]);
    setEventTicketHome({
      ...initialEventTicketHomeState,
      fields: { ...initialEventTicketHomeState.fields },
    });
    setQRProps(initialQRProps); // Reset qrProps to its initial state
  };

  // QR data updation
  const updateLink = (data) => {
    updateQRProps("data", "http://89.167.102.77:3000/pages/" + data);
  };

  const updateQRProps = (name, value) => {
    setQRProps((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };
  const replaceQrProps = (next) => {
    if (!next || typeof next !== "object") return;
    setQRProps((prev) => ({ ...prev, ...next }));
  };


  return (
    <QRContext.Provider
      value={{
        pathEnd,
        setpathEnd,
        pdfGalleryTitle,
        setPdfGalleryTitle,
        pdfGalleryDescription,
        setPdfGalleryDescription,
        pdfGallerySelectedFiles,
        setPdfGallerySelectedFiles,
        eventTicketHome,
        setEventTicketHome,
        QRType,
        setQRType,
        qrProps,
        updateQRProps,
        replaceQrProps,
        updateLink,
        download,
        setDownload,
        Dynamic,
        setDynamic,
        edit,
        setEdit,
        editItem,
        setEditItem,
        qrName,
        setQrName,
        resetState, 
        itemToEdit,setItemtoEdit,
        pageId,setPageId,
        scannedIPinfo,setInfo,
        downloadFormat,
        setDownloadFormat,
        downloadSize,
        setDownloadSize,
        isDownloadModalOpen,
        setIsDownloadModalOpen,
      }}
    >
      {children}
    </QRContext.Provider>
  );
};
