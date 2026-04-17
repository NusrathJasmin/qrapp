import React, { useContext, useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { FormContext } from "../../../Context/DataContext";
import { authAxios } from "../../../axiosInstance";
import deleteIcon from "../../../assets/images/svg/QR/delete.svg";
import { resolveUserMediaFileUrl } from "../../../helpers/UrlMaker";
import ToggleButton from "../../../helpers/ToggleButton";
import { bcHelpText, bcInput, bcLabel } from "./formTheme";

function looksLikePdf(item) {
  const mime = String(item?.mime_type || "").toLowerCase();
  if (mime === "application/pdf") return true;
  const name = String(
    item?.original_filename ||
      item?.name ||
      item?.file_name ||
      item?.filename ||
      item?.file ||
      ""
  ).toLowerCase();
  return name.endsWith(".pdf");
}

function PdfContent() {
  const [pickerOpen, setPickerOpen] = useState(false);
  const [pickerTargetIndex, setPickerTargetIndex] = useState(null);
  const [pickerSelectedId, setPickerSelectedId] = useState(null);
  const [pdfFiles, setPdfFiles] = useState([]);
  const [filesLoading, setFilesLoading] = useState(false);
  const [filesError, setFilesError] = useState("");
  const { items, setItems } = useContext(FormContext);
  const pdfItem = items.find((item) => item.name === "PDF Gallery") || {};
  const { register, watch } = useForm({
    defaultValues: pdfItem.fields,
  });

  const formData = watch();
  const prevFormData = useRef(formData);

  useEffect(() => {
    const isDataChanged =
      JSON.stringify(prevFormData.current) !== JSON.stringify(formData);

    if (isDataChanged) {
      const updatedItems = items.map((item) => {
        if (item.name === "PDF Gallery") {
          return { ...item, fields: { ...formData } };
        }
        return item;
      });

      setItems(updatedItems);
      prevFormData.current = formData;
    }
  }, [formData, items, setItems]);

  const addpdf = (e) => {
    e.preventDefault();
    const newpdf = {
      pdfTitle: "",
      subTitle: "",
      pdfLink: "",
      pdf_file: "",
      source_media_asset: null,
    };
    const updatedItems = items.map((item) => {
      if (item.name === "PDF Gallery") {
        return { ...item, pdfList: [...(item.pdfList || []), newpdf] };
      }
      return item;
    });

    setItems(updatedItems);
  };

  const deletepdf = (indexToDelete) => {
    const updatedItems = items.map((item) => {
      if (item.name === "PDF Gallery") {
        return {
          ...item,
          pdfList: item.pdfList.filter((_, index) => index !== indexToDelete)
        };
      }
      return item;
    });

    setItems(updatedItems);
  };

  const handleInputChange = (index, field, value) => {
    const updatedItems = items.map((item) => {
      if (item.name === "PDF Gallery") {
        const updatedDatas = item.pdfList.map((data, i) => {
          if (i !== index) return data;
          if (field === "pdfLink") {
            return {
              ...data,
              pdfLink: value,
              source_media_asset: null,
              pdf_file: "",
            };
          }
          return { ...data, [field]: value };
        });
        return { ...item, pdfList: updatedDatas };
      }
      return item;
    });

    setItems(updatedItems);
  };

  const loadPdfFiles = async () => {
    setFilesLoading(true);
    setFilesError("");
    try {
      const res = await authAxios.get("/api/qrcode_contact_app/user_media");
      const payload = res?.data;
      const list = Array.isArray(payload)
        ? payload
        : Array.isArray(payload?.data)
          ? payload.data
          : Array.isArray(payload?.results)
            ? payload.results
            : [];
      setPdfFiles(list.filter(looksLikePdf));
    } catch {
      setFilesError("Unable to load your files right now.");
      setPdfFiles([]);
    } finally {
      setFilesLoading(false);
    }
  };

  const openPickerForRow = async (index) => {
    setPickerTargetIndex(index);
    const current = (pdfItem.pdfList || [])[index];
    setPickerSelectedId(current?.source_media_asset ?? null);
    setPickerOpen(true);
    await loadPdfFiles();
  };

  const closePicker = () => {
    setPickerOpen(false);
    setPickerTargetIndex(null);
    setPickerSelectedId(null);
  };

  const applyPickedFile = () => {
    if (pickerTargetIndex == null || pickerSelectedId == null) return;
    const picked = pdfFiles.find((f) => String(f.id) === String(pickerSelectedId));
    if (!picked) return;

    const updatedItems = items.map((item) => {
      if (item.name !== "PDF Gallery") return item;
      const updatedDatas = (item.pdfList || []).map((row, i) => {
        if (i !== pickerTargetIndex) return row;
        const defaultTitle = picked.original_filename || picked.name || "PDF";
        return {
          ...row,
          source_media_asset: picked.id,
          pdf_file: resolveUserMediaFileUrl(picked.file || ""),
          original_filename: picked.original_filename || "",
          name: picked.name || "",
          pdfLink: "",
          pdfTitle: row.pdfTitle?.trim() ? row.pdfTitle : defaultTitle,
        };
      });
      return { ...item, pdfList: updatedDatas };
    });
    setItems(updatedItems);
    closePicker();
  };

  const index = items.findIndex((item) => item.name === "PDF Gallery");
  const handleToggle = () => {
    const updatedItems = [...items];
    updatedItems[index].show_card_background = !updatedItems[index].show_card_background;
    setItems(updatedItems);
  };

  return (
    <div className="p-2 md:p-4 text-slate-700">
      <form className="space-y-4">
        <div>
          <label className={bcLabel} htmlFor="title">Title</label>
          <input
            id="title"
            {...register("title")}
            className={bcInput}
          />
        </div>

        <div>
          <label className={bcLabel} htmlFor="description">Description</label>
          <input
            id="description"
            {...register("description")}
            className={bcInput}
          />
        </div>

        {(pdfItem.pdfList || []).map((info, index) => (
          <div
            key={index}
            className="relative w-full space-y-3 bg-violet-50/40 p-4 rounded-2xl border border-slate-200/70 flex flex-col gap-4"
          >
            <div
              className="absolute w-8 h-8 bg-white rounded-full -top-3 right-3 flex items-center justify-center border border-slate-200 shadow-sm hover:border-violet-300 hover:bg-violet-50/50"
              onClick={() => deletepdf(index)}
            >
              <img src={deleteIcon} className="w-5" alt="Delete Icon" />
            </div>
            <div>
              <label className={bcLabel}>Title</label>
              <input
                className={bcInput}
                value={info.pdfTitle}
                onChange={(e) => handleInputChange(index, "pdfTitle", e.target.value)}
              />
            </div>
            <div>
              <label className={bcLabel}>Sub title</label>
              <input
                className={bcInput}
                value={info.subTitle}
                onChange={(e) => handleInputChange(index, "subTitle", e.target.value)}
              />
            </div>
            <div>
              <label className={bcLabel}>
                PDF source <span className="font-normal normal-case tracking-normal"> (URL or My files)</span>
              </label>
              <p className={bcHelpText}>Choose a PDF from My files, or enter a URL directly.</p>
              <div className="flex flex-col gap-2">
                <input
                  type="text"
                  className={bcInput}
                  value={info.pdfLink}
                  onChange={(e) => handleInputChange(index, "pdfLink", e.target.value)}
                  placeholder="Enter PDF URL"
                />
                <p className="text-xs text-slate-500">or</p>
                <button
                  type="button"
                  onClick={() => openPickerForRow(index)}
                  className="inline-flex w-fit mt-1 rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-violet-700 focus:outline-none focus:ring-2 focus:ring-violet-400/70"
                >
                  Choose from My files
                </button>
                {info.source_media_asset ? (
                  <p className="text-xs text-slate-500 break-all">
                    Selected file: {info?.original_filename}
                  </p>
                ) : null}
              </div>
            </div>
          </div>
        ))}
        <button
          type="button"
          className="rounded-xl border border-violet-300 px-4 py-2.5 text-sm font-medium text-violet-700 hover:bg-violet-50 focus:outline-none focus:ring-2 focus:ring-violet-400/70 transition-colors"
          onClick={addpdf}
        >
          Add More
        </button>
      </form>
      <div className="flex gap-2 mt-3">
            <p className="text-xs md:text-sm text-slate-700">Enable card background</p>
            <ToggleButton
              isToggled={pdfItem.show_card_background}
              onClick={handleToggle}
            />
          </div>
      {pickerOpen ? (
        <div
          className="fixed inset-0 z-[90] bg-black/55 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) closePicker();
          }}
        >
          <div className="w-full max-w-2xl max-h-[80vh] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
            <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
              <h3 className="text-sm font-semibold text-slate-900">Select a PDF from My files</h3>
              <button
                type="button"
                onClick={closePicker}
                className="rounded-lg border border-slate-200 px-2.5 py-1 text-xs text-slate-600 hover:text-violet-700 hover:border-violet-300"
              >
                Close
              </button>
            </div>
            <div className="p-4 overflow-y-auto max-h-[58vh]">
              {filesLoading ? (
                <p className="text-sm text-slate-500">Loading files...</p>
              ) : filesError ? (
                <p className="text-sm text-rose-600">{filesError}</p>
              ) : pdfFiles.length === 0 ? (
                <p className="text-sm text-slate-500">No PDFs found in My files.</p>
              ) : (
                <div className="space-y-2">
                  {pdfFiles.map((f) => {
                    const selected = String(pickerSelectedId) === String(f.id);
                    return (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => setPickerSelectedId(f.id)}
                        className={`w-full text-left rounded-xl border p-3 ${
                          selected
                            ? "border-violet-500 bg-violet-50"
                            : "border-slate-200 hover:border-violet-300"
                        }`}
                      >
                        <p className="text-sm font-medium text-slate-900 truncate">
                          {f.original_filename || f.name || "PDF"}
                        </p>
                        <p className="text-xs text-slate-500 mt-0.5 truncate">
                          {f.file || ""}
                        </p>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
            <div className="px-5 py-4 border-t border-slate-200 flex justify-end gap-2">
              <button
                type="button"
                onClick={closePicker}
                className="rounded-xl border border-violet-300 px-4 py-2 text-sm font-medium text-violet-700 hover:bg-violet-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={applyPickedFile}
                disabled={pickerSelectedId == null}
                className="rounded-xl bg-violet-600 px-4 py-2 text-sm font-medium text-white hover:bg-violet-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Use selected PDF
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

export default PdfContent;
