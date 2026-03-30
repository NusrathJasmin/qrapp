import React, { useContext, useEffect } from "react";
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

const SocialLink = () => {
  const { items, setItems, logomap } = useContext(FormContext);
  const socialLinkItem=items.find((item) => item.name === "Social Links")
  const socialLink = socialLinkItem.fields.socialLink;

  const onDragEnd = (result) => {
    if (!result.destination) {
      return;
    }

    const reorderedItems = reorder(
      socialLink,
      result.source.index,
      result.destination.index
    );

    const updatedItems = items.map((item) => {
      if (item.name === "Social Links") {
        return {
          ...item,
          fields: {
            ...item.fields,
            socialLink: reorderedItems,
          },
        };
      }
      return item;
    });

    setItems(updatedItems);
  };

  const deleteFromSocialLinks = (index) => {
    const updatedSocialLinks = socialLink.splice(index, 1);
    const updatedItems = items.map((item) => {
      if (item.name === "Social Links") {
        return {
          ...item,
          fields: {
            ...item.fields,
            socialLink: socialLink,
          },
        };
      }
      return item;
    });

    setItems(updatedItems);
  };

  const handleInputChange = (key, index, event) => {
    setItems((prevItems) =>
      prevItems.map((item) => {
        if (item.name === "Social Links") {
          return {
            ...item,
            fields: {
              ...item.fields,
              socialLink: item.fields.socialLink.map((link, i) =>
                i === index ? { ...link, [key]: event.target.value } : link
              ),
            },
          };
        }
        return item;
      })
    );
  };
  

  const addItemsToSocialLink = (type) => {
    const Item = items.find((item) => item.name === "Social Links");
    const Data = [...Item.fields.socialLink];

    Data.push({
      name: type,
      isEnabled: true,
      value: "",
      icon: logomap[type],
      subtitle :`Follow us on ${type}`
    });

    setItems((prevItems) =>
      prevItems.map((item) => {
        if (item.name === "Social Links") {
          return {
            ...item,
            fields: {
              ...item.fields,
              socialLink: Data,
            },
          };
        }
        return item;
      })
    );
  };

  const index=items.findIndex((item)=>item.name==="Social Links")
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
              {socialLink.map((item, index) => (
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
                          className="absolute w-8 h-8 bg-white rounded-full -top-3 right-14 flex items-center justify-center border border-slate-200 shadow-sm hover:border-violet-300 hover:bg-violet-50/50"
                          onClick={() => deleteFromSocialLinks(index)}
                        >
                          <img src={deleteIcon} className="w-5" />
                        </div>
                        <div
                          className="absolute w-8 h-8 bg-white rounded-full -top-3 right-3 flex items-center justify-center border border-slate-200 shadow-sm cursor-move"
                          {...provided.dragHandleProps}
                        >
                          <img
                            src={SixDots}
                            className="w-5"
                            alt="Drag handle"
                          />
                        </div>
                        <div className="w-full flex flex-col lg:flex-row items-center lg:items-start gap-2">
                          <div className="w-full lg:w-1/6 text-slate-500 flex items-center justify-center">
                            <span>{item.name}</span>
                          </div>

                          <div className="w-full lg:w-5/6 flex flex-col gap-2">
                            <input
                              className={bcInput}
                              placeholder="URL"
                              value={item.value}
                              onChange={(e) => handleInputChange("value",index, e)}
                            />
                            <input
                              className={bcInput}
                              placeholder="Label"
                              value={item.subtitle}
                              onChange={(e) => handleInputChange("subtitle",index, e)}
                            />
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
          placeholder="Add"
          onChange={(v) => addItemsToSocialLink(v)}
          options={[
            { value: "Facebook", label: "Facebook" },
            { value: "Instagram", label: "Instagram" },
            { value: "Twitter", label: "Twitter" },
            { value: "Youtube", label: "Youtube" },
            { value: "Linkedin", label: "Linkedin" },
            { value: "Whatsapp", label: "Whatsapp" },
          ]}
          buttonClassName={`${bcSelect} border-violet-300 text-violet-700 font-semibold hover:bg-violet-50/50`}
        />
      </div>
      <div className="flex gap-2 mt-3">
            <p className="text-xs md:text-sm text-slate-700">Enable card background</p>
            <ToggleButton
              isToggled={socialLinkItem.show_card_background}
              onClick={handleToggle}
            />
          </div>
    </div>
  );
};

export default SocialLink;
