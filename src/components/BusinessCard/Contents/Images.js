import React, { useContext, useEffect, useRef, useState } from "react";
import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd";
import { FormContext } from "../../../Context/DataContext";
import deleteIcon from "../../../assets/images/svg/QR/delete.svg";
import convertToBase64 from "../../../helpers/ImageInBase64";
import { QRContext } from "../../../Context/QRContext";
import { authAxios, authAxiosFileUpload } from "../../../axiosInstance";
import { useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import ToggleButton from "../../../helpers/ToggleButton";
import { bcInput, bcLabel, bcTextarea } from "./formTheme";

const reorder = (list, startIndex, endIndex) => {
  const result = Array.from(list);
  const [removed] = result.splice(startIndex, 1);
  result.splice(endIndex, 0, removed);
  return result;
};

const Images = () => {
  const { id } = useParams();
  const { edit } = useContext(QRContext);
  const { items, setItems } = useContext(FormContext);
  const imagesIndex = items.findIndex((item) => item.name === "Images");
  const imagesSection = items[imagesIndex];

  const [lastId, setLastId] = useState(
    imagesSection.fields.aboutImages.length + 1
  );
  const fileInputRef = useRef(null);

  const handleIconClick = () => {
    fileInputRef.current.click();
  };

  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith("image/")) {
      const imageUrl = await convertToBase64(file);

      const newId = lastId + 1;

      setItems((prevItems) =>
        prevItems.map((item) => {
          if (item.name === "Images") {
            return {
              ...item,
              fields: {
                ...item.fields,
                aboutImages: [
                  ...item.fields.aboutImages,
                  { id: newId, image: imageUrl },
                ],
              },
            };
          }
          return item;
        })
      );
      setLastId(newId);
      const newImage = {
        id: newId,
        image: imageUrl,
        order: lastId + 1,
      };

      if(edit){await authAxios
        .patch(`/api/qrcode_contact_app/qrcode_update_retrive/${id}`, {
          images: {
            photo_image: [
              {
                photo: imageUrl,
                order: newImage.order,
              },
            ],
            order: imagesIndex,
          },
        })
        .then(() => {})
        .catch(() => {});
    } 
  };}

  const deleteImage = (iddelete) => {
    setItems((prevItems) =>
      prevItems.map((item) => {
        if (item.name === "Images") {
          return {
            ...item,
            fields: {
              ...item.fields,
              aboutImages: item.fields.aboutImages.filter(
                (img) => img.id !== iddelete
              ),
            },
          };
        }
        return item;
      })
    );
    if (edit) {
      authAxios
        .delete(`/api/qrcode_contact_app/photos/${iddelete}`)
        .then(() => {})
        .catch(() => {});
    }
  };

  const onDragEnd = (result) => {
    if (!result.destination) {
      return;
    }
    const reorderedItems = reorder(
      imagesSection.fields.aboutImages,
      result.source.index,
      result.destination.index
    );

    // Update items with the reordered images
    setItems((prevItems) =>
      prevItems.map((item) => {
        if (item.name === "Images") {
          return {
            ...item,
            fields: {
              ...item.fields,
              aboutImages: reorderedItems,
            },
          };
        }
        return item;
      })
    );
    if (edit) {
      updateImageOrder(reorderedItems);
    }
  };

  // fuction to reorder the image on edit
  const updateImageOrder = async (updatedImages) => {
    try {
      const updatedImageData = updatedImages.map((image, index) => ({
        id: image.id,
        order: index+1,
      }));

      await authAxios.patch(
        `/api/qrcode_contact_app/qrcode_update_retrive/${id}`,
        {
          images: {
            photo_image: updatedImageData,
            order:imagesIndex
          },
        }
      );
    } catch (error) {
      console.error("Failed to update image order", error);
    }
  };

   const about = imagesSection.about
   const { register, watch } = useForm({
      defaultValues: { ...about },
    });
  
    const updateAbout=(key,value)=>{
      setItems((prevItems) =>
        prevItems.map((item) => {
          if (item.name === "Images") {
            return {
              ...item,
              about:{
                ...item.about,
                [key]:value
              }
            };
          }
          return item;
        }))
    }
  const title = watch("title");
  const description = watch("description");
    useEffect(() => {
      if (title) updateAbout("title", title);
      if (description) updateAbout("description", description);
    }, [title,description]);

    const handleToggle = () => {
      const updatedItems = [...items];
      updatedItems[imagesIndex].about.enableAbout = !updatedItems[imagesIndex].about.enableAbout;
      setItems(updatedItems);
    };

  return (
    <div className="w-full">
       <div className="flex gap-2">
            <p className="text-[10px] md:text-sm text-slate-700">Enable description</p>
            <ToggleButton
              isToggled={about.enableAbout}
              onClick={handleToggle}
            />
          </div>
   { about.enableAbout &&  <form className="w-full p-2 md:p-4 space-y-3">
          <label className={bcLabel}>Title</label>
          <input
            {...register("title")}
            placeholder="About"
            className={bcInput}
          />
    
          <label className={bcLabel}>Description</label>
          <textarea
            {...register("description")}
            placeholder="Description"
            className={bcTextarea}
          />
        </form>}
      <DragDropContext onDragEnd={onDragEnd}>
        <div className="flex items-center gap-2">
          <Droppable droppableId="droppable" direction="horizontal">
            {(provided, snapshot) => (
              <div
                {...provided.droppableProps}
                ref={provided.innerRef}
                className="flex overflow-x-auto space-x-4"
                style={{
                  background: snapshot.isDraggingOver ? "white" : "white",
                  padding: 8,
                }}
              >
                {imagesSection.fields.aboutImages.map((item, index) => (
                  <Draggable
                    key={item.id.toString()}
                    draggableId={item.id.toString()}
                    index={index}
                  >
                    {(provided) => (
                      <div className="flex-shrink-0">
                        <div
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          {...provided.dragHandleProps}
                          style={{
                            userSelect: "none",
                            margin: "0 8px",
                            padding: "5px",
                            cursor: "pointer",
                            borderRadius: "5px",
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            ...provided.draggableProps.style,
                          }}
                        >
                          <div
                            className="relative p-5 flex flex-col items-center justify-center gap-2 shadow-md rounded-md"
                            style={{ border: "1px solid #f3f4f6" }}
                          >
                            <img
                              src={item.image}
                              className="w-20 h-20 object-cover"
                              alt="uploaded"
                            />
                            <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center">
                              <img
                                className=" w-5 cursor-pointer"
                                src={deleteIcon}
                                onClick={() => deleteImage(item.id)}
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

          {/* Add Image Button */}
          <div
            className="w-10 h-10 rounded-full bg-gray-100 flex justify-center  text-3xl cursor-pointer"
            onClick={handleIconClick}
          >
            <p>+</p>
            <input
              type="file"
              ref={fileInputRef}
              accept="image/jpeg, image/png"              
              onChange={handleImageChange}
              style={{ display: "none" }}
            />
          </div>
        </div>
      </DragDropContext>
    </div>
  );
};

export default Images;
