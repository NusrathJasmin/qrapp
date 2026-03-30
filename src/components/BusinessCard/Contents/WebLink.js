import React, { useContext } from "react";
import { useForm } from "react-hook-form";
import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd";
import SixDots from "../../../assets/images/svg/QR/SixDots.svg";
import { FormContext } from "../../../Context/DataContext";
import deleteIcon from "../../../assets/images/svg/QR/delete.svg";
import ToggleButton from "../../../helpers/ToggleButton";
import { bcInput, bcLabel } from "./formTheme";

const reorder = (list, startIndex, endIndex) => {
  const result = Array.from(list);
  const [removed] = result.splice(startIndex, 1);
  result.splice(endIndex, 0, removed);
  return result;
};

const WebLink = () => {
  const { items, setItems ,addItemsToLink} = useContext(FormContext);

  const webLinkItem = items.find((item) => item.name === "Links");
  const WebLink = webLinkItem?.fields.WebLink || [];

  const onDragEnd = (result) => {
    if (!result.destination) {
      return;
    }
    const reorderedItems = reorder(WebLink, result.source.index, result.destination.index);

    const updatedItems = items.map((item) =>
      item.name === "Links"
        ? { ...item, fields: { ...item.fields, WebLink: reorderedItems } }
        : item
    );
    setItems(updatedItems);
  };

  const deleteFromLink = (name) => {
    const newDta = WebLink.filter(
      (conItem) => conItem.name !== name
    );
    const updatedItems = items.map((item) => {
      if (item.name === "Links") {
        return {
          ...item,
          fields: {
            ...item.fields,
            WebLink: newDta,
          },
        };
      }
      return item;
    });
    setItems(updatedItems);
  };

  const handleInputChange = (index, field, value) => {
    const updatedWebLinks = [...WebLink];
    updatedWebLinks[index][field] = value;

    const updatedItems = items.map((item) =>
      item.name === "Links"
        ? { ...item, fields: { ...item.fields, WebLink: updatedWebLinks } }
        : item
    );
    setItems(updatedItems);
  };

  const index=items.findIndex((item)=>item.name==="Links")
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
              {WebLink.map((item, index) => (
                <Draggable key={item.name} draggableId={item.name} index={index}>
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
                          background: snapshot.isDragging ? "#f3f4f6" : "#f3f4f6",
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
                          onClick={() => deleteFromLink(item.name)}
                        >
                          <img src={deleteIcon} className="w-5" />
                        </div>
                        <div
                          className="absolute w-8 h-8 bg-white rounded-full -top-3 right-3 flex items-center justify-center border border-slate-200 shadow-sm cursor-move"
                          {...provided.dragHandleProps}
                        >
                          <img src={SixDots} className="w-5" alt="Drag Handle" />
                        </div>
                        <div className="w-full flex flex-col space-y-2 ">
                          <label className={bcLabel}>Link</label>
                          <input
                            className={bcInput}
                            placeholder="URL"
                            value={item.link || ""} // Controlled input
                            onChange={(e) => handleInputChange(index, "link", e.target.value)}
                          />

                          <label className={bcLabel}>Title</label>
                          <input
                            className={bcInput}
                            placeholder="Title"
                            value={item.title || ""} // Controlled input
                            onChange={(e) => handleInputChange(index, "title", e.target.value)}
                          />

                          <label className={bcLabel}>Sub title</label>
                          <input
                            className={bcInput}
                            placeholder="Sub Title"
                            value={item.subTitle || ""} // Controlled input
                            onChange={(e) => handleInputChange(index, "subTitle", e.target.value)}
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
      <button
        type="button"
        className="mt-3 rounded-xl border border-violet-300 px-4 py-2.5 text-sm font-medium text-violet-700 hover:bg-violet-50 focus:outline-none focus:ring-2 focus:ring-violet-400/70 transition-colors"
        onClick={addItemsToLink}
      >
        + Add Link
      </button>
      <div className="flex gap-2 mt-3">
            <p className="text-xs md:text-sm text-slate-700">Enable card background</p>
            <ToggleButton
              isToggled={webLinkItem.show_card_background}
              onClick={handleToggle}
            />
          </div>
    </div>
  );
};

export default WebLink;
