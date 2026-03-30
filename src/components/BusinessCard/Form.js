import React, { useContext, useEffect, useMemo, useState } from "react";
import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd";
import getItemContent from "./Contents/InputContent";
import SixDots from "../../assets/images/svg/QR/SixDots.svg";
import ToggleButton from "../../helpers/ToggleButton";
import { FormContext } from "../../Context/DataContext";
import { useLocation } from "react-router-dom";
import AuthContext from "../../Context/AuthContext";
import DashboardSettingsContext from "../../Context/DashboardSettingsContext";
import SelectField from "../ui/SelectField";

const reorder = (list, startIndex, endIndex) => {
  const result = Array.from(list);
  const [removed] = result.splice(startIndex, 1);
  result.splice(endIndex, 0, removed);
  return result;
};

const DraggableForm = () => {
  const location = useLocation();

  const { items, setItems, addToItems, renderKey, setPreviewItems } =
    useContext(FormContext);
  const { userData } = useContext(AuthContext);
  const { defaultDbcItems } = useContext(DashboardSettingsContext);
  const [selectedItems, setSelectedItems] = useState([]);

  /** User + fix_template false: only list default_dbc_items with isEnabled true */
  const restrictFormToDefaults =
    String(userData?.user_type || "").toLowerCase() === "user" &&
    userData?.user_settings?.fix_template === true;

  const visibleItems = useMemo(() => {
    if (
      !restrictFormToDefaults ||
      !Array.isArray(defaultDbcItems) ||
      defaultDbcItems.length === 0
    ) {
      return items;
    }
    const enabledDefaults = [...defaultDbcItems]
      .filter((d) => d?.isEnabled === true)
      .sort(
        (a, b) => (Number(a?.order) || 0) - (Number(b?.order) || 0)
      );
    const list = [];
    for (const def of enabledDefaults) {
      const match =
        items.find((i) => i?.name === def?.name) ||
        items.find((i) => i?.type === def?.type);
      // Only show if default says enabled AND live item is enabled (admin default + user state)
      if (match && match.isEnabled !== false) list.push(match);
    }
    // Never fall back to full `items` here: that would show Profile etc. when all defaults are disabled
    // or when names don't match — which looked like "Profile always shows".
    return list;
  }, [restrictFormToDefaults, defaultDbcItems, items]);

  useEffect(() => {
    setSelectedItems([]);
  }, [location.pathname]);

  useEffect(() => {
    if (restrictFormToDefaults) {
      setPreviewItems(visibleItems);
      return;
    }
    setPreviewItems(items);
  }, [restrictFormToDefaults, visibleItems, items, setPreviewItems]);

  const onDragEnd = (result) => {
    if (!result.destination) {
      return;
    }

    if (
      restrictFormToDefaults &&
      visibleItems.length > 0 &&
      visibleItems.length !== items.length
    ) {
      const reorderedVisible = reorder(
        visibleItems,
        result.source.index,
        result.destination.index
      );
      const nameSet = new Set(reorderedVisible.map((i) => i?.name).filter(Boolean));
      const rest = items.filter((i) => !nameSet.has(i?.name));
      setItems([...reorderedVisible, ...rest]);
      return;
    }

    const reorderedItems = reorder(
      items,
      result.source.index,
      result.destination.index
    );
    setItems(reorderedItems);
  };

  const handleItemClick = (item) => {
    if (selectedItems.includes(item)) {
      setSelectedItems(selectedItems.filter((selected) => selected !== item));
    } else {
      setSelectedItems([...selectedItems, item]);
    }
  };

  const handleToggle = (item) => {
    const idx = items.findIndex((i) => i?.name === item?.name);
    if (idx === -1) return;
    const updatedItems = [...items];
    updatedItems[idx] = {
      ...updatedItems[idx],
      isEnabled: !updatedItems[idx].isEnabled,
    };
    setItems(updatedItems);
  };

  return (
    <div className="w-full mt-10" key={renderKey}>
      <DragDropContext onDragEnd={onDragEnd}>
        <Droppable droppableId="droppable">
          {(provided, snapshot) => (
            <div
              {...provided.droppableProps}
              ref={provided.innerRef}
              className="w-full"
            >
              {visibleItems.map((item, index) => (
                <Draggable
                  key={item?.name}
                  draggableId={item?.name}
                  index={index}
                >
                  {(provided, snapshot) => (
                    <div className="mb-2">
                      {/* Draggable item */}
                      <div
                        ref={provided?.innerRef}
                        {...provided?.draggableProps}
                        className={`select-none flex justify-between items-center gap-2 py-4 px-5 rounded-2xl border cursor-move transition-colors ${
                          snapshot.isDragging
                            ? "bg-violet-100/80 border-violet-300 shadow-md"
                            : "bg-violet-50/50 border-slate-200/80 hover:border-violet-200"
                        }`}
                        style={{ ...provided.draggableProps.style }}
                      >
                        <div className="flex gap-2 items-center text-slate-700 font-medium">
                          <img
                            alt="dots"
                            src={SixDots}
                            className="w-5 opacity-60"
                            {...provided?.dragHandleProps}
                          />
                          {item?.type === "Button"
                            ? "Button"
                            : item?.type === "Description"
                            ? "Description"
                            : item?.type === "Video"
                            ? "Video"
                            : item?.type === "Other Information"
                            ? "Other Information"
                            : item?.type === "Form"
                            ? "Form"
                            : item?.name}
                        </div>
                        <div className="flex gap-2 items-center">
                          <ToggleButton
                            isToggled={item.isEnabled}
                            onClick={() => handleToggle(item)}
                          />
                          <button
                            type="button"
                            onClick={() => handleItemClick(item.name)}
                            className="w-8 h-8 flex items-center justify-center text-base font-medium rounded-full border border-slate-200 bg-white text-slate-600 hover:border-violet-300 hover:text-violet-700 hover:bg-violet-50/50 transition-colors"
                          >
                            {selectedItems.includes(item.name) ? "−" : "+"}
                          </button>
                        </div>
                      </div>

                      {selectedItems?.includes(item.name) && (
                        <div className="mt-2 p-5 rounded-2xl border border-slate-200/70 bg-white shadow-sm">
                          {item.type === "Button"
                            ? getItemContent("Button", item.fields)
                            : item.type === "Description"
                            ? getItemContent("Description", item.fields)
                            : item.type === "Video"
                            ? getItemContent("Video", item.fields)
                            : item.type === "Form"
                            ? getItemContent("Form", item.name, item.fields)
                            : item.type === "Other Information"
                            ? getItemContent(
                                "Other Information",
                                item.name,
                                item.fields
                              )
                            : getItemContent(item.name, item.fields)}
                        </div>
                      )}
                    </div>
                  )}
                </Draggable>
              ))}
              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </DragDropContext>
      {!restrictFormToDefaults ? (
        <div className="mt-4 w-full max-w-xs">
          <SelectField
            value=""
            placeholder="Add Component"
            onChange={(v) => addToItems(v)}
            options={[
              { value: "Form", label: "Form", disabled: items.some((item) => item.type === "Form") },
              { value: "Button", label: "Button", disabled: items.some((item) => item.type === "Button") },
              { value: "Video", label: "Video", disabled: items.some((item) => item.type === "Video") },
              {
                value: "Description",
                label: "Description",
                disabled: items.some((item) => item.type === "Description"),
              },
              { value: "Rating", label: "Rating", disabled: items.some((item) => item.type === "Rating") },
              {
                value: "Other Information",
                label: "Other Information",
                disabled: items.some((item) => item.type === "Other Information"),
              },
              {
                value: "PDF Gallery",
                label: "PDF Gallery",
                disabled: items.some((item) => item.type === "PDF Gallery"),
              },
            ]}
            buttonClassName="border-violet-300 text-sm font-medium text-violet-700 focus:ring-violet-400/70 hover:bg-violet-50/50"
          />
        </div>
      ) : null}
    </div>
  );
};

export default DraggableForm;
 