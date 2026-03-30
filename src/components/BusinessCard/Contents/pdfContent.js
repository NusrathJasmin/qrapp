import React, { useContext, useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { FormContext } from "../../../Context/DataContext";
import deleteIcon from "../../../assets/images/svg/QR/delete.svg";
import convertToBase64 from "../../../helpers/ImageInBase64";
import ToggleButton from "../../../helpers/ToggleButton";
import { bcHelpText, bcInput, bcLabel } from "./formTheme";

function PdfContent() {
  const [disableUrl, setDisableUrl] = useState(false);
  const [disableFile, setDisableFile] = useState(false);
  const [pdf,setPdf]=useState("")
  const { items, setItems } = useContext(FormContext);
  const pdfItem = items.find((item) => item.name === "PDF Gallery") || {};
  const { register, watch } = useForm({
    defaultValues: pdfItem.fields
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
      pdfLink: ""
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
    if(field === "pdfLink"){setDisableFile(true)}
    const updatedItems = items.map((item) => {
      if (item.name === "PDF Gallery") {
        const updatedDatas = item.pdfList.map((data, i) =>
          i === index ? { ...data, [field]: value } : data
        );
        return { ...item, pdfList: updatedDatas };
      }
      return item;
    });

    setItems(updatedItems);
  };

  const handleFileUpload =async (index, event) => {
    
    const file = event.target.files[0];
    if (file) {
      // const fileUrl = URL.createObjectURL(file);
      const base64_pdf = await convertToBase64(file);
      handleInputChange(index, "pdf_file", base64_pdf); 
      setDisableUrl(true)
      setPdf(URL.createObjectURL(file))
    }
  };

  const index=items.findIndex((item)=>item.name==="PDF Gallery")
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
                PDF URL <span className="font-normal normal-case tracking-normal"> (enter URL or upload)</span>
              </label>
              <p className={bcHelpText}>If you upload a PDF, the URL input will be disabled (and vice versa).</p>
              <div className="flex flex-col gap-2">
                <input
                  type="text"
                  className={bcInput}
                  value={info.pdfLink}
                  onChange={(e) => handleInputChange(index, "pdfLink", e.target.value)}
                  placeholder="Enter PDF URL"
                  disabled={disableUrl}
                />
                <p className="text-xs text-slate-500">or</p>
                <input
                  type="file"
                  accept=".pdf"
                  className="hidden"
                  id={`file-upload-${index}`}
                  onChange={(e) => handleFileUpload(index, e)}
                  disabled={disableFile}
                />
                <label
                  htmlFor={`file-upload-${index}`}
                  className="inline-flex w-fit mt-1 rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white cursor-pointer hover:bg-violet-700 focus:outline-none focus:ring-2 focus:ring-violet-400/70"
                >
                  Upload PDF
                </label>
                {pdf ? <p className="text-xs text-slate-500 break-all">{pdf}</p> : null}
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
    </div>
  );
}

export default PdfContent;
