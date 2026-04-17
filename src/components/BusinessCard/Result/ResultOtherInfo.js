import React, { useContext } from "react";
import { FormContext } from "../../../Context/DataContext";
import TemplateContext from "../../../Context/TemplateContext";

function ResultOtherInfo({ otherInfoName }) {
  const { items } = useContext(FormContext);
  const { tempData } = useContext(TemplateContext);
  const OtherItem = items.find((item) => item.name === otherInfoName);
  if (!OtherItem?.isEnabled) return null;

  if (tempData?.id === "08") {
    return (
      <div className="w-full py-1 flex items-center justify-center">
        <span
          className={`w-full min-w-0 text-center text-[13px] font-bold ${tempData.fonts.className} ${tempData.fonts.size}`}
          style={{
            color: tempData.colors.primaryTextColor,
            whiteSpace: "normal",
            overflowWrap: "anywhere",
            wordBreak: "break-word",
          }}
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
          className={`w-full min-w-0 text-center font-bold text-lg ${tempData.fonts.className} ${tempData.fonts.size}`}
          style={{
            color: tempData.colors.primaryTextColor,
            whiteSpace: "normal",
            overflowWrap: "anywhere",
            wordBreak: "break-word",
          }}
        >
          {OtherItem.fields.title}
        </h2>
        <p
          className={`w-full min-w-0 text-center ${tempData.fonts.className} ${tempData.fonts.size}`}
          style={{
            color: tempData.colors.secondaryTextColor,
            whiteSpace: "normal",
            overflowWrap: "anywhere",
            wordBreak: "break-word",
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
                <td className="px-4 py-2 text-left break-words [overflow-wrap:anywhere]">
                  {info.key}
                </td>
                <td className="px-4 py-2 text-left break-words [overflow-wrap:anywhere]">
                  {info.value}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ResultOtherInfo;
