import React, { useContext } from "react";
import template1 from "../../assets/images/Templates/template1.png";
import template2 from "../../assets/images/Templates/template2.png";
import template3 from "../../assets/images/Templates/template3.png";
import template4 from "../../assets/images/Templates/template4.png";
import template5 from "../../assets/images/Templates/template5.png";
import template6 from "../../assets/images/Templates/template6.png";
import template7 from "../../assets/images/Templates/template7.png";
import template8 from "../../assets/images/Templates/template8.png";
import TemplateContext from "../../Context/TemplateContext";

function TemplateSelector() {
  const { tempData, setTempData } = useContext(TemplateContext);
  const imageArray = [
    { imgSrc: template1, tempId: "01" },
    { imgSrc: template2, tempId: "02" },
    { imgSrc: template3, tempId: "03" },
    { imgSrc: template4, tempId: "04" },
    { imgSrc: template5, tempId: "05" },
    { imgSrc: template6, tempId: "06" },
    { imgSrc: template7, tempId: "07" },
    { imgSrc: template8, tempId: "08" },
  ];
  const handleChangeTemplate = (id) => {
    setTempData((prevstate) => ({
      ...prevstate,
      id: id,
    }));
  };
  return (
    <div className="mt-5 flex flex-col gap-3">
      <div>
        <p className="text-xs font-semibold text-slate-800 md:text-sm">
          Template
        </p>
        <p className="mt-0.5 text-[11px] text-slate-500 md:text-xs">
          Click a style to change the layout preview.
        </p>
      </div>

      <div className="-mx-1 flex gap-3 overflow-x-auto whitespace-nowrap px-1 pb-2">
        {imageArray.map((value) => {
          const isActive = tempData?.id === value.tempId;
          return (
            <button
              key={value.tempId}
              type="button"
              onClick={() => handleChangeTemplate(value.tempId)}
              className={[
                "shrink-0 overflow-hidden rounded-xl border bg-white p-0 leading-none shadow-sm transition",
                "focus:outline-none focus:ring-2 focus:ring-indigo-500/40",
                isActive
                  ? "border-indigo-500 ring-2 ring-indigo-500/20"
                  : "border-slate-200 hover:border-slate-300 hover:bg-slate-50",
              ].join(" ")}
              aria-pressed={isActive}
            >
              <img
                src={value.imgSrc}
                alt={`Template ${value.tempId}`}
                className="block h-60 w-32 object-cover"
                draggable={false}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default TemplateSelector;
