import React, { useContext } from "react";
import { FormContext } from "../../../Context/DataContext";
import TemplateContext from "../../../Context/TemplateContext";

function ResultDescription({ desName }) {
  const { items } = useContext(FormContext);
  const des = items.find((item) => item.name === desName);
  const { tempData } = useContext(TemplateContext);

  return (
    des.isEnabled && (
      <div className="w-full py-4">
        <div
          className=" flex justify-center flex-col p-2 gap-3 px-4"
          style={{
            backgroundColor: des?.show_card_background
              ? tempData.card.primaryColor
              : "",
            borderRadius: `${tempData.card.borderRange}px`,
            boxShadow: `${tempData.card.shadow.range.x}px ${tempData.card.shadow.range.y}px ${tempData.card.shadow.range.blur}px ${tempData.card.shadow.range.spread}px  ${tempData.card.shadow.color}`,
          }}
        >
          <h3
            className={`font-bold text-lg ${tempData.fonts.className} ${tempData.fonts.size}`}
            style={{ color: tempData.colors.primaryTextColor }}
          >
            {des.fields.title}
          </h3>
          <p
            className="text-slate-500"
            style={{ color: tempData.colors.secondaryTextColor }}
          >
            {des.fields.description}
          </p>
        </div>
      </div>
    )
  );
}

export default ResultDescription;
