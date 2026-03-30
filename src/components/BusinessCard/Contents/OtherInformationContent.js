import React, { useContext, useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import { FormContext } from "../../../Context/DataContext";
import deleteIcon from "../../../assets/images/svg/QR/delete.svg";
import ToggleButton from "../../../helpers/ToggleButton";
import { bcInput, bcLabel, bcTextarea } from "./formTheme";

function OtherInformationContent({ otherInfoName }) {
  const { items, setItems } = useContext(FormContext);
  const otherItem = items.find((item) => item.name === otherInfoName) || {};
  const { register, watch } = useForm({
    defaultValues:otherItem.fields
  });

  const formData = watch();
  const prevFormData = useRef(formData);

  useEffect(() => {
    // Compare previous and current form data to detect changes
    const isDataChanged =
      JSON.stringify(prevFormData.current) !== JSON.stringify(formData);

    if (isDataChanged) {
      // Update items in FormContext
      const updatedItems = items.map((item) => {
        if (item.name === otherInfoName) {
          return { ...item, fields: { ...formData } };
        }
        return item;
      });

      setItems(updatedItems);
      prevFormData.current = formData;
    }
  }, [formData, items, otherInfoName, setItems]);

  const addKeyValueToInfo = (e) => {
    e.preventDefault(); // Prevents form submission
    const keyValue = {
      key: "",
      value: ""
    };
    const updatedItems = items.map((item) => {
      if (item.name === otherInfoName) {
        return { ...item, datas: [...(item.datas || []), keyValue] };
      }
      return item;
    });

    setItems(updatedItems);
  };

  const deleteKeyValue = (indexToDelete) => {
    const updatedItems = items.map((item) => {
      if (item.name === otherInfoName) {
        return {
          ...item,
          datas: item.datas.filter((_, index) => index !== indexToDelete)
        };
      }
      return item;
    });

    setItems(updatedItems);
  };


  const handleInputChange = (index, field, value) => {
    const updatedItems = items.map((item) => {
      if (item.name === otherInfoName) {
        const updatedDatas = item.datas.map((data, i) =>
          i === index ? { ...data, [field]: value } : data
        );
        return { ...item, datas: updatedDatas };
      }
      return item;
    });

    setItems(updatedItems);
  };

  const index=items.findIndex((item)=>item.name==="Other Information")
  const handleToggle = () => {
    const updatedItems = [...items];
    updatedItems[index].show_card_background = !updatedItems[index].show_card_background;
    setItems(updatedItems);
  };

  return (
    <div className="p-1 text-slate-700">
      <form className="space-y-4">
        <div>
          <label className={bcLabel} htmlFor="title">Title</label>
          <input id="title" {...register("title")} className={bcInput} />
        </div>
        <div>
          <label className={bcLabel} htmlFor="description">Description</label>
          <textarea
            id="description"
            {...register("description")}
            className={bcTextarea}
          />
        </div>

        {(otherItem.datas || []).map((info, index) => (
          <div
            key={index}
            className="relative w-full space-y-3 bg-violet-50/40 p-4 rounded-2xl border border-slate-200/70"
          >
            <button
              type="button"
              className="absolute w-8 h-8 bg-white rounded-full -top-3 right-3 flex items-center justify-center border border-slate-200 shadow-sm hover:border-violet-300 hover:bg-violet-50/50"
              onClick={() => deleteKeyValue(index)}
              aria-label="Delete"
            >
              <img src={deleteIcon} className="w-5" alt="" />
            </button>
            <div className="pr-10">
              <label className={bcLabel}>Key</label>
              <input
                className={bcInput}
                value={info.key}
                onChange={(e) => handleInputChange(index, "key", e.target.value)}
              />
            </div>
            <div>
              <label className={bcLabel}>Value</label>
              <input
                className={bcInput}
                value={info.value}
                onChange={(e) => handleInputChange(index, "value", e.target.value)}
              />
            </div>
          </div>
        ))}
        <button
          type="button"
          className="rounded-xl border border-violet-300 px-4 py-2.5 text-sm font-medium text-violet-700 hover:bg-violet-50 focus:outline-none focus:ring-2 focus:ring-violet-400/70 transition-colors"
          onClick={addKeyValueToInfo}
        >
          Add More
        </button>
      </form>
      <div className="flex gap-2 mt-4 items-center">
            <p className="text-xs md:text-sm text-slate-600">Enable Card background</p>
            <ToggleButton
              isToggled={otherItem.show_card_background}
              onClick={handleToggle}
            />
          </div>
    </div>
  );
}

export default OtherInformationContent;
