import React, { useContext } from "react";
import { FormContext } from "../../../Context/DataContext";
import TemplateContext from "../../../Context/TemplateContext";

function ResultButtonCard({ btnName }) {
  const { items } = useContext(FormContext);

  const BtnItem = items.find((item) => item.name === btnName);
  const { tempData } = useContext(TemplateContext);

  return (
    BtnItem?.isEnabled && (
      <div className="w-full py-4">
        <div
          className="flex items-center justify-center flex-col p-2 gap-3"
          style={{
            backgroundColor: BtnItem?.show_card_background
              ? tempData.card.primaryColor
              : "",
            borderRadius: `${tempData.card.borderRange}px`,
            boxShadow: `${tempData.card.shadow.range.x}px ${tempData.card.shadow.range.y}px ${tempData.card.shadow.range.blur}px ${tempData.card.shadow.range.spread}px  ${tempData.card.shadow.color}`,
          }}
        >
          <h3
            className={`w-full min-w-0 font-bold text-lg text-center ${tempData.fonts.className} ${tempData.fonts.size}`}
            style={{
              color: tempData.colors.primaryTextColor,
              paddingInline: "20px",
              whiteSpace: "normal",
              overflowWrap: "anywhere",
              wordBreak: "break-word",
            }}
          >
            {BtnItem.fields.title}
          </h3>
          <p
            className={`w-full min-w-0 text-center ${tempData.fonts.className} ${tempData.fonts.size}`}
            style={{
              color: tempData.colors.secondaryTextColor,
              paddingInline: "20px",
              whiteSpace: "normal",
              overflowWrap: "anywhere",
              wordBreak: "break-word",
            }}
          >
            {BtnItem.fields.description}
          </p>
          <button
            className="max-w-full bg-black px-10 py-2 rounded-3xl text-white whitespace-normal break-words [overflow-wrap:anywhere]"
            onClick={() => window.open(BtnItem.link, "_blank")}
          >
            {BtnItem.fields.label}
          </button>
        </div>
      </div>
    )
  );
}

export default ResultButtonCard;
