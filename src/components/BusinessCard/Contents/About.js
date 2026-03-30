import React, { useState, useContext, useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import { FormContext } from "../../../Context/DataContext";
import ToggleButton from "../../../helpers/ToggleButton";
import { bcInput, bcLabel, bcTextarea } from "./formTheme";


function About() {

  const { items,updateAbout } = useContext(FormContext);

  const aboutItem = items.find(item => item.name === "Heading + Text");
  const about = aboutItem ? aboutItem.fields.about : { title: "", description: "" };

  const { register, watch } = useForm({
    defaultValues: { ...about },
  });


  const title = watch("title");
  const description = watch("description");


  useEffect(() => {
    if (title) updateAbout("title", title);
    if (description) updateAbout("description", description);
  }, [title,description]);

  return (
   <div>
     <form className="w-full p-2 md:p-4 space-y-3">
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
        </form>
        <div className="flex gap-2">
            <p className="text-xs md:text-sm text-slate-700">Enable card background</p>
            <ToggleButton
              isToggled={about.show_card_background}
              onClick={()=>{
                updateAbout("show_card_background", !about.show_card_background);
              }}
            />
          </div>
   </div>
  );
}

export default About;
