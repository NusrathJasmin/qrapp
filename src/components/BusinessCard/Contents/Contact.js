import React, { useContext } from "react";
import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd";
import SixDots from "../../../assets/images/svg/QR/SixDots.svg";
import { FormContext } from "../../../Context/DataContext";
import deleteIcon from "../../../assets/images/svg/QR/delete.svg";
import ToggleButton from "../../../helpers/ToggleButton";
import { bcInput, bcSelect } from "./formTheme";
import SelectField from "../../ui/SelectField";

const reorder = (list, startIndex, endIndex) => {
  const result = Array.from(list);
  const [removed] = result.splice(startIndex, 1);
  result.splice(endIndex, 0, removed);
  return result;
};

const Contact = () => {
  const { items, setItems,iconMap } = useContext(FormContext);

  const contactItem = items.find((item) => item.name === "Contact Us");
  const contact = contactItem ? contactItem.fields.contact : [];

  const onDragEnd = (result) => {
    if (!result.destination) {
      return;
    }

    const reorderedItems = reorder(
      contact,
      result.source.index,
      result.destination.index
    );

    const updatedItems = items.map((item) => {
      if (item.name === "Contact Us") {
        return { ...item, fields: { ...item.fields, contact: reorderedItems } };
      }
      return item;
    });

    setItems(updatedItems);
  };

  const deleteFromContact = (index) => {
    const updatedContacts = contact.filter((_, i) => i !== index);
    const updatedItems = items.map((item) => {
      if (item.name === "Contact Us") {
        return {
          ...item,
          fields: { ...item.fields, contact: updatedContacts },
        };
      }
      return item;
    });

    setItems(updatedItems);
  };

  const handleInputChange = (index, key, value) => {
    const updatedContacts = [...contact];
    updatedContacts[index][key] = value;

    const updatedItems = items.map((item) => {
      if (item.name === "Contact Us") {
        return {
          ...item,
          fields: { ...item.fields, contact: updatedContacts },
        };
      }
      return item;
    });

    setItems(updatedItems);
  };

  const toggleShow = (toggle, index) => {
    handleInputChange(index, "action_button", toggle);
  };

  const addItemsToContact = (type) => {
    let data = {};
    if (type === "Email") {
      data = {
        type: "Email",
        isEnabled: true,
        label: "Email Label",
        email: "contactme@domain.com",
        icon:iconMap["Email"]
      };
    } else if (type === "Contact Number") {
      data = {
        type: "Contact Number",
        isEnabled: true,
        label: "Phone Label",
        number: "123 456 7890",
        icon:iconMap["Mobile"]
      };
    } else {
      data = {
        type: "Address",
        isEnabled: true,
        label: "Address",
        address_line1: "Street",
        address_line2: "Apartment or Suite",
        city: "City",
        state: "State",
        country: "Country",
        zipcode: "Zipcode",
        google_map_url: "https://maps.google.com",
        action_button: true,
        action_button_label: "Direction",
        icon:iconMap["Location"]
      };
    }

    const updatedContacts = [...contact, data];
    const updatedItems = items.map((item) => {
      if (item.name === "Contact Us") {
        return {
          ...item,
          fields: { ...item.fields, contact: updatedContacts },
        };
      }
      return item;
    });

    setItems(updatedItems);
  };

  const index=items.findIndex((item)=>item.name==="Contact Us")
  const handleToggle = () => {
    const updatedItems = [...items];
    updatedItems[index].show_card_background = !updatedItems[index].show_card_background;
    setItems(updatedItems);
  };

  return (
    <div className="w-full">
      <DragDropContext onDragEnd={onDragEnd}>
        <Droppable droppableId="droppable">
          {(provided, snapshot) => (
            <div
              {...provided.droppableProps}
              ref={provided.innerRef}
              style={{
                background: snapshot.isDraggingOver ? "white" : "white",
                padding: 8,
                width: "100%",
              }}
            >
              {contact.map((item, index) => (
                <Draggable
                  key={`${item.type}-${index}`}
                  draggableId={`${item.type}-${index}`}
                  index={index}
                >
                  {(provided, snapshot) => (
                    <div
                      className="relative p-4 bg-gray-100 mb-4 rounded-md"
                      ref={provided.innerRef}
                      {...provided.draggableProps}
                      style={{
                        ...provided.draggableProps.style,
                        userSelect: "none",
                        background: snapshot.isDragging ? "#e5e7eb" : "#f3f4f6",
                        cursor: "pointer",
                        borderRadius: "5px",
                      }}
                    >
                      <div className="flex justify-between items-center">
                        <h3 className="text-lg font-bold">{item.type}</h3>
                        <div className="flex">
                          <div
                            className=" w-6  h-6 flex items-center justify-center"
                            onClick={() => deleteFromContact(index)}
                          >
                            <img src={deleteIcon} className="w-5" />
                          </div>
                          <div
                            className="flex space-x-2"
                            {...provided.dragHandleProps}
                          >
                            <img
                              src={SixDots}
                              className="w-6 h-6 cursor-pointer"
                              alt="drag"
                            />
                          </div>
                        </div>
                      </div>
                      <div className="mt-4">
                        {item.type === "Email" ||
                        item.type === "Contact Number" ? (
                          <div className="flex flex-col md:flex-row md:space-x-4 gap-4 md:gap-0">
                            <input
                              placeholder="Label"
                              className={`w-full md:w-1/2 ${bcInput}`}
                              value={item.label}
                              onChange={(e) =>
                                handleInputChange(
                                  index,
                                  "label",
                                  e.target.value
                                )
                              }
                            />
                            <input
                              placeholder={
                                item.type === "Email" ? "Email" : "Phone Number"
                              }
                              className={`w-full md:w-1/2 ${bcInput}`}
                              value={
                                item.type === "Email" ? item.email : item.number
                              }
                              onChange={(e) =>
                                handleInputChange(
                                  index,
                                  item.type === "Email" ? "email" : "number",
                                  e.target.value
                                )
                              }
                            />
                          </div>
                        ) : item.type === "Address" ? (
                          <div className="space-y-2">
                            <input
                              placeholder="Label"
                              className={bcInput}
                              value={item.label}
                              onChange={(e) =>
                                handleInputChange(
                                  index,
                                  "label",
                                  e.target.value
                                )
                              }
                            />
                            <div className="flex gap-4 md:gap-0 md:space-x-4 flex-col md:flex-row">
                              <input
                                placeholder="Address Line 1"
                                className={`w-full md:w-1/2 ${bcInput}`}
                                value={item.address_line1}
                                onChange={(e) =>
                                  handleInputChange(
                                    index,
                                    "address_line1",
                                    e.target.value
                                  )
                                }
                              />
                              <input
                                placeholder="Address Line 2"
                                className={`w-full md:w-1/2 ${bcInput}`}
                                value={item.address_line2}
                                onChange={(e) =>
                                  handleInputChange(
                                    index,
                                    "address_line2",
                                    e.target.value
                                  )
                                }
                              />
                            </div>
                            <div className="flex gap-4 md:gap-0 md:space-x-4 flex-col md:flex-row">
                              <input
                                placeholder="City"
                                className={`w-full md:w-1/2 ${bcInput}`}
                                value={item.city}
                                onChange={(e) =>
                                  handleInputChange(
                                    index,
                                    "city",
                                    e.target.value
                                  )
                                }
                              />
                              <input
                                placeholder="State"
                                className={`w-full md:w-1/2 ${bcInput}`}
                                value={item.state}
                                onChange={(e) =>
                                  handleInputChange(
                                    index,
                                    "state",
                                    e.target.value
                                  )
                                }
                              />
                            </div>
                            <div className="flex gap-4 md:gap-0 md:space-x-4 flex-col md:flex-row">
                              <input
                                placeholder="Zipcode"
                                className={`w-full md:w-1/2 ${bcInput}`}
                                value={item.zipcode}
                                onChange={(e) =>
                                  handleInputChange(
                                    index,
                                    "zipcode",
                                    e.target.value
                                  )
                                }
                              />
                              <input
                                placeholder="Country"
                                className={`w-full md:w-1/2 ${bcInput}`}
                                value={item.country}
                                onChange={(e) =>
                                  handleInputChange(
                                    index,
                                    "country",
                                    e.target.value
                                  )
                                }
                              />
                            </div>
                            <div>
                             <p className="text-xs md:text-sm text-slate-700">Show location</p>
                              <ToggleButton
                                isToggled={item.action_button}
                                onClick={()=>{toggleShow(!item.action_button,index)}}
                              />
                              </div>
                              <div className="flex gap-4 md:gap-0 md:space-x-4 flex-col md:flex-row">
                                <input
                                  className={`w-full md:w-1/2 ${bcInput}`}
                                  value="Direction"
                                />
                                <input
                                  placeholder="Location"
                                  className={`w-full md:w-1/2 ${bcInput}`}
                                  value={item.google_map_url}
                                  onChange={(e) =>
                                    handleInputChange(
                                      index,
                                      "google_map_url",
                                      e.target.value
                                    )
                                  }
                                />
                              </div>
                         
                          </div>
                        ) : null}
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
          placeholder="Add"
          onChange={(v) => addItemsToContact(v)}
          options={[
            { value: "Email", label: "Email" },
            { value: "Contact Number", label: "Contact" },
            { value: "Address", label: "Address" },
          ]}
          buttonClassName={`${bcSelect} border-violet-300 text-violet-700 font-semibold hover:bg-violet-50/50`}
        />
      </div>
      <div className="flex gap-2 mt-3">
            <p className="text-xs md:text-sm text-slate-700">Enable card background</p>
            <ToggleButton
              isToggled={contactItem.show_card_background}
              onClick={handleToggle}
            />
          </div>
    </div>
  );
};

export default Contact;
