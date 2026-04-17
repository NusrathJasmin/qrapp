import React, { useContext, useEffect, useState } from "react";
import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd";
import SixDots from "../../../assets/images/svg/QR/SixDots.svg";
import { FormContext } from "../../../Context/DataContext";
import deleteIcon from "../../../assets/images/svg/QR/delete.svg";
import { useForm } from "react-hook-form";
import ToggleButton from "../../../helpers/ToggleButton";
import { bcInput, bcLabel, bcTextarea, bcSelect } from "./formTheme";
import SelectField from "../../ui/SelectField";

// Reorder function
const reorder = (list, startIndex, endIndex) => {
  const result = Array.from(list);
  const [removed] = result.splice(startIndex, 1);
  result.splice(endIndex, 0, removed);
  return result;
};

const FormContent = ({ fields }) => {
  const fName = fields;
  const { items, setItems } = useContext(FormContext);
  const { register, watch, setValue } = useForm();

  const formItem = items.find((item) => item.name === fName);

  const formFields = formItem?.fields?.entries || [];
  console.log(formFields);

  useEffect(() => {
    if (formItem?.fields) {
      setValue("formName", formItem.fields.formName || "");
      setValue("title", formItem.fields.title || "");
      setValue("description", formItem.fields.description || "");
    }
  }, [formItem, setValue]);

  const formName = watch("formName");
  const title = watch("title");
  const description = watch("description");

  useEffect(() => {
    if (formName) updateForm("formName", formName);
    if (title) updateForm("title", title);
    if (description) updateForm("description", description);
  }, [formName, title, description]);

  const updateForm = (name, value) => {
    setItems((prevItems) =>
      prevItems.map((item) => {
        if (item.name === fName) {
          return {
            ...item,
            fields: {
              ...item.fields,
              [name]: value,
            },
          };
        }
        return item;
      })
    );
  };

  const setFormEntries = (newData) => {
    const updatedItems = items.map((item) => {
      if (item.name === fName) {
        return {
          ...item,
          fields: {
            ...item.fields,
            entries: newData,
          },
        };
      }
      return item;
    });
    setItems(updatedItems);
  };

  const deleteFormEntries = (id) => {
    const newDta = formFields.filter((item) => item.id !== id);
    const updatedItems = items.map((item) => {
      if (item.name === fName) {
        return {
          ...item,
          fields: {
            ...item.fields,
            entries: newDta,
          },
        };
      }
      return item;
    });
    setItems(updatedItems);
  };

  const onDragEnd = (result) => {
    if (!result.destination) {
      return;
    }

    const reorderedItems = reorder(
      formFields,
      result.source.index,
      result.destination.index
    );
    setFormEntries(reorderedItems);
  };

  const addFieldToEntries = (fieldType) => {
    const length = formFields.length;
    const newEntry = {
      id: length + 1,
      name:
        fieldType === "text"
          ? "Data"
          : fieldType === "email"
          ? "Email"
          : fieldType === "dropdown"
          ? "Select from Options"
          : "",
      value: "",
      type: fieldType,
      required: false,
      options: fieldType === "dropdown" ? ["Option 1", "Option 2"] : "",
    };
    formFields.push(newEntry);
    setFormEntries(formFields);
  };

  const addoption = (id, index) => {
    const optinArray = formFields.find((field) => field.id === id).options;
    console.log(optinArray);

    const len = optinArray.length;
    optinArray.push("option " + (len + 1));
    const updatedFields = formFields.map((field) => {
      if (field.id === id) {
        return {
          ...field,
          options: optinArray,
        };
      }
      return field;
    });

    setFormEntries(updatedFields);
  };

  const deleteFormOptions = (id, index) => {
    const optinArray = formFields
      .find((field) => field.id === id)
      .options.filter((_, idx) => idx !== index);

    const updatedFields = formFields.map((field) => {
      if (field.id === id) {
        return {
          ...field,
          options: optinArray,
        };
      }
      return field;
    });

    setFormEntries(updatedFields);
  };

  const handleInputChange = (index, e) => {
    const updatedItems = [...formFields];
    const { name, type, value, checked } = e.target;

    if (name === "name") updatedItems[index].name = value;
    if (name === "required" && type === "checkbox")
      updatedItems[index].required = checked;
    setFormEntries(updatedItems);
  };

  const handleOptions = (index, e, id) => {
    const updatedFields = formFields.map((field) => {
      if (field.id === id) {
        return {
          ...field,
          options: field.options.map((val, idx) =>
            idx === index ? e.target.value : val
          ),
        };
      }
      return field;
    });

    setFormEntries(updatedFields);
  };

  const index = items.findIndex((item) => item.name === "Form");
  const handleToggle = () => {
    const updatedItems = [...items];
    updatedItems[index].show_card_background =
      !updatedItems[index].show_card_background;
    setItems(updatedItems);
  };

  return (
    <div className="w-full text-slate-700">
      <div className="bg-violet-50/40 w-full p-5 rounded-2xl border border-slate-200/70 flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <label className={bcLabel}>Form name</label>
          <input
            className={bcInput}
            maxLength={30}
            {...register("formName")}
          />
        </div>
        <div className="flex flex-col gap-2">
          <label className={bcLabel}>Form title</label>
          <input
            className={bcInput}
            {...register("title")}
          />
        </div>
        <div className="flex flex-col gap-2">
          <label className={bcLabel}>Description</label>
          <textarea
            className={bcTextarea}
            {...register("description")}
          />
        </div>
      </div>
      <DragDropContext onDragEnd={onDragEnd}>
        <Droppable droppableId="droppable">
          {(provided, snapshot) => (
            <div
              {...provided.droppableProps}
              ref={provided.innerRef}
              className="w-full py-2"
            >
              {formFields.map((item, index) => (
                <Draggable
                  key={item.id.toString()}
                  draggableId={item.id.toString()}
                  index={index}
                >
                  {(provided, snapshot) => (
                    <div className="mb-2">
                      <div
                        className={`relative select-none py-5 px-5 rounded-2xl border cursor-pointer flex flex-col gap-3 ${
                          snapshot.isDragging
                            ? "bg-violet-100/80 border-violet-300 shadow-md"
                            : "bg-violet-50/50 border-slate-200/80"
                        }`}
                        ref={provided.innerRef}
                        {...provided.draggableProps}
                        style={{ ...provided.draggableProps.style }}
                      >
                        <button
                          type="button"
                          className="absolute w-8 h-8 bg-white rounded-full -top-3 right-14 flex items-center justify-center border border-slate-200 shadow-sm hover:border-violet-300 hover:bg-violet-50/50"
                          onClick={() => deleteFormEntries(item.id)}
                          aria-label="Delete"
                        >
                          <img src={deleteIcon} className="w-5" alt="" />
                        </button>
                        <div
                          className="absolute w-8 h-8 bg-white rounded-full -top-3 right-3 flex items-center justify-center border border-slate-200 shadow-sm cursor-move"
                          {...provided.dragHandleProps}
                        >
                          <img src={SixDots} className="w-5" alt="" />
                        </div>
                        <div className="w-full flex flex-col gap-3 pr-10">
                          <label className={bcLabel}>Label / question</label>
                          <input
                            className={bcInput}
                            value={item.name}
                            name="name"
                            maxLength={50}
                            onChange={(e) => handleInputChange(index, e)}
                          />
                          <label className={bcLabel}>Type</label>
                          <input
                            className={`${bcInput} bg-slate-50`}
                            value={item.type}
                            readOnly
                          />
                          {item.type === "dropdown"
                            ? item.options.map((opt, optIndex) => (
                                <div key={optIndex} className="w-full">
                                  <label className={bcLabel}>
                                    {"Option " + (optIndex + 1)}
                                  </label>
                                  <div className="relative w-full">
                                    <button
                                      type="button"
                                      className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 bg-white rounded-full flex items-center justify-center border border-slate-200 hover:border-violet-300"
                                      onClick={() =>
                                        deleteFormOptions(item.id, optIndex)
                                      }
                                      aria-label="Remove option"
                                    >
                                      <img src={deleteIcon} className="w-4" alt="" />
                                    </button>
                                    <input
                                      className={`${bcInput} pr-10`}
                                      defaultValue={opt}
                                      onChange={(e) =>
                                        handleOptions(optIndex, e, item.id)
                                      }
                                    />
                                  </div>
                                </div>
                              ))
                            : null}
                          {item.type === "dropdown" ? (
                            <button
                              type="button"
                              onClick={() => addoption(item.id, index)}
                              className="rounded-xl border border-violet-300 px-4 py-2.5 text-sm font-medium text-violet-700 hover:bg-violet-50 focus:outline-none focus:ring-2 focus:ring-violet-400/70 transition-colors"
                            >
                              Add Option
                            </button>
                          ) : null}
                          <div className="flex gap-2 items-center">
                            <input
                              type="checkbox"
                              name="required"
                              defaultChecked={false}
                              onChange={(e) => handleInputChange(index, e)}
                              className="rounded border-slate-300 text-violet-600 focus:ring-violet-400/70"
                            />
                            <span className="text-sm text-slate-600">Required</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </Draggable>
              ))}
              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </DragDropContext>
      <div className="mt-3 w-full max-w-xs">
        <SelectField
          value=""
          placeholder="Add More"
          onChange={(v) => addFieldToEntries(v)}
          options={[
            { value: "text", label: "Text Field" },
            { value: "email", label: "Email" },
            { value: "dropdown", label: "Dropdown" },
          ]}
          buttonClassName={`${bcSelect} border-violet-300 text-violet-700 font-semibold hover:bg-violet-50/50`}
        />
      </div>
      <div className="flex gap-2 mt-4 items-center">
        <p className="text-xs md:text-sm text-slate-600">Enable Card background</p>
        <ToggleButton
          isToggled={formItem?.show_card_background}
          onClick={handleToggle}
        />
      </div>
    </div>
  );
};

export default FormContent;
