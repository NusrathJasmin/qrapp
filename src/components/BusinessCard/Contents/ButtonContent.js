import React, { useContext, useEffect, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { FormContext } from '../../../Context/DataContext';
import ToggleButton from '../../../helpers/ToggleButton';
import { bcInput, bcLabel } from "./formTheme";

function ButtonContent({ fields }) {
  const { items, setItems } = useContext(FormContext);
  const { register, watch } = useForm({
    defaultValues: fields,
  });

  const buttonItem = items.find((item) => item.name === "Button");
  const formData = watch();
  const prevFormData = useRef();

  useEffect(() => {
    const isDataChanged =
      prevFormData.current &&
      JSON.stringify(prevFormData.current) !== JSON.stringify(formData);

    if (isDataChanged) {
      const updatedItems = items.map((item) => {
        if (item.type === 'Button' && item.fields.id === fields.id) {
          return { ...item, fields: { ...formData } };
        }
        return item;
      });
      setItems(updatedItems);
    }

    prevFormData.current = formData;
  }, [formData, items, fields.id, setItems]);

  const index=items.findIndex((item)=>item.name==="Button")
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
          <input id="title" {...register('title')} className={bcInput} />
        </div>
        <div>
          <label className={bcLabel} htmlFor="description">Description</label>
          <input id="description" {...register('description')} className={bcInput} />
        </div>
        <div>
          <label className={bcLabel} htmlFor="label">Button label</label>
          <input id="label" {...register('label')} className={bcInput} />
        </div>
        <div>
          <label className={bcLabel} htmlFor="link">Link URL</label>
          <input id="link" {...register('link')} className={bcInput} />
        </div>
      </form>
      <div className="flex gap-2 mt-4 items-center">
            <p className="text-xs md:text-sm text-slate-600">Enable Card background</p>
            <ToggleButton
              isToggled={buttonItem.show_card_background}
              onClick={handleToggle}
            />
          </div>
    </div>
  );
}

export default ButtonContent;
