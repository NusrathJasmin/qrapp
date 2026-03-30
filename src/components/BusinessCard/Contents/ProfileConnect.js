import React, { useContext, useEffect, useState } from "react";
import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd";
import SixDots from "../../../assets/images/svg/QR/SixDots.svg";
import { FormContext } from "../../../Context/DataContext";
import deleteIcon from "../../../assets/images/svg/QR/delete.svg";
import { bcInput, bcSelect } from "./formTheme";
import SelectField from "../../ui/SelectField";

// Reorder function
const reorder = (list, startIndex, endIndex) => {
  const result = Array.from(list);
  const [removed] = result.splice(startIndex, 1);
  result.splice(endIndex, 0, removed);
  return result;
};

const ProfileConnect = () => {
  const { items, setItems, addItemsToProfileConnect } = useContext(FormContext);

  const profileItem = items.find((item) => item.name === "Profile");

  const profileConnectData = profileItem?.fields?.profileConnectData || [];

  const setProfileConnectData = (newData) => {
    const updatedItems = items.map((item) => {
      if (item.name === "Profile") {
        return {
          ...item,
          fields: {
            ...item.fields,
            profileConnectData: newData,
          },
        };
      }
      return item;
    });
    setItems(updatedItems);
  };

  const deleteFromConnect = (name) => {
    const newDta = profileConnectData.filter(
      (conItem) => conItem.name !== name
    );
    const updatedItems = items.map((item) => {
      if (item.name === "Profile") {
        return {
          ...item,
          fields: {
            ...item.fields,
            profileConnectData: newDta,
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
      profileConnectData,
      result.source.index,
      result.destination.index
    );
    setProfileConnectData(reorderedItems);
  };

  const handleInputChange = (index, event) => {
    const updatedItems = [...profileConnectData];
    updatedItems[index].value = event.target.value;
    setProfileConnectData(updatedItems);
  };

  // useEffect(() => {
  //   console.log(profileConnectData);
  // }, [profileConnectData]);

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
              {profileConnectData.map((item, index) => (
                <Draggable
                  key={item.name}
                  draggableId={item.name}
                  index={index}
                >
                  {(provided, snapshot) => (
                    <div>
                      <div
                        className="relative"
                        ref={provided.innerRef}
                        {...provided.draggableProps}
                        style={{
                          userSelect: "none",
                          padding: 22,
                          margin: `0 0 8px 0`,
                          background: snapshot.isDragging
                            ? "#f3f4f6"
                            : "#f3f4f6",
                          cursor: "pointer",
                          borderRadius: "5px",
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          ...provided.draggableProps.style,
                        }}
                      >
                        <div
                          className="absolute w-8 h-8 bg-white rounded-full -top-3 right-14 flex items-center justify-center"
                          onClick={() => deleteFromConnect(item.name)}
                        >
                          <img src={deleteIcon} className="w-5" />
                        </div>
                        <div
                          className="absolute w-8 h-8 bg-white rounded-full -top-3 right-3 flex items-center justify-center"
                          {...provided.dragHandleProps}
                        >
                          <img src={SixDots} className="w-5" />
                        </div>
                        <div className="w-full flex flex-col lg:flex-row items-center justify-center">
                          <div className="w-full lg:w-2/12">{item.type}</div>
                          <input
                            className={`w-full lg:w-10/12 ${bcInput}`}
                            value={item.value}
                            onChange={(e) => handleInputChange(index, e)}
                          />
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
      <div className="w-full max-w-xs">
        <SelectField
          value=""
          placeholder="Add More"
          onChange={(v) => addItemsToProfileConnect(v)}
          options={[
            { value: "Whatsapp", label: "Whatsapp" },
            { value: "Mobile", label: "Mobile" },
            { value: "Message", label: "Message" },
            { value: "Telephone", label: "Telephone" },
            { value: "Email", label: "Email" },
            { value: "Location", label: "Location" },
          ]}
          buttonClassName={`${bcSelect} border-violet-300 text-violet-700 font-semibold hover:bg-violet-50/50`}
        />
      </div>
    </div>
  );
};

export default ProfileConnect;
