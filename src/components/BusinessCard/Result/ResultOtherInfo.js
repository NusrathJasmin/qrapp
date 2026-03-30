import React, { useContext } from "react";
import { FormContext } from "../../../Context/DataContext";
import TemplateContext from "../../../Context/TemplateContext";

function ResultOtherInfo({ otherInfoName }) {
  const { items } = useContext(FormContext);
  const { tempData } = useContext(TemplateContext);
  const OtherItem = items.find((item) => item.name === otherInfoName);

  if (tempData?.id === "08") {
    return (
      <div className="w-full py-1 flex items-center justify-center">
        <span
          className={`text-[13px] font-bold ${tempData.fonts.className} ${tempData.fonts.size}`}
          style={{ color: tempData.colors.primaryTextColor }}
        >
          {OtherItem?.fields?.title || "Achievement"}
        </span>
      </div>
    );
  }

  return (
    <div className="w-full py-4">
      <div
        className="flex items-center justify-center p-3 flex-col gap-4"
        style={{
          backgroundColor: OtherItem?.show_card_background
            ? tempData.card.primaryColor
            : "",
          borderRadius: `${tempData.card.borderRange}px`,
          boxShadow: `${tempData.card.shadow.range.x}px ${tempData.card.shadow.range.y}px ${tempData.card.shadow.range.blur}px ${tempData.card.shadow.range.spread}px  ${tempData.card.shadow.color}`,
        }}
      >
        <h2
          className={`font-bold text-lg ${tempData.fonts.className} ${tempData.fonts.size}`}
          style={{ color: tempData.colors.primaryTextColor }}
        >
          {OtherItem.fields.title}
        </h2>
        <p
          style={{
            color: tempData.colors.secondaryTextColor,
            maxWidth: "100%",
          }}
        >
          {OtherItem.fields.description}
        </p>
        <table className="w-full table-auto">
          <tbody>
            {OtherItem.datas.map((info, index) => (
              <tr
                key={index}
                style={{
                  background:
                    index % 2 === 0
                      ? tempData.card.secondaryColor
                      : tempData.card.primaryColor,
                }}
              >
                <td className="px-4 py-2 text-left">{info.key}</td>
                <td className="px-4 py-2 text-left">{info.value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ResultOtherInfo;
