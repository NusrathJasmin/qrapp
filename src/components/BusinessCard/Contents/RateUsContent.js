import React, { useContext, useEffect, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { FormContext } from '../../../Context/DataContext';
import ToggleButton from '../../../helpers/ToggleButton';
import { bcInput, bcLabel, bcTextarea } from "./formTheme";

function RateUsContent({ fields }) {
  const { items, setItems } = useContext(FormContext);
  const { register, watch } = useForm({
    defaultValues: fields,
  });
  const ratingItem = items.find((item) => item.name === "Rating");
  const formData = watch();
  const prevFormData = useRef(formData);

  useEffect(() => {
    // Compare previous and current form data to detect changes
    const isDataChanged = JSON.stringify(prevFormData.current) !== JSON.stringify(formData);

    if (isDataChanged) {
      // Update items in FormContext
      const updatedItems = items.map((item) => {
        if (item.name === "Rating") {
          return { ...item, fields: { ...formData } };
        }
        return item;
      });
      
      setItems(updatedItems);
      prevFormData.current = formData; 
    }
  }, [formData,items,setItems]);

  const index=items.findIndex((item)=>item.name==="Rating")
  const handleToggle = () => {
    const updatedItems = [...items];
    updatedItems[index].show_card_background = !updatedItems[index].show_card_background;
    setItems(updatedItems);
  };

  return (
    <div className="p-2 md:p-4">
      <form className="space-y-4">
        <div>
          <label className={bcLabel} htmlFor="title">
            Title
          </label>
          <input
            id="title"
            {...register('title')}
            className={bcInput}
          />
        </div>

        <div>
          <label className={bcLabel} htmlFor="description">
            Description
          </label>
          <textarea
            id="description"
            {...register('description')}
            className={bcTextarea}
          />
        </div>
      </form>
      <div className="flex gap-2 mt-3">
            <p className="text-xs md:text-sm text-slate-700">Enable card background</p>
            <ToggleButton
              isToggled={ratingItem.show_card_background}
              onClick={handleToggle}
            />
          </div>
    </div>
  );
}

export default RateUsContent;
