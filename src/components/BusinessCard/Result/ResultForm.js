import React, { useContext, useState } from "react";
import { FormContext } from "../../../Context/DataContext";
import { Controller, useForm } from "react-hook-form";
import TemplateContext from "../../../Context/TemplateContext";
import { useLocation } from "react-router-dom";
import { publicAxios } from "../../../axiosInstance";
import { QRContext } from "../../../Context/QRContext";
import SelectField from "../../ui/SelectField";

function ResultForm({ formName }) {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { items } = useContext(FormContext);
  const Form = items.find((item) => item.name === formName);
  const { tempData } = useContext(TemplateContext);
  const location = useLocation();
  const { pageId, scannedIPinfo } = useContext(QRContext);
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    console.log("Form Data Submitted:", data);
    setIsSubmitted(true);
    if (location.pathname.includes("pages")) {
      const dataToSend = {
        response: data,
        qr: pageId,
        scanned_ip_info: scannedIPinfo,
      };
      publicAxios
        .post(
          "/clients/abaci_edur/api/qrcode_contact_app/form_response_create",
          dataToSend
        )
        .then((res) => {
          console.log(res);
        })
        .catch(() => {});
    }
  };

  if (isSubmitted) {
    return (
      <div className="w-full py-4">
        <div className="bg-white rounded-lg p-3">
          Thank you for the response!
        </div>
      </div>
    );
  }

  return (
    Form?.isEnabled && (
      <div className="w-full py-4">
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="w-full p-4 px-6 "
          style={{
            backgroundColor: Form?.show_card_background
              ? tempData.card.primaryColor
              : "",
            borderRadius: `${tempData.card.borderRange}px`,
            boxShadow: `${tempData.card.shadow.range.x}px ${tempData.card.shadow.range.y}px ${tempData.card.shadow.range.blur}px ${tempData.card.shadow.range.spread}px  ${tempData.card.shadow.color}`,
          }}
        >
          <div className="w-full min-w-0 flex flex-col items-center justify-center gap-3">
            <div
              className={`w-full min-w-0 text-lg font-bold text-center ${tempData.fonts.className} ${tempData.fonts.size}`}
              style={{
                color: tempData.colors.primaryTextColor,
                whiteSpace: "normal",
                overflowWrap: "anywhere",
                wordBreak: "break-word",
              }}
            >
              {Form.fields.title}
            </div>
            <div
              className={`w-full min-w-0 text-center ${tempData.fonts.className} ${tempData.fonts.size}`}
              style={{
                color: tempData.colors.secondaryTextColor,
                whiteSpace: "normal",
                overflowWrap: "anywhere",
                wordBreak: "break-word",
              }}
            >
              {Form.fields.description}
            </div>
          </div>
          {Form.fields.entries.map((entry, index) => (
            <div key={index} className="mb-4 mt-4 ">
              <label
                className={`block py-1 w-full min-w-0 ${tempData.fonts.className} ${tempData.fonts.size}`}
                style={{
                  color: tempData.colors.primaryTextColor,
                  whiteSpace: "normal",
                  overflowWrap: "anywhere",
                  wordBreak: "break-word",
                }}
              >
                {entry.name}
                {entry.required ? "*" : ""}
              </label>
              {entry.type === "text" ? (
                <input
                  {...register(entry.name, {
                    required: entry.required ? "This field is required" : false,
                  })}
                  type="text"
                  className="border p-2 w-full"
                />
              ) : entry.type === "email" ? (
                <input
                  {...register(entry.name, {
                    required: entry.required ? "This field is required" : false,
                    pattern: entry.required
                      ? {
                          value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                          message: "Enter a valid email address",
                        }
                      : undefined,
                  })}
                  type="email"
                  className="border p-2 w-full"
                />
              ) : entry.type === "dropdown" ? (
                <Controller
                  control={control}
                  name={entry.name}
                  rules={{
                    required: entry.required ? "Please select an option" : false,
                  }}
                  render={({ field }) => (
                    <SelectField
                      value={field.value || ""}
                      onChange={(v) => field.onChange(v)}
                      placeholder="Select an option"
                      options={(entry.options || []).map((o) => ({
                        value: o,
                        label: o,
                      }))}
                      buttonClassName="text-sm"
                    />
                  )}
                />
              ) : null}

              {errors[entry.name] && (
                <p className="text-red-500 text-sm mt-1">
                  {errors[entry.name].message}
                </p>
              )}
            </div>
          ))}
          <div className="w-full text-center">
            <button
              type="submit"
              className="mt-4 p-1 text-center px-4 bg-blue-500 text-white rounded-md"
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    )
  );
}

export default ResultForm;
